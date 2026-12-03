// Tornie Triad online: the card collection, play tokens, the loyalty calendar, Real Games and Practice Games against
// the computer, games between two players, Send Card and the Tornie Triad leaderboards. Verified players only.
// The server is in charge of everything worth winning: it keeps every collection, deals every computer hand, checks
// every card placed (with the same rules engine as the phone, triad-engine.js) and moves cards between players.
// - Real Game: costs 1 play token. The winner picks one of the loser's 5 cards, face down. A draw moves nothing.
//   A player with only 5 cards keeps them. Practice Game: free, no cards change hands, a little XP for a win.
// - Games between two players: invite by Torn ID, or Quick match. 1 Real Game a day with the same opponent.
//   45 seconds a turn: when time runs out a card is played for that player, up to 3 times; the 4th time they lose.
//   Live updates use long polling (GET .../:id?v=<version>&wait=1), like online Chess.
// - Send Card: up to 3 cards a day to another player who has played Tornie Triad. You always keep at least 5.
'use strict';
const crypto = require('crypto');
const db = require('./db');
const Engine = require('./triad-engine');

const rnd = function () { return crypto.randomInt(0, 2 ** 32) / 2 ** 32; };
const E = Engine(rnd), ECO = E.ECO;
const TURN_MS = Number(process.env.TRIAD_TURN_MS) || 45000;
const PICK_MS = Number(process.env.TRIAD_PICK_MS) || 120000;   // a winner who doesn't pick in time gets a card picked at random
const STRIKES = 3, WAIT_MS = 20000, LOBBY_MS = 30 * 60000, CPU_IDLE_MS = 6 * 3600000, KEEP_OVER_MS = 15 * 60000;
const RULE_KEYS = ['open', 'same', 'wall', 'plus', 'combo', 'sudden', 'random'];
const BOARD_KEYS = ['wins', 'streak', 'log', 'cards', 'myth', 'ur', 'xp', 'perfect', 'combo', 'loyal', 'week'];
const live = new Map();   // game id -> { d: data, ver, waiters, waitSince, dirty, seen }

const SCHEMA = `
CREATE TABLE IF NOT EXISTS triad_players (
  account_id  BIGINT PRIMARY KEY REFERENCES accounts(id) ON DELETE CASCADE,
  p           JSONB NOT NULL,                  -- the collection, tokens, loyalty calendar, XP and stats
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS triad_games (
  id          BIGSERIAL PRIMARY KEY,
  status      TEXT NOT NULL,                   -- lobby, active, over, cancelled
  d           JSONB NOT NULL,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS triad_games_status ON triad_games(status);
CREATE TABLE IF NOT EXISTS triad_sends (
  id          BIGSERIAL PRIMARY KEY,
  from_acc    BIGINT REFERENCES accounts(id) ON DELETE SET NULL,
  from_name   TEXT NOT NULL,
  to_acc      BIGINT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  n           INTEGER NOT NULL,
  seen        BOOLEAN NOT NULL DEFAULT FALSE,
  at          TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS triad_sends_to ON triad_sends(to_acc, seen);
CREATE TABLE IF NOT EXISTS triad_codes (
  id          TEXT PRIMARY KEY,                -- a card code's id: each code works once
  account_id  BIGINT REFERENCES accounts(id) ON DELETE SET NULL,
  cards       TEXT NOT NULL,
  at          TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS triad_pvp_days (
  day TEXT NOT NULL, lo BIGINT NOT NULL, hi BIGINT NOT NULL, PRIMARY KEY (day, lo, hi)
);
`;

/* ---------- card codes from the developer: CARD-<payload>.<signature>, signed in the Dev app with the developer's
   private key (ECDSA P-256). Only the matching public key is here, so codes can't be made or changed by anyone else.
   Payload: { i: code id, t: Torn ID it's for, c: [card numbers, up to 10], x: last day YYYYMMDD (optional), n: note } ---------- */
const GIFT_PUBLIC_KEY = process.env.TRIAD_CODE_KEY ? JSON.parse(process.env.TRIAD_CODE_KEY) : { kty: 'EC', crv: 'P-256', x: 'u0JQt6vaTCu7Sizjr1taVL4oR361l4kKayhHGOfFNUk', y: 'SWKk4vFpjqVUlanSTO0OYaUehXL1t1JDRpDPysdi9RI' };   // the same public key as the phone's gift codes (TRIAD_CODE_KEY: tests only)
let codeKey = null;
function readCode(code, tornId) {
  code = String(code || '').trim();
  const m = /^CARD-([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)$/i.exec(code); if (!m) return { err: 'That isn\'t a card code.' };
  let p;
  try {
    codeKey = codeKey || crypto.createPublicKey({ key: GIFT_PUBLIC_KEY, format: 'jwk' });
    const data = Buffer.from(m[1], 'base64url'), sig = Buffer.from(m[2], 'base64url');
    if (!crypto.verify('sha256', data, { key: codeKey, dsaEncoding: 'ieee-p1363' }, sig)) return { err: 'That card code isn\'t valid.' };
    p = JSON.parse(data.toString('utf8'));
  } catch (e) { return { err: 'That card code isn\'t valid.' }; }
  if (!p || typeof p.i !== 'string' || !/^[A-Za-z0-9]{4,16}$/.test(p.i) || !Array.isArray(p.c) || !p.c.length || p.c.length > 10 || !p.c.every(function (n) { return Number.isInteger(n) && n >= 1 && n <= 257; })) return { err: 'That card code isn\'t valid.' };
  if (p.t !== tornId) return { err: 'That card code is for another player.' };
  if (p.x) { const d = new Date(), today = d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate(); if (today > p.x) return { err: 'That card code has expired.' }; }
  return { p: p };
}

/* ---------- one change at a time: every collection change runs in this queue, so nothing is spent or moved twice ---------- */
let chain = Promise.resolve();
function serial(fn) { const run = chain.then(fn); chain = run.catch(function () {}); return run; }

/* ---------- days and weeks (Torn days run on UTC) ---------- */
const today = function () { return new Date().toISOString().slice(0, 10); };
const gap = function (a, b) { return Math.round((Date.parse(b) - Date.parse(a)) / 86400000); };
function weekStart() { const d = new Date(), k = (d.getUTCDay() + 6) % 7; return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - k)); }
const weekId = function () { return weekStart().toISOString().slice(0, 10); };

/* ---------- profiles ---------- */
const total = function (P) { return Object.keys(P.cards).reduce(function (a, k) { return a + P.cards[k]; }, 0); };
const give = function (P, n) { P.cards[n] = (P.cards[n] || 0) + 1; };
const take = function (P, n) { if (!P.cards[n]) return false; P.cards[n]--; if (!P.cards[n]) delete P.cards[n]; return true; };
const addBonus = function (P, k) { P.bonus = Math.min(ECO.BONUS_CAP, P.bonus + k); };
const tiersOf = function (P) { return E.tiersOf(E.pool(P.rp)); };
const rollFor = function (P, odds) { return E.roll(odds, tiersOf(P)); };
function fresh(rp) {
  const P = { cards: {}, free: ECO.FREE, bonus: 0, day: 1, last: today(), claimed: false, grace: false, months: 0, xp: 0, tierDone: {}, st: {}, sends: { day: '', n: 0 }, rp: !!rp };
  ECO.STARTER.forEach(function (n) { give(P, n); });
  const bonus = rollFor(P, ECO.WELCOME); give(P, bonus);
  P.welcome = ECO.STARTER.concat([bonus]);
  return P;
}
// A new Torn day: free tokens back to 10 and the loyalty calendar moves on (one missed day forgiven per 30 days).
function newDay(P) {
  const t = today(); if (P.last === t) return false;
  const g = gap(P.last, t);
  if (g === 1) P.day++; else if (g === 2 && !P.grace) { P.day++; P.grace = true; } else { P.day = 1; P.grace = false; }
  if (P.day > 30) { P.day = 1; P.grace = false; P.months = (P.months || 0) + 1; }
  P.last = t; P.free = ECO.FREE; P.claimed = false;
  return true;
}
// The first time a whole tier is collected: bonus tokens. Returns the tiers just completed.
function tiersDone(P) {
  const T = E.tiersOf(E.pool(true)), done = [];
  E.TIER_ORDER.forEach(function (t) {
    if (P.tierDone[t] || !T[t].every(function (n) { return P.cards[n]; })) return;
    P.tierDone[t] = 1; addBonus(P, ECO.TIER_PRIZE[t]); done.push(t);
  });
  return done;
}
function gainXP(P, k) { const before = E.rankOf(P.xp); P.xp += k; const after = E.rankOf(P.xp); if (after > before) addBonus(P, 3 * (after - before)); return after > before ? after : -1; }
async function load(acc) { const r = (await db.q('SELECT p FROM triad_players WHERE account_id = $1', [acc])).rows[0]; return r ? (typeof r.p === 'string' ? JSON.parse(r.p) : r.p) : null; }
async function store(acc, P) {
  await db.q('INSERT INTO triad_players (account_id, p) VALUES ($1, $2::jsonb) ON CONFLICT (account_id) DO UPDATE SET p = EXCLUDED.p, updated_at = now()', [acc, JSON.stringify(P)]);
  await boards(acc, P);
}
// The Tornie Triad leaderboards, kept in the shared scores table ('triad:wins' and so on). Only the server writes them.
async function boards(acc, P) {
  const st = P.st || {}, owned = Object.keys(P.cards), count = function (t) { return owned.filter(function (n) { return E.card(+n).tier === t; }).reduce(function (a, n) { return a + P.cards[n]; }, 0); };
  const v = { wins: st.w || 0, streak: st.best || 0, log: owned.length, cards: total(P), myth: count('M'), ur: count('UR'), xp: P.xp, perfect: st.perfect || 0,
    combo: st.combos || 0, loyal: (P.months || 0) * 30 + P.day, week: st.wk === weekId() ? st.wkw || 0 : 0 };
  const on = BOARD_KEYS.filter(function (k) { return v[k] > 0; }), off = BOARD_KEYS.filter(function (k) { return !(v[k] > 0); });
  if (on.length) {
    const vals = on.map(function (k, i) { return '($1, \'triad:' + k + '\', $' + (i + 2) + ')'; }).join(', ');
    await db.q('INSERT INTO scores (account_id, board, value) VALUES ' + vals + ' ON CONFLICT (account_id, board) DO UPDATE SET value = EXCLUDED.value, updated_at = CASE WHEN EXCLUDED.value <> scores.value THEN now() ELSE scores.updated_at END',
      [acc].concat(on.map(function (k) { return v[k]; })));
  }
  if (off.length) await db.q('DELETE FROM scores WHERE account_id = $1 AND board IN (' + off.map(function (k) { return '\'triad:' + k + '\''; }).join(', ') + ')', [acc]);
}
function pv(P) {
  const sendsLeft = P.sends.day === today() ? Math.max(0, ECO.SENDS - P.sends.n) : ECO.SENDS;
  return { cards: P.cards, total: total(P), tokens: P.free + P.bonus, free: P.free, bonus: P.bonus, cap: ECO.BONUS_CAP, day: P.day, claimed: P.claimed, months: P.months || 0,
    xp: P.xp, rank: E.rankOf(P.xp), tierDone: P.tierDone, st: P.st, sendsLeft: sendsLeft };
}
function cleanRules(r) { const R = {}; r = r && typeof r === 'object' ? r : {}; RULE_KEYS.forEach(function (k) { R[k] = !!r[k]; }); return R; }
// A hand of 5 from the player's own cards (each card no more times than they own it), or 5 at random with the Random rule.
function handFrom(P, hand, R) {
  if (R.random) {
    const bag = []; Object.keys(P.cards).forEach(function (n) { for (let i = 0; i < P.cards[n]; i++) bag.push(+n); });
    for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = bag[i]; bag[i] = bag[j]; bag[j] = t; }
    return bag.length >= 5 ? bag.slice(0, 5) : null;
  }
  if (!Array.isArray(hand) || hand.length !== 5) return null;
  const need = {};
  for (const x of hand) { const n = Number(x); if (!(n >= 1 && n <= 257 && Math.floor(n) === n)) return null; need[n] = (need[n] || 0) + 1; }
  for (const n in need) if ((P.cards[n] || 0) < need[n]) return null;
  return hand.map(Number);
}
const spend = function (P) { if (P.free > 0) P.free--; else if (P.bonus > 0) P.bonus--; else return false; return true; };

/* ---------- games ---------- */
// d: { kind: 'cpu' | 'pvp', real, public, status, seats: [b, r], R, S, log: [steps], sp: spoils, note, res: results per side }
// seat: { acc, tornId, name, st: host|pending|joined|open|declined|left|cpu, hand, strikes, rank, skill, xp }
function load1(id, d) { const g = { id: Number(id), d: d, ver: d.ver || 0, waiters: [], waitSince: Date.now(), dirty: false, seen: Date.now() }; live.set(g.id, g); return g; }
async function save(g) { g.dirty = false; g.d.ver = g.ver; await db.q('UPDATE triad_games SET status = $2, d = $3::jsonb, updated_at = now() WHERE id = $1', [g.id, g.d.status, JSON.stringify(g.d)]); }
function bump(g) { g.ver++; g.dirty = true; const w = g.waiters; g.waiters = []; w.forEach(function (x) { clearTimeout(x.timer); x.done(); }); }
const SIDES = ['b', 'r'];
function sideOf(g, acc) { const i = g.d.seats.findIndex(function (s) { return s.acc === acc && (s.st === 'host' || s.st === 'joined'); }); return i < 0 ? null : SIDES[i]; }
const other = function (s) { return s === 'b' ? 'r' : 'b'; };
async function create(d) { const row = (await db.q('INSERT INTO triad_games (status, d) VALUES ($1, $2::jsonb) RETURNING id', [d.status, JSON.stringify(d)])).rows[0]; return load1(row.id, d); }
function view(g, me) {
  const d = g.d, S = d.S, you = me ? sideOf(g, me.id) : null, done = !S || !!S.result;
  const hide = function (side) { return S && !S.R.open && !done && side !== you; };
  const hands = S ? { b: hide('b') ? S.hand.b.map(function () { return 0; }) : S.hand.b, r: hide('r') ? S.hand.r.map(function () { return 0; }) : S.hand.r } : null;
  const log = d.log.map(function (x) { if (!x.sudden || !x.hands) return x; const y = Object.assign({}, x); y.hands = { b: hide('b') ? x.hands.b.map(function () { return 0; }) : x.hands.b, r: hide('r') ? x.hands.r.map(function () { return 0; }) : x.hands.r }; return y; });
  const sp = d.sp ? { by: d.sp.w, from: d.sp.l, slots: d.sp.slots.length, idx: d.sp.idx, n: d.sp.idx === null ? null : d.sp.slots[d.sp.idx], safe: !!d.sp.safe, left: d.sp.idx === null ? Math.max(0, d.sp.at + (d.kind === 'pvp' ? PICK_MS : CPU_IDLE_MS) - Date.now()) : 0, shown: d.sp.idx === null ? null : d.sp.slots } : null;
  return {
    id: g.id, kind: d.kind, real: !!d.real, public: !!d.public, status: d.status, ver: g.ver, you: you,
    seats: d.seats.map(function (s) { return { name: s.name, tornId: s.tornId || 0, st: s.st, rank: s.rank || 0, strikes: s.strikes || 0 }; }),
    invited: !!(me && d.seats.some(function (s) { return s.tornId === me.torn_id && s.st === 'pending'; })),
    R: d.R, board: S ? S.board : null, hand: hands, turn: S ? S.turn : null, sd: S ? S.sd : 0, result: S ? S.result : null, perfect: !!(S && S.perfect), forfeit: d.forfeit || '',
    log: log, left: S && !S.result && d.kind === 'pvp' ? Math.max(0, g.waitSince + TURN_MS - Date.now()) : 0, strikes: STRIKES, sp: sp, res: d.res || null, note: d.note || ''
  };
}
// The computer's turns (games against the computer), straight after the player's
function cpuPlays(g) {
  const d = g.d, S = d.S, seat = d.seats[1];
  let guard = 0;
  while (d.kind === 'cpu' && !S.result && S.turn === 'r' && guard++ < 20) {
    const m = E.aiMove(S.board, S.hand.r, S.hand.b, seat.skill, S.R, 'r'); if (!m) break;
    logStep(d, E.move(S, 'r', m.hi, m.i), S);
  }
}
function logStep(d, step, S) { if (step.sudden) step.hands = { b: S.hand.b.slice(), r: S.hand.r.slice() }, step.turn = S.turn; d.log.push(step); }
// The end of a game: XP, stats, ratings, and the spoils of a Real Game. Runs in the queue.
async function finish(g) {
  const d = g.d, S = d.S;
  if (d.status !== 'active' || !S.result) return;
  d.status = 'over'; d.res = {}; g.seen = Date.now();
  const P = {};
  for (const i of [0, 1]) { const s = d.seats[i]; if (s.acc) P[SIDES[i]] = await load(s.acc); }
  for (const side of SIDES) {
    const p = P[side]; if (!p) continue;
    const me = d.seats[SIDES.indexOf(side)], foe = d.seats[SIDES.indexOf(other(side))], win = S.result === side, lose = S.result === other(side);
    const xp = d.real ? (win ? 3 + (foe.rank || 0) : lose ? 1 : 2) : (win ? 1 : 0);
    const up = gainXP(p, xp);
    if (d.real) {
      const st = p.st; st.games = (st.games || 0) + 1; st.combos = (st.combos || 0) + (S.said[side] || 0);
      if (st.wk !== weekId()) { st.wk = weekId(); st.wkw = 0; }
      if (win) { st.w = (st.w || 0) + 1; st.streak = (st.streak || 0) + 1; st.best = Math.max(st.best || 0, st.streak); st.wkw++; if (S.perfect) st.perfect = (st.perfect || 0) + 1; }
      else { st.streak = 0; if (lose) st.l = (st.l || 0) + 1; else st.d = (st.d || 0) + 1; }
    }
    d.res[side] = { xp: xp, rankUp: up };
  }
  // the spoils: the winner picks one of the loser's 5 cards, face down. A loser with only 5 cards keeps them.
  if (d.real && S.result !== 'd') {
    const w = S.result, l = other(w), L = P[l], slots = S.start[l].slice();
    for (let i = slots.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = slots[i]; slots[i] = slots[j]; slots[j] = t; }
    d.sp = { w: w, l: l, slots: slots, idx: null, safe: !!(L && total(L) <= 5), at: Date.now() };
    if (d.sp.safe) d.sp.slots = [];
    else if (!P[w]) await takeSpoil(g, Math.floor(rnd() * slots.length), P);   // the computer won: it takes one at random
  }
  // a rating for Real Games between two players, once both placed a card themselves
  if (d.kind === 'pvp' && d.real && P.b && P.r && S.result) {
    const own = SIDES.map(function (s) { return d.log.filter(function (x) { return x.who === s && !x.timed; }).length; });
    if (own[0] >= 1 && own[1] >= 1) {
      try {
        const cur = {};
        for (const s of d.seats) { await db.q("INSERT INTO ratings (account_id, game) VALUES ($1, 'triad') ON CONFLICT DO NOTHING", [s.acc]); cur[s.acc] = (await db.q("SELECT rating FROM ratings WHERE account_id = $1 AND game = 'triad'", [s.acc])).rows[0].rating; }
        const a = d.seats[0], b = d.seats[1], sa = S.result === 'b' ? 1 : S.result === 'r' ? 0 : 0.5, ea = 1 / (1 + Math.pow(10, (cur[b.acc] - cur[a.acc]) / 400)), k = Math.round(32 * (sa - ea));
        await db.q("UPDATE ratings SET rating = rating + $2, games = games + 1, wins = wins + $3, updated_at = now() WHERE account_id = $1 AND game = 'triad'", [a.acc, k, sa === 1 ? 1 : 0]);
        await db.q("UPDATE ratings SET rating = rating + $2, games = games + 1, wins = wins + $3, updated_at = now() WHERE account_id = $1 AND game = 'triad'", [b.acc, -k, sa === 0 ? 1 : 0]);
        d.rated = k;
      } catch (e) { console.error('triad rating', e.message); }
    }
  }
  for (const side of SIDES) if (P[side]) await store(d.seats[SIDES.indexOf(side)].acc, P[side]);
  bump(g);
}
// Move the picked card from the loser to the winner. P: profiles already loaded (saved by the caller), or none.
async function takeSpoil(g, idx, P) {
  const d = g.d, sp = d.sp; if (!sp || sp.idx !== null || sp.safe) return null;
  idx = Math.max(0, Math.min(sp.slots.length - 1, Math.floor(Number(idx) || 0)));
  const own = !P; P = P || {};
  const wSeat = d.seats[SIDES.indexOf(sp.w)], lSeat = d.seats[SIDES.indexOf(sp.l)];
  if (own) { if (wSeat.acc) P[sp.w] = await load(wSeat.acc); if (lSeat.acc) P[sp.l] = await load(lSeat.acc); }
  let n = sp.slots[idx];
  if (P[sp.l]) {
    if (!P[sp.l].cards[n]) { const alt = sp.slots.findIndex(function (x) { return P[sp.l].cards[x]; }); if (alt < 0) { sp.safe = true; bump(g); return null; } idx = alt; n = sp.slots[idx]; }   // in case it's gone
    if (total(P[sp.l]) <= 5) { sp.safe = true; bump(g); return null; }
    take(P[sp.l], n);
  }
  sp.idx = idx; d.res = d.res || {};
  if (P[sp.w]) { give(P[sp.w], n); const t = tiersDone(P[sp.w]); if (t.length) (d.res[sp.w] = d.res[sp.w] || {}).tiers = t; }
  if (own) { for (const s of SIDES) if (P[s]) await store(d.seats[SIDES.indexOf(s)].acc, P[s]); }
  bump(g); return n;
}
// Is this player in a Real Game now (playing, or waiting on its spoils)? Their cards are held until it's over.
function busyReal(acc) {
  for (const g of live.values()) {
    const d = g.d; if (!d.real) continue;
    const i = d.seats.findIndex(function (s) { return s.acc === acc; }); if (i < 0) continue;
    if (d.status === 'active' || (d.status === 'over' && d.sp && d.sp.idx === null && !d.sp.safe && d.sp.l === SIDES[i])) return g;
  }
  return null;
}
function activeCpu(acc) { for (const g of live.values()) if (g.d.kind === 'cpu' && g.d.status === 'active' && g.d.seats[0].acc === acc) return g; return null; }
// The game to show when the app opens: one still going, or a finished one waiting for its card to be picked
function current(acc) {
  let best = null;
  live.forEach(function (g) {
    const d = g.d, side = sideOf(g, acc); if (!side) return;
    const want = d.status === 'active' || (d.status === 'over' && d.sp && d.sp.idx === null && !d.sp.safe && d.sp.w === side);
    if (want && (!best || g.id > best.id)) best = g;
  });
  return best;
}
async function forfeit(g, side, why) {   // side loses
  const S = g.d.S; if (!S || S.result) return;
  S.result = other(side); g.d.forfeit = side; g.d.note = why || ''; await finish(g);
}

/* ---------- the clock: turns between two players, picks, lobbies and idle games ---------- */
function step(g, now) {
  const d = g.d;
  if (d.status === 'lobby' && now - g.seen > LOBBY_MS) { d.status = 'cancelled'; bump(g); return null; }
  if (d.status === 'active' && d.kind === 'cpu' && now - g.seen > CPU_IDLE_MS) return d.real ? serial(function () { return forfeit(g, 'b', 'left the game'); }) : (d.status = 'cancelled', bump(g), null);
  if (d.status === 'active' && d.kind === 'pvp' && !d.S.result && now - g.waitSince >= TURN_MS) {
    const S = d.S, side = S.turn, seat = d.seats[SIDES.indexOf(side)];
    g.waitSince = now;
    if ((seat.strikes || 0) >= STRIKES || seat.st === 'left') return serial(function () { return forfeit(g, side, seat.st === 'left' ? 'left the game' : 'ran out of time'); });
    seat.strikes = (seat.strikes || 0) + 1;
    const m = E.aiMove(S.board, S.hand[side], S.hand[other(side)], 1, S.R, side);
    if (m) { const st = E.move(S, side, m.hi, m.i); st.timed = true; logStep(d, st, S); }
    d.note = seat.name + ' ran out of time, so a card was played for them (' + seat.strikes + ' of ' + STRIKES + ').';
    bump(g);
    if (S.result) return serial(function () { return finish(g); });
  }
  if (d.status === 'over' && d.sp && d.sp.idx === null && !d.sp.safe && now - d.sp.at > (d.kind === 'pvp' ? PICK_MS : CPU_IDLE_MS)) return serial(function () { return takeSpoil(g, Math.floor(rnd() * d.sp.slots.length)); });
  return null;
}
let ticking = false, purged = '';
async function tick() {
  if (ticking) return; ticking = true;
  const now = Date.now();
  try {
    for (const g of live.values()) {
      try { const p = step(g, now); if (p) await p; } catch (e) { console.error('triad step', g.id, e.message); }
      if (g.dirty) await save(g).catch(function (e) { console.error('triad save', e.message); });
      const d = g.d, settled = d.status === 'cancelled' || (d.status === 'over' && (!d.sp || d.sp.idx !== null || d.sp.safe));
      if (settled && now - g.seen > KEEP_OVER_MS) live.delete(g.id);
    }
    if (purged !== weekId()) { await db.q("DELETE FROM scores WHERE board = 'triad:week' AND updated_at < $1", [weekStart().toISOString()]); purged = weekId(); }   // This Week starts again each Monday
  } catch (e) { console.error('triad tick', e.message); } finally { ticking = false; }
}
let timer = null;
function start() { if (!timer) timer = setInterval(tick, 500); if (timer.unref) timer.unref(); }
async function migrate() {
  await db.q(SCHEMA);
  (await db.q("SELECT id, d FROM triad_games WHERE status IN ('lobby', 'active', 'over') AND updated_at > now() - interval '1 day'")).rows.forEach(function (r) { load1(r.id, typeof r.d === 'string' ? JSON.parse(r.d) : r.d); });
}

/* ---------- invites and turns for the phone's notifications ---------- */
function inbox(me) {
  const invites = [], turns = [];
  live.forEach(function (g) {
    const d = g.d; if (d.kind !== 'pvp') return;
    if (d.status === 'lobby' && d.seats.some(function (s) { return s.tornId === me.torn_id && s.st === 'pending'; })) invites.push({ id: g.id, game: 'triad', from: d.seats[0].name, fromId: d.seats[0].tornId, real: !!d.real });
    const side = sideOf(g, me.id);
    if (d.status === 'active' && side && d.S.turn === side && !d.S.result) turns.push({ id: g.id, game: 'triad', left: Math.max(0, g.waitSince + TURN_MS - Date.now()) });
    if (d.status === 'over' && side && d.sp && d.sp.idx === null && !d.sp.safe && d.sp.w === side) turns.push({ id: g.id, game: 'triad', pick: true, left: Math.max(0, d.sp.at + PICK_MS - Date.now()) });
  });
  return { invites: invites, turns: turns };
}
function lobby(me) {
  const mine = [], open = [];
  live.forEach(function (g) {
    const d = g.d; if (d.kind !== 'pvp' || d.status === 'cancelled') return;
    const v = function () { const x = view(g, me); return { id: x.id, real: x.real, public: x.public, status: x.status, seats: x.seats, you: x.you, invited: x.invited, turn: x.turn, result: x.result, R: x.R }; };
    if (sideOf(g, me.id) || d.seats.some(function (s) { return s.tornId === me.torn_id && s.st === 'pending'; })) { if (d.status !== 'over' || Date.now() - g.seen < KEEP_OVER_MS) mine.push(v()); }
    else if (d.status === 'lobby' && d.public) open.push(v());
  });
  return { mine: mine.sort(function (a, b) { return b.id - a.id; }), open: open.sort(function (a, b) { return a.id - b.id; }).slice(0, 30) };
}
const pair = function (a, b) { return a < b ? [a, b] : [b, a]; };
async function playedToday(a, b) { const p = pair(a, b); return (await db.q('SELECT 1 FROM triad_pvp_days WHERE day = $1 AND lo = $2 AND hi = $3', [today(), p[0], p[1]])).rows.length > 0; }
// Both seats filled: check both hands again, take the tokens, deal and start. Returns an error message or ''.
async function begin(g) {
  const d = g.d, P = [], who = d.seats;
  for (const s of who) { const p = await load(s.acc); if (!p) return 'Both players need to open Tornie Triad first.'; newDay(p); P.push(p); }
  if (d.real) {
    if (await playedToday(who[0].acc, who[1].acc)) return 'You two have already played a Real Game today. Try again after the new Torn day.';
    for (let i = 0; i < 2; i++) { if (busyReal(who[i].acc) && busyReal(who[i].acc) !== g) return who[i].name + ' is already in a Real Game.'; if (P[i].free + P[i].bonus < 1) return who[i].name + ' has no play tokens left today.'; }
  }
  const hands = [];
  for (let i = 0; i < 2; i++) { const h = handFrom(P[i], who[i].hand, d.R); if (!h) return who[i].name + '\'s hand is no longer in their collection.'; hands.push(h); }
  if (d.real) { for (let i = 0; i < 2; i++) spend(P[i]); const p = pair(who[0].acc, who[1].acc); await db.q('INSERT INTO triad_pvp_days (day, lo, hi) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING', [today(), p[0], p[1]]); }
  for (let i = 0; i < 2; i++) { who[i].rank = E.rankOf(P[i].xp); await store(who[i].acc, P[i]); }
  d.S = E.newGame(hands[0], hands[1], d.R); d.status = 'active'; d.public = false; g.waitSince = Date.now(); bump(g);
  return '';
}

/* ---------- routes ---------- */
async function route(req, res, url, c) {
  const path = url.pathname, method = req.method;
  const me = await c.whoAsks(req);
  if (!me) return c.fail(res, 401, 'signed_out', 'Sign in to play online.');
  if (me.banned) return c.fail(res, 403, 'banned', 'This account can\'t play online.');
  if (!me.verified) return c.fail(res, 403, 'verify_first', 'Verify your Torn ID to play Tornie Triad online.');
  if (c.limited(c.ip, 'triad', 300, 60000)) return c.fail(res, 429, 'slow_down', 'Too many requests. Wait a minute.');
  let m;
  // Your collection (made on the first visit: 10 starter cards and a bonus card), today's tokens and the game you're in
  if (path === '/v1/triad/me' && method === 'GET') {
    return serial(async function () {
      let P = await load(me.id), welcome = null;
      if (!P) { P = fresh(url.searchParams.get('rp') === '1'); welcome = P.welcome; delete P.welcome; }
      P.rp = url.searchParams.get('rp') === '1';
      newDay(P); await store(me.id, P);
      const gifts = (await db.q('UPDATE triad_sends SET seen = TRUE WHERE to_acc = $1 AND NOT seen RETURNING from_name, n', [me.id])).rows.map(function (r) { return { from: r.from_name, n: r.n }; });
      const g = current(me.id);
      c.send(res, 200, { p: pv(P), welcome: welcome, gifts: gifts, game: g ? view(g, me) : null, loyal: ECO.LOYAL, prize: ECO.TIER_PRIZE });
    });
  }
  // The loyalty calendar: today's tokens, and a card on days 5, 10, 15, 20, 25 and 30
  if (path === '/v1/triad/claim' && method === 'POST') {
    return serial(async function () {
      const P = await load(me.id); if (!P) return c.fail(res, 400, 'no_profile', 'Open Tornie Triad first.');
      newDay(P);
      if (P.claimed) return c.fail(res, 400, 'claimed', 'Today\'s reward is claimed. Come back after the new Torn day.');
      const dd = ECO.LOYAL[P.day - 1]; addBonus(P, dd.tok); P.claimed = true;
      let got = null; if (dd.card) { got = rollFor(P, dd.card); give(P, got); }
      const tiers = tiersDone(P); await store(me.id, P);
      c.send(res, 200, { p: pv(P), day: P.day, tok: dd.tok, got: got, tiers: tiers });
    });
  }
  // Trade up: 5 spare cards of a tier (copies beyond the first) for 1 random card of the next tier
  if (path === '/v1/triad/tradeup' && method === 'POST') {
    const b = await c.readBody(req);
    return serial(async function () {
      const t = String(b.tier || ''), nx = ['1', '2', '3', '4'].indexOf(t) >= 0 ? E.TIER_ORDER[E.TIER_ORDER.indexOf(t) + 1] : null;
      const P = await load(me.id); if (!P || !nx) return c.fail(res, 400, 'bad_tier', 'Trade up works for Tier 1 to Tier 4.');
      if (busyReal(me.id)) return c.fail(res, 400, 'in_game', 'Finish your Real Game first.');
      const T = E.tiersOf(E.pool(true))[t], spare = function () { return T.reduce(function (a, n) { return a + Math.max(0, (P.cards[n] || 0) - 1); }, 0); };
      if (spare() < 5) return c.fail(res, 400, 'not_enough', 'You need 5 spare cards of this tier.');
      for (let k = 0; k < 5; k++) { const n = T.slice().sort(function (a, z) { return (P.cards[z] || 0) - (P.cards[a] || 0); })[0]; take(P, n); }
      const got = rollFor(P, [[nx, 100]]); give(P, got); const tiers = tiersDone(P); await store(me.id, P);
      c.send(res, 200, { p: pv(P), got: got, tiers: tiers });
    });
  }
  // A game against the computer: Real Game (1 token, cards can change hands) or Practice Game (free)
  if (path === '/v1/triad/play' && method === 'POST') {
    if (c.limited(c.ip, 'trnew', 60, 10 * 60000)) return c.fail(res, 429, 'slow_down', 'Too many new games. Wait a few minutes.');
    const b = await c.readBody(req);
    return serial(async function () {
      const P = await load(me.id); if (!P) return c.fail(res, 400, 'no_profile', 'Open Tornie Triad first.');
      newDay(P);
      const old = activeCpu(me.id);
      if (old) { if (old.d.real) await forfeit(old, 'b', 'left the game'); else { old.d.status = 'cancelled'; bump(old); } }
      const R = cleanRules(b.rules), real = !!b.real;
      if (real && busyReal(me.id)) return c.fail(res, 400, 'in_game', 'Finish your other Real Game first.');
      const P2 = await load(me.id) || P; newDay(P2);   // the forfeit above may have changed the collection
      const hand = handFrom(P2, b.hand, R); if (!hand) return c.fail(res, 400, 'bad_hand', 'Pick 5 cards from your collection.');
      if (real && !spend(P2)) return c.fail(res, 400, 'no_tokens', 'No play tokens left. 10 free tokens come every Torn day.');
      const opp = E.opponent(E.rankOf(P2.xp));
      const d = { kind: 'cpu', real: real, status: 'active', public: false, R: R, log: [],
        seats: [{ acc: me.id, tornId: me.torn_id, name: me.name, st: 'host', rank: E.rankOf(P2.xp) }, { acc: null, tornId: 0, name: opp.name, st: 'cpu', rank: opp.rank, skill: opp.skill }] };
      d.S = E.newGame(hand, E.oppHand(opp, E.pool(P2.rp)), R);
      await store(me.id, P2);
      const g = await create(d); cpuPlays(g); bump(g); await save(g);
      c.send(res, 200, { game: view(g, me), p: pv(P2) });
    });
  }
  // A game between two players: invite by Torn ID, make a public game, or Quick match
  if (path === '/v1/triad/pvp' && method === 'POST') {
    if (c.limited(c.ip, 'trnew', 60, 10 * 60000)) return c.fail(res, 429, 'slow_down', 'Too many new games. Wait a few minutes.');
    const b = await c.readBody(req);
    return serial(async function () {
      const P = await load(me.id); if (!P) return c.fail(res, 400, 'no_profile', 'Open Tornie Triad first.');
      const R = cleanRules(b.rules), real = !!b.real, to = Number(b.to) || 0;
      if (!handFrom(P, b.hand, R)) return c.fail(res, 400, 'bad_hand', 'Pick 5 cards from your collection.');
      if (real && P.free + P.bonus < 1) { newDay(P); if (P.free + P.bonus < 1) return c.fail(res, 400, 'no_tokens', 'No play tokens left. 10 free tokens come every Torn day.'); }
      if (b.quick) {
        let wait = null;
        live.forEach(function (g) { const d = g.d; if (!wait && d.kind === 'pvp' && d.status === 'lobby' && d.public && !!d.real === real && d.seats[0].acc !== me.id && d.seats[1].st === 'open') wait = g; });
        if (wait) {
          const s = wait.d.seats[1]; Object.assign(s, { acc: me.id, tornId: me.torn_id, name: me.name, st: 'joined', hand: b.hand });
          const err = await begin(wait);
          if (err) { Object.assign(s, { acc: null, tornId: 0, name: 'Open seat', st: 'open', hand: null }); return c.fail(res, 400, 'cant_start', err); }
          await save(wait); return c.send(res, 200, { game: view(wait, me), matched: true });
        }
      } else if (to) {
        if (!(to > 0 && to < 1e8) || to === me.torn_id) return c.fail(res, 400, 'bad_invite', 'Invite another player by their Torn ID.');
        const acc = (await db.q('SELECT id FROM accounts WHERE torn_id = $1 AND verified AND NOT banned', [to])).rows[0];
        if (!acc || !(await load(Number(acc.id)))) return c.fail(res, 400, 'no_player', 'That player hasn\'t played Tornie Triad online yet.');
        if (real && await playedToday(me.id, Number(acc.id))) return c.fail(res, 400, 'played_today', 'You two have already played a Real Game today. Try again after the new Torn day.');
      }
      let n = 0; live.forEach(function (g) { if (g.d.kind === 'pvp' && g.d.status === 'lobby' && g.d.seats[0].acc === me.id) n++; });
      if (n >= 5) return c.fail(res, 400, 'too_many', 'You have 5 games waiting for an opponent. Cancel one first.');
      const d = { kind: 'pvp', real: real, status: 'lobby', public: !to, R: R, log: [],
        seats: [{ acc: me.id, tornId: me.torn_id, name: me.name, st: 'host', hand: b.hand }, to ? { acc: null, tornId: to, name: '[' + to + ']', st: 'pending' } : { acc: null, tornId: 0, name: 'Open seat', st: 'open' }] };
      const g = await create(d);
      c.send(res, 200, { game: view(g, me), matched: false });
    });
  }
  // A card code from the developer: once, for the player it was made for
  if (path === '/v1/triad/redeem' && method === 'POST') {
    if (c.limited(c.ip, 'trcode', 20, 10 * 60000)) return c.fail(res, 429, 'slow_down', 'Too many tries. Wait a few minutes.');
    const b = await c.readBody(req);
    return serial(async function () {
      const chk = readCode(b.code, me.torn_id); if (chk.err) return c.fail(res, 400, 'bad_code', chk.err);
      const P = await load(me.id); if (!P) return c.fail(res, 400, 'no_profile', 'Open Tornie Triad first.');
      const ins = await db.q('INSERT INTO triad_codes (id, account_id, cards) VALUES ($1, $2, $3) ON CONFLICT (id) DO NOTHING RETURNING id', [chk.p.i, me.id, chk.p.c.join(',')]);
      if (!ins.rows.length) return c.fail(res, 400, 'used', 'That card code has already been used.');
      chk.p.c.forEach(function (n) { give(P, n); }); const tiers = tiersDone(P); await store(me.id, P);
      c.send(res, 200, { p: pv(P), got: chk.p.c, note: typeof chk.p.n === 'string' ? chk.p.n.slice(0, 120) : '', tiers: tiers });
    });
  }
  if (path === '/v1/triad/lobby' && method === 'GET') return c.send(res, 200, lobby(me));
  // Send a card to another player (3 a day; you keep at least 5)
  if (path === '/v1/triad/send' && method === 'POST') {
    const b = await c.readBody(req);
    return serial(async function () {
      const to = Number(b.to) || 0, n = Number(b.n) || 0;
      const P = await load(me.id); if (!P) return c.fail(res, 400, 'no_profile', 'Open Tornie Triad first.');
      if (!(to > 0 && to < 1e8) || to === me.torn_id) return c.fail(res, 400, 'bad_to', 'Send to another player by their Torn ID.');
      if (!P.cards[n]) return c.fail(res, 400, 'not_yours', 'That card isn\'t in your collection.');
      if (P.sends.day !== today()) P.sends = { day: today(), n: 0 };
      if (P.sends.n >= ECO.SENDS) return c.fail(res, 400, 'limit', 'You\'ve sent ' + ECO.SENDS + ' cards today. More after the new Torn day.');
      if (total(P) <= 5) return c.fail(res, 400, 'keep_five', 'You need to keep at least 5 cards.');
      if (busyReal(me.id)) return c.fail(res, 400, 'in_game', 'Finish your Real Game first.');
      const acc = (await db.q('SELECT id, name FROM accounts WHERE torn_id = $1 AND verified AND NOT banned', [to])).rows[0];
      const Q = acc ? await load(Number(acc.id)) : null;
      if (!Q) return c.fail(res, 400, 'no_player', 'That player hasn\'t played Tornie Triad online yet.');
      take(P, n); P.sends.n++; give(Q, n); tiersDone(Q);
      await store(me.id, P); await store(Number(acc.id), Q);
      await db.q('INSERT INTO triad_sends (from_acc, from_name, to_acc, n) VALUES ($1, $2, $3, $4)', [me.id, me.name, acc.id, n]);
      c.send(res, 200, { p: pv(P), to: acc.name });
    });
  }
  if (!(m = /^\/v1\/triad\/games\/(\d+)(?:\/([a-z]+))?$/.exec(path))) return c.fail(res, 404, 'not_found', 'Not found.');
  const g = live.get(Number(m[1]));
  if (!g) return c.fail(res, 404, 'no_game', 'That game has finished or was cancelled.');
  g.seen = Date.now();
  const d = g.d, side = sideOf(g, me.id), what = m[2] || '';
  const inv = d.seats.findIndex(function (s) { return s.tornId === me.torn_id && s.st === 'pending'; });
  if (method === 'GET' && !what) {
    if (!side && inv < 0 && !(d.public && d.status === 'lobby')) return c.fail(res, 403, 'not_yours', 'You\'re not in this game.');
    const since = Number(url.searchParams.get('v'));
    const reply = function () { if (!res.writableEnded) c.send(res, 200, { game: view(g, me) }); };
    if (url.searchParams.get('wait') === '1' && since === g.ver) {
      const w = { done: reply, timer: setTimeout(function () { g.waiters = g.waiters.filter(function (x) { return x !== w; }); reply(); }, WAIT_MS) };
      g.waiters.push(w);
      req.on('close', function () { clearTimeout(w.timer); g.waiters = g.waiters.filter(function (x) { return x !== w; }); });
      return;
    }
    return reply();
  }
  if (method !== 'POST') return c.fail(res, 404, 'not_found', 'Not found.');
  const b = await c.readBody(req);
  return serial(async function () {
    if (what === 'move') {
      if (d.status !== 'active' || !side) return c.fail(res, 400, 'not_now', 'This game isn\'t running.');
      const S = d.S, from = d.log.length, st = E.move(S, side, b.hi, b.cell);
      if (st.err) return c.fail(res, 400, st.err, st.err === 'not_your_turn' ? 'It\'s not your turn.' : 'That card can\'t go there.');
      logStep(d, st, S); d.note = ''; g.waitSince = Date.now();
      cpuPlays(g); bump(g);
      if (S.result) await finish(g);
      await save(g);
      return c.send(res, 200, { game: view(g, me), from: from });
    }
    if (what === 'pick') {
      if (d.status !== 'over' || !d.sp || d.sp.w !== side || d.sp.idx !== null || d.sp.safe) return c.fail(res, 400, 'not_now', 'There\'s no card to pick.');
      const n = await takeSpoil(g, b.slot); await save(g);
      return c.send(res, 200, { game: view(g, me), got: n });
    }
    if (what === 'resign') {
      if (!side) return c.fail(res, 403, 'not_yours', 'You\'re not in this game.');
      if (d.status === 'lobby') { d.status = 'cancelled'; bump(g); await save(g); return c.send(res, 200, { ok: true }); }
      if (d.status !== 'active') return c.fail(res, 400, 'not_now', 'This game has finished.');
      if (!d.real && d.kind === 'cpu') { d.status = 'cancelled'; bump(g); await save(g); return c.send(res, 200, { ok: true }); }
      await forfeit(g, side, 'resigned'); await save(g);
      return c.send(res, 200, { game: view(g, me) });
    }
    if (what === 'join') {
      if (d.kind !== 'pvp' || d.status !== 'lobby') return c.fail(res, 400, 'not_now', 'That game isn\'t open any more.');
      let i = inv; if (i < 0 && d.public && !side) i = d.seats.findIndex(function (s) { return s.st === 'open'; });
      if (i < 0) return c.fail(res, 400, 'not_now', 'That game isn\'t open any more.');
      const s = d.seats[i], keep = Object.assign({}, s);
      Object.assign(s, { acc: me.id, tornId: me.torn_id, name: me.name, st: 'joined', hand: b.hand });
      const err = await begin(g);
      if (err) { Object.assign(s, keep); return c.fail(res, 400, 'cant_start', err); }
      await save(g); return c.send(res, 200, { game: view(g, me) });
    }
    if (what === 'decline') {
      if (d.status !== 'lobby' || inv < 0) return c.fail(res, 400, 'not_now', 'That invite isn\'t open any more.');
      d.seats[inv].st = 'declined'; d.status = 'cancelled'; bump(g); await save(g);
      return c.send(res, 200, { ok: true });
    }
    if (what === 'cancel') {
      if (d.status !== 'lobby' || side !== 'b') return c.fail(res, 400, 'not_now', 'Only a game that hasn\'t started can be cancelled.');
      d.status = 'cancelled'; bump(g); await save(g);
      return c.send(res, 200, { ok: true });
    }
    return c.fail(res, 404, 'not_found', 'Not found.');
  });
}
// Deleting an account: lobbies are cancelled and running games are lost, as if they left
function forget(acc) {
  live.forEach(function (g) {
    const d = g.d;
    d.seats.forEach(function (s, i) {
      if (s.acc !== acc) return;
      if (d.status === 'lobby') { d.status = 'cancelled'; bump(g); }
      else if (d.status === 'active') { s.st = 'left'; d.S.result = other(SIDES[i]); d.forfeit = SIDES[i]; d.status = 'over'; bump(g); }
      s.acc = null;
    });
  });
}
module.exports = { migrate: migrate, start: start, route: route, inbox: inbox, forget: forget, _live: live, _tick: tick, BOARD_KEYS: BOARD_KEYS };

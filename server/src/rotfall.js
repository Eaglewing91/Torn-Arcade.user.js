// Rotfall's global leaderboards (verified players). Rotfall runs on the player's device, so the server can't watch
// it play. It checks what it can instead:
// - a run ticket is taken when a run starts (POST /v1/rotfall/start) and handed back with the result
//   (POST /v1/rotfall/end). A ticket works once, for that player only, and the result is refused if less real time
//   has passed than the run claims to have lasted;
// - impossible results are refused (too many kills for the time, a Nightmare clear shorter than a full stage).
// Four boards, written only here (scores sent from phones are refused): rotfall:daily (today's Daily Challenge:
// time survived, then kills), rotfall:endless (longest Endless run), rotfall:kills (most kills in one run) and
// rotfall:nightmare (stages cleared on Nightmare, up to 6), plus two running totals from every checked run:
// rotfall:totalkills and rotfall:totalbosses.
// When a new Torn day starts, the top 10 of yesterday's Daily Challenge win a prize (1st: 5 serum, 2nd and 3rd:
// 3 serum, 4th to 10th: 1,000 coins), collected by the phone the next time Rotfall opens (GET /v1/rotfall/prizes).
'use strict';
const crypto = require('crypto');
const db = require('./db');

const SCALE = Number(process.env.ROTFALL_CLOCK_SCALE) || 1;   // tests only: speeds up the run clock
const TICKET_MS = 4 * 3600000, MAX_T = 4 * 3600, STAGES = 6;
const PRIZE = [[5, 0], [3, 0], [3, 0], [0, 1000], [0, 1000], [0, 1000], [0, 1000], [0, 1000], [0, 1000], [0, 1000]];   // [serum, coins] by rank
const tickets = new Map();   // id -> { acc, t0, daily, endless, si, tier, day }

const SCHEMA = `
CREATE TABLE IF NOT EXISTS rotfall_players (
  account_id  BIGINT PRIMARY KEY REFERENCES accounts(id) ON DELETE CASCADE,
  nightmare   TEXT NOT NULL DEFAULT '',      -- stages cleared on Nightmare, e.g. '0,2,5'
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS rotfall_prizes (
  id          BIGSERIAL PRIMARY KEY,
  account_id  BIGINT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  day         TEXT NOT NULL,
  rank        INTEGER NOT NULL,
  serum       INTEGER NOT NULL,
  coins       INTEGER NOT NULL,
  claimed     BOOLEAN NOT NULL DEFAULT FALSE,
  UNIQUE (account_id, day)
);
CREATE TABLE IF NOT EXISTS rotfall_meta (k TEXT PRIMARY KEY, v TEXT NOT NULL);
`;
const today = function () { return new Date().toISOString().slice(0, 10); };

// A new Torn day: yesterday's Daily Challenge top 10 get their prizes, and the board starts again.
let rolling = null;
function rollover() {
  if (rolling) return rolling;
  rolling = (async function () {
    const t = today(), row = (await db.q("SELECT v FROM rotfall_meta WHERE k = 'day'")).rows[0];
    if (row && row.v === t) return;
    if (row) {
      const top = (await db.q("SELECT account_id FROM scores WHERE board = 'rotfall:daily' ORDER BY value DESC, updated_at ASC LIMIT 10")).rows;
      for (let i = 0; i < top.length; i++) {
        await db.q('INSERT INTO rotfall_prizes (account_id, day, rank, serum, coins) VALUES ($1, $2, $3, $4, $5) ON CONFLICT DO NOTHING', [top[i].account_id, row.v, i + 1, PRIZE[i][0], PRIZE[i][1]]);
      }
    }
    await db.q("DELETE FROM scores WHERE board = 'rotfall:daily'");
    await db.q("INSERT INTO rotfall_meta (k, v) VALUES ('day', $1) ON CONFLICT (k) DO UPDATE SET v = EXCLUDED.v", [t]);
  })().finally(function () { rolling = null; });
  return rolling;
}
async function best(acc, board, value) {
  await db.q('INSERT INTO scores (account_id, board, value) VALUES ($1, $2, $3) ON CONFLICT (account_id, board) DO UPDATE SET value = GREATEST(scores.value, EXCLUDED.value), updated_at = CASE WHEN EXCLUDED.value > scores.value THEN now() ELSE scores.updated_at END', [acc, board, value]);
}
async function add(acc, board, value) {
  await db.q('INSERT INTO scores (account_id, board, value) VALUES ($1, $2, $3) ON CONFLICT (account_id, board) DO UPDATE SET value = scores.value + EXCLUDED.value, updated_at = now()', [acc, board, value]);
}
async function migrate() { await db.q(SCHEMA); }
let timer = null;
function start() {
  if (timer) return;
  timer = setInterval(function () {
    const now = Date.now();
    tickets.forEach(function (k, id) { if (now - k.t0 > TICKET_MS) tickets.delete(id); });
    rollover().catch(function (e) { console.error('rotfall rollover', e.message); });
  }, 60000);
  if (timer.unref) timer.unref();
}

async function route(req, res, url, c) {
  const path = url.pathname, method = req.method;
  const me = await c.whoAsks(req);
  if (!me) return c.fail(res, 401, 'signed_out', 'Sign in to play online.');
  if (me.banned) return c.fail(res, 403, 'banned', 'This account can\'t play online.');
  if (!me.verified) return c.fail(res, 403, 'verify_first', 'Verify your Torn ID for the Rotfall leaderboards.');
  if (c.limited(c.ip, 'rotfall', 60, 60000)) return c.fail(res, 429, 'slow_down', 'Too many requests. Wait a minute.');
  if (path === '/v1/rotfall/start' && method === 'POST') {
    const b = await c.readBody(req);
    let mine = 0; tickets.forEach(function (k) { if (k.acc === me.id) mine++; });
    if (mine >= 5) tickets.forEach(function (k, id) { if (k.acc === me.id && mine > 4) { tickets.delete(id); mine--; } });   // keep the newest few
    const id = crypto.randomBytes(12).toString('base64url');
    const si = Math.max(0, Math.min(STAGES - 1, Number(b.si) | 0)), tier = Math.max(0, Math.min(2, Number(b.tier) | 0));
    tickets.set(id, { acc: me.id, t0: Date.now(), daily: !!b.daily, endless: !b.daily && !!b.endless, si: b.daily ? 0 : si, tier: b.daily || b.endless ? 0 : tier, day: today() });
    return c.send(res, 200, { ticket: id });
  }
  if (path === '/v1/rotfall/end' && method === 'POST') {
    const b = await c.readBody(req);
    const k = tickets.get(String(b.ticket || ''));
    if (!k || k.acc !== me.id) return c.fail(res, 400, 'no_ticket', 'That run wasn\'t started online.');
    tickets.delete(String(b.ticket));
    const t = Number(b.t), kills = Number(b.kills), elapsed = (Date.now() - k.t0) / 1000 * SCALE;
    if (!Number.isInteger(t) || !Number.isInteger(kills) || t < 0 || t > MAX_T || kills < 0) return c.fail(res, 400, 'bad_run', 'That result isn\'t valid.');
    if (elapsed < t * 0.95 - 3) return c.fail(res, 400, 'too_fast', 'That run ended sooner than it says it lasted.');
    if (kills > 30 * t + 200) return c.fail(res, 400, 'too_many', 'That many kills isn\'t possible in that time.');
    const bosses = Math.max(0, Math.min(Math.floor(t / 60) + 4, Number(b.bosses) | 0));   // a boss at most about once a minute
    const win = !!b.win && t >= 590 && !k.endless;
    await rollover();
    if (kills > 0) { await best(me.id, 'rotfall:kills', kills); await add(me.id, 'rotfall:totalkills', kills); }
    if (bosses > 0) await add(me.id, 'rotfall:totalbosses', bosses);
    if (k.endless && t > 0) await best(me.id, 'rotfall:endless', t);
    if (k.daily && k.day === today() && t > 0) await best(me.id, 'rotfall:daily', t * 10000 + Math.min(kills, 9999));
    let nightmare = null;
    if (win && k.tier === 2 && !k.daily) {
      await db.q('INSERT INTO rotfall_players (account_id) VALUES ($1) ON CONFLICT DO NOTHING', [me.id]);
      const row = (await db.q('SELECT nightmare FROM rotfall_players WHERE account_id = $1', [me.id])).rows[0];
      const set = new Set(String(row.nightmare || '').split(',').filter(Boolean).map(Number)); set.add(k.si);
      await db.q('UPDATE rotfall_players SET nightmare = $2, updated_at = now() WHERE account_id = $1', [me.id, Array.from(set).sort().join(',')]);
      nightmare = set.size;
      await db.q('INSERT INTO scores (account_id, board, value) VALUES ($1, $2, $3) ON CONFLICT (account_id, board) DO UPDATE SET value = EXCLUDED.value, updated_at = now()', [me.id, 'rotfall:nightmare', nightmare]);
    }
    return c.send(res, 200, { ok: true, nightmare: nightmare });
  }
  // Daily Challenge prizes waiting for this player (handed over once)
  if (path === '/v1/rotfall/prizes' && method === 'GET') {
    await rollover();
    const rows = (await db.q('UPDATE rotfall_prizes SET claimed = TRUE WHERE account_id = $1 AND NOT claimed RETURNING day, rank, serum, coins', [me.id])).rows;
    return c.send(res, 200, { prizes: rows.map(function (r) { return { day: r.day, rank: Number(r.rank), serum: Number(r.serum), coins: Number(r.coins) }; }) });
  }
  return c.fail(res, 404, 'not_found', 'Not found.');
}
function forget(acc) { tickets.forEach(function (k, id) { if (k.acc === acc) tickets.delete(id); }); }
module.exports = { migrate: migrate, start: start, route: route, forget: forget, rollover: rollover, _tickets: tickets, BOARDS: ['daily', 'endless', 'kills', 'nightmare', 'totalkills', 'totalbosses'] };

// Tornie Triad online, end to end against a local Postgres and a fake Torn API.
// Turns are sped up (TRIAD_TURN_MS, TRIAD_PICK_MS) so the clock can be tested in seconds.
'use strict';
const http = require('http'), path = require('path'), fs = require('fs'), { spawn, execFileSync } = require('child_process');
const Engine = require('../src/triad-engine'), E = Engine();
const PG = ['-h', '/tmp', '-p', '5433', '-U', 'postgres', '-d', 'arcade', '-At', '-X', '-q'];
const sql = s => execFileSync('psql', PG.concat(['-c', s]), { encoding: 'utf8' }).trim();
const KEYS = { AAAAAAAAAAAAAAAA: { id: 571041, name: 'Eaglewing' }, BBBBBBBBBBBBBBBB: { id: 2, name: 'Duke' }, CCCCCCCCCCCCCCCC: { id: 3, name: 'Leslie' } };
const fake = http.createServer((q, s) => { const k = (q.headers.authorization || '').replace('ApiKey ', ''); s.end(JSON.stringify(KEYS[k] ? { profile: KEYS[k] } : { error: { code: 2, error: 'x' } })); }).listen(5871);
const fails = [];
// a stand-in for the developer's signing key, so card codes can be tested
const kp = require('crypto').generateKeyPairSync('ec', { namedCurve: 'P-256' }), PUB = kp.publicKey.export({ format: 'jwk' });
const cardCode = p => { const data = Buffer.from(JSON.stringify(p)); return 'CARD-' + data.toString('base64url') + '.' + require('crypto').sign('sha256', data, { key: kp.privateKey, dsaEncoding: 'ieee-p1363' }).toString('base64url'); };
function check(n, ok, x) { console.log((ok ? 'ok   ' : 'FAIL ') + n + (x !== undefined && !ok ? '  ' + JSON.stringify(x).slice(0, 400) : '')); if (!ok) fails.push(n); }
async function call(m, p, body, tok) {
  const h = { 'Content-Type': 'application/json', 'X-Arcade-Version': '2.59.0' }; if (tok) h.Authorization = 'Bearer ' + tok;
  const r = await fetch('http://127.0.0.1:5870' + p, { method: m, headers: h, body: body ? JSON.stringify(body) : undefined });
  let j = null; try { j = await r.json(); } catch (e) {} return { status: r.status, body: j };
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const sum = c => Object.values(c).reduce((a, b) => a + b, 0);
const handOf = cards => { const h = []; Object.keys(cards).forEach(n => { for (let i = 0; i < cards[n] && h.length < 5; i++) h.push(+n); }); return h; };
const setCards = (torn, cards) => sql("UPDATE triad_players SET p = jsonb_set(p, '{cards}', '" + JSON.stringify(cards) + "'::jsonb) WHERE account_id = (SELECT id FROM accounts WHERE torn_id = " + torn + ')');
// play a game to the end: each side places its first card on the first empty square
async function playOut(id, toks) {
  let g = (await call('GET', '/v1/triad/games/' + id, null, toks[0].tok)).body.game; if (!g) return { err: 'no game' };
  for (let k = 0; k < 80; k++) {
    if (g.result || g.status !== 'active') return g;
    const who = toks.find(t => t.side === g.turn); if (!who) return g;
    const r = await call('POST', '/v1/triad/games/' + id + '/move', { hi: 0, cell: g.board.findIndex(x => !x) }, who.tok);
    if (r.status !== 200) { if (r.body && r.body.error === 'not_your_turn') { g = (await call('GET', '/v1/triad/games/' + id, null, toks[0].tok)).body.game; continue; } return { err: r.body }; }
    g = r.body.game;
  }
  return null;
}
(async () => {
  sql('DROP TABLE IF EXISTS triad_codes, triad_players, triad_games, triad_sends, triad_pvp_days, tornie_ids, trade_flags, trade_bans, chess_games, server_jobs, tornie_trades, tt_games, cloud_saves, scores, ratings, tokens, accounts CASCADE');
  const srv = spawn('node', [path.join(__dirname, '../src/server.js')], { env: Object.assign({}, process.env, { PORT: '5870', DATABASE_URL: 'postgres://postgres@localhost:5433/arcade', TORN_API: 'http://127.0.0.1:5871', NODE_PATH: path.join(__dirname, 'shim'), TRIAD_TURN_MS: '1200', TRIAD_PICK_MS: '1500', TRIAD_CODE_KEY: JSON.stringify(PUB) }), stdio: ['ignore', 'pipe', 'pipe'] });
  let logs = ''; srv.stdout.on('data', d => logs += d); srv.stderr.on('data', d => logs += d);
  for (let i = 0; i < 80 && !/port 5870/.test(logs); i++) await sleep(100);
  try {
    check('the server\'s engine is the phone\'s engine', fs.readFileSync(path.join(__dirname, '../src/triad-engine.js'), 'utf8') === require('../../tools/sync_triad_engine.js')());
    const tok = {};
    for (const [k, v] of Object.entries(KEYS)) tok[v.name] = (await call('POST', '/v1/auth/torn', { key: k })).body.token;
    const A = tok.Eaglewing, B = tok.Duke, C = tok.Leslie, guest = (await call('POST', '/v1/auth/guest')).body.token;
    let r = await call('GET', '/v1/triad/me', null, guest); check('guests can\'t play', r.status === 403);

    // the collection
    r = await call('GET', '/v1/triad/me', null, A);
    check('first visit: 10 starter cards and a bonus card', r.status === 200 && r.body.welcome.length === 11 && r.body.p.total === 11, r.body);
    check('10 free play tokens', r.body.p.tokens === 10 && r.body.loyal.length === 30);
    r = await call('GET', '/v1/triad/me', null, A); check('the welcome comes once', r.body.welcome === null && r.body.p.total === 11);
    r = await call('POST', '/v1/triad/claim', null, A); check('loyalty day 1: +2 tokens', r.status === 200 && r.body.p.tokens === 12 && r.body.got === null, r.body);
    r = await call('POST', '/v1/triad/claim', null, A); check('one claim a day', r.status === 400);
    sql("UPDATE triad_players SET p = p || '{\"last\":\"2000-01-01\",\"day\":4}'::jsonb WHERE account_id = (SELECT id FROM accounts WHERE torn_id = 571041)");
    r = await call('GET', '/v1/triad/me', null, A); check('a missed day starts the calendar again; free tokens back to 10', r.body.p.day === 1 && r.body.p.free === 10 && !r.body.p.claimed, r.body.p);
    sql("UPDATE triad_players SET p = p || '{\"day\":5,\"claimed\":false}'::jsonb WHERE account_id = (SELECT id FROM accounts WHERE torn_id = 571041)");
    r = await call('POST', '/v1/triad/claim', null, A); check('day 5 gives a Tier 1-2 card', r.status === 200 && r.body.got && ['1', '2'].includes(E.card(r.body.got).tier) && r.body.p.total === 12, r.body);

    // hands
    const me = (await call('GET', '/v1/triad/me', null, A)).body.p, hand = handOf(me.cards);
    r = await call('POST', '/v1/triad/play', { real: false, hand: [178, 178, 178, 178, 178], rules: {} }, A); check('a hand must be your own cards', r.status === 400 && r.body.error === 'bad_hand');
    r = await call('POST', '/v1/triad/play', { real: false, hand: hand.slice(0, 4), rules: {} }, A); check('a hand is 5 cards', r.status === 400);

    // a Practice Game against the computer
    r = await call('POST', '/v1/triad/play', { real: false, hand: hand, rules: { open: true, same: true, plus: true, combo: true } }, A);
    check('Practice Game starts', r.status === 200 && r.body.game.kind === 'cpu' && !r.body.game.real && r.body.p.tokens === me.tokens, r.body);
    let g = await playOut(r.body.game.id, [{ side: 'b', tok: A }]);
    check('Practice Game plays to the end on the server', g && g.result && g.status === 'over' && !g.sp, g);
    const xp1 = (await call('GET', '/v1/triad/me', null, A)).body.p.xp;
    check('Practice Game: 1 XP for a win, none otherwise', xp1 === (g.result === 'b' ? 1 : 0), { xp1, res: g.result });
    r = await call('POST', '/v1/triad/play', { real: false, hand: hand, rules: { open: false } }, A);
    check('with Open off the computer\'s cards stay hidden', r.body.game.hand.r.every(n => n === 0) || r.body.game.hand.r.length === 0, r.body.game.hand);
    r = await call('POST', '/v1/triad/games/' + r.body.game.id + '/move', { hi: 9, cell: 0 }, A); check('a bad move is refused', r.status === 400);

    // Real Games: tokens, XP and cards
    let seen = { w: 0, l: 0, d: 0 };
    for (let k = 0; k < 12 && (!seen.w || !seen.l); k++) {
      const before = (await call('GET', '/v1/triad/me', null, A)).body.p;
      r = await call('POST', '/v1/triad/play', { real: true, hand: handOf(before.cards), rules: { open: true, same: true, plus: true, combo: true } }, A);
      if (k === 0) check('Real Game costs 1 token', r.status === 200 && r.body.p.tokens === before.tokens - 1 && r.body.game.real, r.body);
      const gid = r.body.game.id;
      r = await call('POST', '/v1/triad/send', { to: 2, n: +Object.keys(before.cards)[0] }, A); if (k === 0) check('no sending during a Real Game', r.status === 400 && r.body.error === 'in_game', r.body);
      g = await playOut(gid, [{ side: 'b', tok: A }]);
      const after = (await call('GET', '/v1/triad/me', null, A)).body;
      if (g.result === 'b') {
        seen.w++;
        check('a win: pick one of 5 face down', after.game && after.game.sp && after.game.sp.slots === 5 && after.game.sp.n === null, after.game && after.game.sp);
        r = await call('POST', '/v1/triad/games/' + g.id + '/pick', { slot: 2 }, A);
        const now = (await call('GET', '/v1/triad/me', null, A)).body.p;
        if (seen.w === 1) check('the picked card joins the collection', r.status === 200 && r.body.got && now.cards[r.body.got] === (before.cards[r.body.got] || 0) + 1 && now.total === before.total + 1, { r: r.body, now: now.total });
        r = await call('POST', '/v1/triad/games/' + g.id + '/pick', { slot: 1 }, A); if (seen.w === 1) check('only one pick', r.status === 400);
        if (seen.w === 1) check('XP for a Real Game win is 3 + the opponent\'s rank', now.xp - before.xp === 3 + g.seats[1].rank, { got: now.xp - before.xp, rank: g.seats[1].rank });
      } else if (g.result === 'r') {
        seen.l++;
        if (seen.l === 1) check('a loss: the computer takes one of your 5', after.p.total === before.total - 1 && g.sp && after.p.xp - before.xp === 1, { b: before.total, a: after.p.total });
      } else { seen.d++; if (seen.d === 1) check('a draw moves no cards, 2 XP', after.p.total === before.total && after.p.xp - before.xp === 2); }
    }
    console.log('     real games:', JSON.stringify(seen));
    // the 5-card rule
    setCards(571041, { 1: 1, 4: 1, 7: 1, 13: 1, 10: 1 });
    for (let k = 0; k < 15; k++) {
      r = await call('POST', '/v1/triad/play', { real: true, hand: [1, 4, 7, 13, 10], rules: { open: true } }, A);
      g = await playOut(r.body.game.id, [{ side: 'b', tok: A }]);
      if (g.result === 'r') { const p = (await call('GET', '/v1/triad/me', null, A)).body.p; check('a player with 5 cards keeps them', p.total === 5 && g.sp && g.sp.safe, g.sp); break; }
      if (g.result === 'b') await call('POST', '/v1/triad/games/' + g.id + '/pick', { slot: 0 }, A), setCards(571041, { 1: 1, 4: 1, 7: 1, 13: 1, 10: 1 });
    }

    // trade up
    setCards(571041, { 1: 7, 4: 1, 7: 1, 13: 1, 10: 1 });
    r = await call('POST', '/v1/triad/tradeup', { tier: '1' }, A);
    check('trade up: 5 spare Tier 1 cards for a Tier 2 card', r.status === 200 && E.card(r.body.got).tier === '2' && r.body.p.cards[1] === 2 && r.body.p.total === 7, r.body);
    r = await call('POST', '/v1/triad/tradeup', { tier: '1' }, A); check('not without 5 spares', r.status === 400);
    r = await call('POST', '/v1/triad/tradeup', { tier: 'UR' }, A); check('no trade up from Ultra Rare', r.status === 400);

    // Send Card
    setCards(571041, { 1: 3, 4: 1, 7: 1, 13: 1, 10: 1, 178: 1 });
    r = await call('POST', '/v1/triad/send', { to: 2, n: 1 }, A); check('can\'t send to someone who hasn\'t played', r.status === 400 && r.body.error === 'no_player', r.body);
    await call('GET', '/v1/triad/me', null, B); await call('GET', '/v1/triad/me', null, C);
    r = await call('POST', '/v1/triad/send', { to: 2, n: 178 }, A); check('Send Card (a Mythical too)', r.status === 200 && r.body.to === 'Duke' && !r.body.p.cards[178] && r.body.p.sendsLeft === 2, r.body);
    r = await call('GET', '/v1/triad/me', null, B); check('the card arrives, with who sent it', r.body.p.cards[178] === 1 && r.body.gifts.length === 1 && r.body.gifts[0].from === 'Eaglewing', r.body.gifts);
    r = await call('POST', '/v1/triad/send', { to: 2, n: 1 }, A); r = await call('POST', '/v1/triad/send', { to: 2, n: 1 }, A);
    check('3 sends a day', r.status === 200 && r.body.p.sendsLeft === 0);
    sql("UPDATE triad_players SET p = jsonb_set(p, '{sends}', '{\"day\":\"2000-01-01\",\"n\":0}'::jsonb) WHERE account_id = (SELECT id FROM accounts WHERE torn_id = 571041)");
    r = await call('POST', '/v1/triad/send', { to: 2, n: 4 }, A); check('never below 5 cards', r.status === 400 && r.body.error === 'keep_five', r.body);
    r = await call('POST', '/v1/triad/send', { to: 571041, n: 4 }, A); check('not to yourself', r.status === 400);

    // card codes from the developer
    let code = cardCode({ i: 'ABCD1234', t: 571041, c: [178, 178, 110], n: 'Thanks for testing!' });
    r = await call('POST', '/v1/triad/redeem', { code: code }, B); check('a card code is only for its player', r.status === 400 && /another player/.test(r.body.message), r.body);
    r = await call('POST', '/v1/triad/redeem', { code: code }, A); check('a card code adds its cards', r.status === 200 && r.body.p.cards[178] === 2 && r.body.p.cards[110] === 1 && r.body.note === 'Thanks for testing!', r.body);
    r = await call('POST', '/v1/triad/redeem', { code: code }, A); check('a card code works once', r.status === 400 && r.body.error === 'used');
    r = await call('POST', '/v1/triad/redeem', { code: code.replace(/^CARD-./, 'CARD-B') }, A); check('a changed code is refused', r.status === 400 && r.body.error === 'bad_code');
    r = await call('POST', '/v1/triad/redeem', { code: cardCode({ i: 'OLD12345', t: 571041, c: [1], x: 20200101 }) }, A); check('an expired code is refused', r.status === 400 && /expired/.test(r.body.message));
    r = await call('POST', '/v1/triad/redeem', { code: cardCode({ i: 'BIG12345', t: 571041, c: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] }) }, A); check('up to 10 cards a code', r.status === 400);

    // leaderboards: written by the server only
    r = await call('POST', '/v1/scores', { scores: { 'triad:wins': 999 } }, A); check('phones can\'t send Tornie Triad scores', r.body.rejected.includes('triad:wins'));
    r = await call('GET', '/v1/leaderboard/triad:log?limit=10', null, A); check('Card Log board', r.status === 200 && r.body.players.length >= 2 && r.body.me.rank, r.body);
    r = await call('GET', '/v1/leaderboard/triad:loyal', null, A); check('Most Loyal board', r.status === 200 && r.body.players.some(p => p.name === 'Eaglewing'));
    r = await call('GET', '/v1/leaderboard/triad:myth', null, B); check('Mythicals board', r.body.players.some(p => p.name === 'Duke' && p.value === 1), r.body);
    for (const k of ['wins', 'streak', 'cards', 'ur', 'xp', 'perfect', 'combo', 'week']) { r = await call('GET', '/v1/leaderboard/triad:' + k, null, A); if (r.status !== 200) check('board ' + k, false, r.body); }
    check('all 12 boards answer', true);

    // between two players
    setCards(571041, { 1: 2, 4: 2, 7: 2, 13: 2, 10: 2 }); setCards(2, { 15: 2, 18: 2, 20: 2, 30: 2, 180: 2 });
    r = await call('POST', '/v1/triad/pvp', { to: 2, real: true, hand: [1, 4, 7, 13, 10], rules: { open: true, same: true } }, A);
    const pid = r.body.game.id; check('invite to a Real Game', r.status === 200 && r.body.game.status === 'lobby', r.body);
    r = await call('GET', '/v1/inbox', null, B); check('the invite reaches them', r.body.invites.some(x => x.game === 'triad' && x.id === pid && x.from === 'Eaglewing'), r.body);
    const tA = (await call('GET', '/v1/triad/me', null, A)).body.p.tokens, tB = (await call('GET', '/v1/triad/me', null, B)).body.p.tokens;
    r = await call('POST', '/v1/triad/games/' + pid + '/join', { hand: [1, 1, 1, 1, 1] }, B); check('their hand must be theirs too', r.status === 400);
    const v0 = (await call('GET', '/v1/triad/games/' + pid, null, A)).body.game.ver, t0 = Date.now(), wait = call('GET', '/v1/triad/games/' + pid + '?wait=1&v=' + v0, null, A);
    await sleep(200);
    r = await call('POST', '/v1/triad/games/' + pid + '/join', { hand: [15, 18, 20, 30, 180] }, B); check('join starts the game', r.status === 200 && r.body.game.status === 'active' && r.body.game.you === 'r', r.body);
    const wv = await wait; check('the host hears at once (long poll)', wv.body.game.status === 'active' && Date.now() - t0 < 5000);
    check('games between players cost no tokens', (await call('GET', '/v1/triad/me', null, A)).body.p.tokens === tA && (await call('GET', '/v1/triad/me', null, B)).body.p.tokens === tB);
    r = await call('GET', '/v1/inbox', null, wv.body.game.turn === 'b' ? A : B); check('your turn shows in the inbox', r.body.turns.some(x => x.game === 'triad' && x.id === pid), r.body);
    r = await call('POST', '/v1/triad/games/' + pid + '/move', { hi: 0, cell: 0 }, wv.body.game.turn === 'b' ? B : A); check('not your turn', r.status === 400 && r.body.error === 'not_your_turn');
    g = await playOut(pid, [{ side: 'b', tok: A }, { side: 'r', tok: B }]);
    check('a game between two players plays to the end', g && g.status === 'over' && g.result, g);
    if (g.result !== 'd') {
      const W = g.result === 'b' ? A : B, L = g.result === 'b' ? B : A, lb = (await call('GET', '/v1/triad/me', null, L)).body.p.total;
      r = await call('POST', '/v1/triad/games/' + pid + '/pick', { slot: 0 }, L); check('only the winner picks', r.status === 400);
      r = await call('POST', '/v1/triad/games/' + pid + '/pick', { slot: 4 }, W);
      check('the winner takes a card from the loser', r.status === 200 && (await call('GET', '/v1/triad/me', null, L)).body.p.total === lb - 1, r.body);
      r = await call('GET', '/v1/leaderboard/triad', null, A); check('Top Duelists: a rating from Real Games between players', r.status === 200 && r.body.players.length === 2, r.body);
    }
    r = await call('POST', '/v1/triad/pvp', { to: 2, real: true, hand: [1, 4, 7, 13, 10], rules: {} }, A); check('1 Real Game a day with the same player', r.status === 400 && r.body.error === 'played_today', r.body);
    // the clock: a friendly game where nobody plays is lost on time after 3 cards played for you
    r = await call('POST', '/v1/triad/pvp', { to: 2, real: false, hand: [1, 4, 7, 13, 10], rules: {} }, A); const fid = r.body.game.id;
    r = await call('POST', '/v1/triad/games/' + fid + '/join', { hand: [15, 18, 20, 30, 180] }, B);
    await sleep(1200 * 8 + 1500);
    g = (await call('GET', '/v1/triad/games/' + fid, null, A)).body.game;
    check('out of time: cards played for them, then the game is lost', g.status === 'over' && g.forfeit && g.log.filter(x => x.timed).length >= 3, { st: g.status, f: g.forfeit, timed: g.log.filter(x => x.timed).length, res: g.result });
    // Quick match
    r = await call('POST', '/v1/triad/pvp', { quick: true, real: false, hand: [15, 18, 20, 30, 180], rules: { open: true } }, B); check('Quick match with no one waiting opens a public game', r.status === 200 && !r.body.matched && r.body.game.public);
    r = await call('GET', '/v1/triad/lobby', null, C); check('public games are listed', r.body.open.length === 1, r.body);
    const cc = (await call('GET', '/v1/triad/me', null, C)).body.p.cards;
    r = await call('POST', '/v1/triad/pvp', { quick: true, real: false, hand: handOf(cc), rules: {} }, C); check('Quick match joins it', r.status === 200 && r.body.matched && r.body.game.status === 'active', r.body);
    // account deletion
    r = await call('DELETE', '/v1/me', null, C); await sleep(300); check('deleting an account removes the collection', r.status === 200 && sql("SELECT count(*) FROM triad_players p JOIN accounts a ON a.id = p.account_id WHERE a.torn_id = 3") === '0', [r.status, r.body, sql('SELECT count(*) FROM accounts WHERE torn_id = 3')]);
    check('no server errors', !/error/i.test(logs.replace(/no_game|bad_move/g, '')), logs.slice(-800));
  } catch (e) { console.log(e); fails.push('crash'); }
  srv.kill(); fake.close();
  console.log(fails.length ? fails.length + ' FAILED' : 'all passed');
  process.exit(fails.length ? 1 : 0);
})();

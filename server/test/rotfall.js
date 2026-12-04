// Rotfall leaderboards end to end: run tickets, the time check, the four boards and Daily Challenge prizes.
'use strict';
const http = require('http'), path = require('path'), { spawn, execFileSync } = require('child_process');
const PG = ['-h', '/tmp', '-p', '5433', '-U', 'postgres', '-d', 'arcade', '-At', '-X', '-q'];
const sql = s => execFileSync('psql', PG.concat(['-c', s]), { encoding: 'utf8' }).trim();
const KEYS = { AAAAAAAAAAAAAAAA: { id: 571041, name: 'Eaglewing' }, BBBBBBBBBBBBBBBB: { id: 2, name: 'Duke' } };
const fake = http.createServer((q, s) => { const k = (q.headers.authorization || '').replace('ApiKey ', ''); s.end(JSON.stringify(KEYS[k] ? { profile: KEYS[k] } : { error: { code: 2, error: 'x' } })); }).listen(5871);
const fails = [];
function check(n, ok, x) { console.log((ok ? 'ok   ' : 'FAIL ') + n + (x !== undefined && !ok ? '  ' + JSON.stringify(x).slice(0, 300) : '')); if (!ok) fails.push(n); }
async function call(m, p, body, tok) {
  const h = { 'Content-Type': 'application/json', 'X-Arcade-Version': '2.62.0' }; if (tok) h.Authorization = 'Bearer ' + tok;
  const r = await fetch('http://127.0.0.1:5870' + p, { method: m, headers: h, body: body ? JSON.stringify(body) : undefined });
  let j = null; try { j = await r.json(); } catch (e) {} return { status: r.status, body: j };
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  sql('DROP TABLE IF EXISTS rotfall_players, rotfall_prizes, rotfall_meta, triad_codes, triad_players, triad_games, triad_sends, triad_pvp_days, tornie_ids, trade_flags, trade_bans, chess_games, server_jobs, tornie_trades, tt_games, cloud_saves, scores, ratings, tokens, accounts CASCADE');
  // the clock runs 60x fast in this test: 10 seconds of waiting count as 10 minutes of play
  const srv = spawn('node', [path.join(__dirname, '../src/server.js')], { env: Object.assign({}, process.env, { PORT: '5870', DATABASE_URL: 'postgres://postgres@localhost:5433/arcade', TORN_API: 'http://127.0.0.1:5871', NODE_PATH: path.join(__dirname, 'shim'), ROTFALL_CLOCK_SCALE: '60' }), stdio: ['ignore', 'pipe', 'pipe'] });
  let logs = ''; srv.stdout.on('data', d => logs += d); srv.stderr.on('data', d => logs += d);
  for (let i = 0; i < 80 && !/port 5870/.test(logs); i++) await sleep(100);
  try {
    const A = (await call('POST', '/v1/auth/torn', { key: 'AAAAAAAAAAAAAAAA' })).body.token, B = (await call('POST', '/v1/auth/torn', { key: 'BBBBBBBBBBBBBBBB' })).body.token;
    const guest = (await call('POST', '/v1/auth/guest')).body.token;
    let r = await call('POST', '/v1/rotfall/start', {}, guest); check('guests have no tickets', r.status === 403);
    // a normal run
    r = await call('POST', '/v1/rotfall/start', { si: 0, tier: 0 }, A); const t1 = r.body.ticket; check('a run ticket', r.status === 200 && typeof t1 === 'string', r.body);
    await sleep(2200);   // = 132 s of play
    r = await call('POST', '/v1/rotfall/end', { ticket: t1, t: 300, kills: 400, level: 20, win: false }, A); check('a run longer than the real time is refused', r.status === 400 && r.body.error === 'too_fast', r.body);
    r = await call('POST', '/v1/rotfall/end', { ticket: t1, t: 100, kills: 400, level: 20, win: false }, A); check('a ticket works once', r.status === 400 && r.body.error === 'no_ticket');
    r = await call('POST', '/v1/rotfall/start', { si: 0, tier: 0 }, A); let tk = r.body.ticket; await sleep(2200);
    r = await call('POST', '/v1/rotfall/end', { ticket: tk, t: 100, kills: 9000, level: 20, win: false }, A); check('too many kills for the time is refused', r.status === 400 && r.body.error === 'too_many');
    r = await call('POST', '/v1/rotfall/start', { si: 0, tier: 0 }, A); tk = r.body.ticket; await sleep(2200);
    r = await call('POST', '/v1/rotfall/end', { ticket: tk, t: 120, kills: 350, level: 18, win: false }, B); check('another player can\'t use your ticket', r.status === 400);
    r = await call('POST', '/v1/rotfall/end', { ticket: tk, t: 120, kills: 350, level: 18, win: false }, A); check('a checked run is accepted', r.status === 200, r.body);
    r = await call('GET', '/v1/leaderboard/rotfall:kills', null, A); check('Most Kills board', r.body.players[0].value === 350, r.body);
    // endless
    r = await call('POST', '/v1/rotfall/start', { endless: true, si: 2 }, A); tk = r.body.ticket; await sleep(3200);
    r = await call('POST', '/v1/rotfall/end', { ticket: tk, t: 180, kills: 600, level: 25, win: true }, A); check('Endless run', r.status === 200);
    r = await call('GET', '/v1/leaderboard/rotfall:endless', null, A); check('Endless board (time survived)', r.body.players[0].value === 180 && r.body.me.rank === 1, r.body);
    r = await call('GET', '/v1/leaderboard/rotfall:kills', null, A); check('Most Kills keeps the best', r.body.players[0].value === 600);
    r = await call('GET', '/v1/leaderboard/rotfall:totalkills', null, A); check('Total Kills adds every run', r.body.players[0].value === 950, r.body);
    r = await call('POST', '/v1/rotfall/start', { si: 0, tier: 0 }, A); tk = r.body.ticket; await sleep(2200);
    r = await call('POST', '/v1/rotfall/end', { ticket: tk, t: 120, kills: 100, bosses: 50, level: 10, win: false }, A); check('a run with bosses', r.status === 200);
    r = await call('GET', '/v1/leaderboard/rotfall:totalbosses', null, A); check('Total Boss Kills is capped to what the time allows (2 min = 6)', r.body.players[0].value === 6, r.body);
    // a Nightmare clear needs a full stage
    r = await call('POST', '/v1/rotfall/start', { si: 3, tier: 2 }, A); tk = r.body.ticket; await sleep(10200);   // = 10 min 12 s
    r = await call('POST', '/v1/rotfall/end', { ticket: tk, t: 605, kills: 2500, level: 40, win: true }, A); check('Nightmare clear', r.status === 200 && r.body.nightmare === 1, r.body);
    r = await call('POST', '/v1/rotfall/start', { si: 3, tier: 2 }, A); tk = r.body.ticket; await sleep(10200);
    r = await call('POST', '/v1/rotfall/end', { ticket: tk, t: 605, kills: 2500, level: 40, win: true }, A); check('the same stage twice counts once', r.body.nightmare === 1);
    r = await call('GET', '/v1/leaderboard/rotfall:nightmare', null, A); check('Nightmare Clears board', r.body.players[0].value === 1, r.body);
    // Daily Challenge and prizes
    for (const [tok, t, k] of [[A, 150, 300], [B, 160, 200]]) { r = await call('POST', '/v1/rotfall/start', { daily: true }, tok); const d = r.body.ticket; await sleep(2900); r = await call('POST', '/v1/rotfall/end', { ticket: d, t: t, kills: k, level: 10, win: false }, tok); }
    r = await call('GET', '/v1/leaderboard/rotfall:daily', null, A); check('Daily Challenge board: longest survival first', r.body.players[0].name === 'Duke' && r.body.players[0].value === 160 * 10000 + 200, r.body);
    r = await call('POST', '/v1/scores', { scores: { 'rotfall:daily': 9999999 } }, A); check('phones can\'t send Rotfall scores', r.body.rejected.includes('rotfall:daily'));
    r = await call('GET', '/v1/rotfall/prizes', null, B); check('no prizes before the day ends', r.status === 200 && r.body.prizes.length === 0, r.body);
    sql("UPDATE rotfall_meta SET v = '2000-01-01' WHERE k = 'day'");   // pretend a new Torn day has started
    r = await call('GET', '/v1/rotfall/prizes', null, B); check('1st place: 5 serum', r.body.prizes.length === 1 && r.body.prizes[0].rank === 1 && r.body.prizes[0].serum === 5, r.body);
    r = await call('GET', '/v1/rotfall/prizes', null, B); check('a prize is handed over once', r.body.prizes.length === 0);
    r = await call('GET', '/v1/rotfall/prizes', null, A); check('2nd place: 3 serum', r.body.prizes.length === 1 && r.body.prizes[0].serum === 3, r.body);
    r = await call('GET', '/v1/leaderboard/rotfall:daily', null, A); check('the Daily Challenge board starts again', r.body.players.length === 0, r.body);
    r = await call('DELETE', '/v1/me', null, B); check('deleting an account', r.status === 200 && sql("SELECT count(*) FROM rotfall_prizes p JOIN accounts a ON a.id = p.account_id WHERE a.torn_id = 2") === '0');
    check('no server errors', !/error/i.test(logs.replace(/too_fast|too_many|no_ticket/g, '')), logs.slice(-500));
  } catch (e) { console.log(e); fails.push('crash'); }
  srv.kill(); fake.close();
  console.log(fails.length ? fails.length + ' FAILED' : 'all passed');
  process.exit(fails.length ? 1 : 0);
})();

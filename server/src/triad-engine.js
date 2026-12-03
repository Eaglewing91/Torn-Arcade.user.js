// Tornie Triad: a copy of the rules engine in Torn-Arcade.user.js (made by tools/sync_triad_engine.js; do not edit here).
'use strict';
const TRIAD_DATA = 'Pawsprout,3,3434,2;Brambark,3,5456,5;Grimthorn,3f,7666,8;Kindlekit,1,3434,2;Scorchtail,1,4646,5;Blazeknuckle,16,a656,9;Splotter,2,3344,2;Surgotter,2,4466,5;Dreadnotter,2g,6577,8;Chiplet,09,3432,1;Spirehawk,09,4543,3;Skyscraptor,09,5754,6;Gutterat,0,3522,1;Rodfather,0f,5744,5;Munchgrub,b,3333,1;Lampupa,b,3243,1;Neonmoth,b9,3537,4;Fuzzwatt,4,2624,2;Sparkstrider,4,4736,5;Rubblet,c8,5162,2;Wreckasaur,c8,7283,5;Pickpockit,f,5733,4;Swindlefox,f,5834,5;Kingpinx,f6,a746,9;Ashpup,1f,5533,3;Cinderhound,1f,6545,5;Arsonarch,1f,a757,a;Flickerfly,b4,2523,1;Neonsting,b4,5735,5;Binkit,07,3333,1;Garbandit,07,6644,5;Sprocklet,g,3243,1;Gearmastiff,g,6464,5;Sewerwing,9f,3423,1;Echoshade,9f,5645,5;Shardlet,c,3362,2;Prismhide,c,6284,5;Crownstone,ca,82a7,9;Boremole,8,4332,1;Drillbaron,8g,6554,5;Mildewling,73,3344,2;Stenchbloom,73,5357,5;Puddlefin,2,2532,1;Harbourmaw,2f,6644,5;Rashjelly,27,2525,2;Dreadjelly,27,5648,7;Pinchling,2c,4242,1;Unionclaw,2c,6473,5;Squawkgull,29,2523,1;Stormglider,29,4835,5;Hootlet,9a,3434,2;Moonsage,9a,3657,6;Coinkoi,2e,4433,2;Ribbonfin,2e,6644,5;Monsoonarch,2e,a577,a;Nutling,0,3522,1;Hoardtail,0,5744,5;Leafhop,3,3533,2;Bramblejack,3,5744,5;Zenbloom,3a,3335,2;Lotoracle,3a,3657,6;Stagrapple,b6,7554,6;Mossfawn,30,3533,2;Vinestag,36,6555,6;Sootling,7,2244,1;Fumestack,7,5456,5;Scraptick,gb,3342,1;Armourbeetle,gb,6374,5;Sparkwisp,4,2424,1;Pylonarch,4g,4667,7;Jabaroo,6,4422,1;Hookaroo,6,7554,6;Clipfrog,4g,3454,3;Coilcroak,4g,5466,6;Wispdoe,d3,4545,4;Hollowstag,d3,a667,a;Dicelet,a,3434,2;Jackpotamus,a0,3656,5;Bluffkit,a,3535,3;Aceprowler,af,5857,8;Wardwisp,d,2523,1;Flickerghast,d,3636,4;Dreadmare,df,6a47,9;Gauzekit,d0,3443,2;Unravelynx,d0,6365,5;Pumpkid,d3,3443,2;Hallowking,d1,755a,9;Grimgable,cd,6275,5;Polypup,2c,3364,3;Atollith,2c,6386,7;Coconutter,36,4532,2;Palmbrute,36,7554,6;Nestshell,28,4264,3;Isleback,28,6386,7;Lumenhawk,94,4746,6;Lidlurk,0d,6275,5;Discorb,ag,3477,6;Sleetpup,5,4433,2;Blizzardane,56,6654,6;Slidling,52,3443,2;Tuxarch,52,6476,7;Yetot,50,4233,1;Glacierhulk,5c,7374,6;Bytemite,b4,3535,3;Lagmantis,ba,7a46,9;Cygnice,59,3434,2;Tiaraswan,5a,566a,9;Wyrmlet,e,5443,3;Summitwyrm,e9,a667,a;Forgemaw,16,a667,a;Rimewing,59,6a67,a;Gridlock,4g,6a67,a;Lockheart,ge,83a8,a;Graveshift,df,7a57,a;Tidecrown,2e,a568,a;Tornova,ea,7a66,a;Rimelisk,c5,6386,7;Chimeram,85,6564,6;Snowstalk,5f,7756,8;Borealowl,5a,665a,9;Genesite,ec,a667,a;Stagtitan,b6,7475,7;Gablet,cd,3243,1;Bulbchick,94,2523,1;Containmaw,0d,7286,7;Glitterbit,ag,2334,1;Siegehound,g6,a476,9;Landfillord,07,8476,8;Champaroo,6,a656,9;Demolith,c8,8384,7;Nightscreech,9f,7a55,9;Dustdillo,8,3342,1;Tumbledillo,8,5373,4;Quakedillo,8c,7484,7;Candlekin,d1,3335,2;Wickwraith,d1,3558,6;Barkseal,2,3443,2;Tusklord,25,6366,6;Torchgecko,1,3524,2;Kilndrake,1c,6566,7;Pluglet,4,3524,2;Fusebox,4g,4566,6;Antling,b,3333,1;Marchant,b,5542,3;Colonyqueen,ba,6577,8;Pricklet,3,4253,2;Saguardo,36,7365,6;Cragling,c,4152,1;Canyonox,c8,7374,6;Bogling,72,3443,2;Mirelord,72,6377,7;Shiverling,d5,3535,3;Glacighast,d5,5668,8;Scribblet,a,2435,2;Headliner,a0,4658,7;Sparkeel,24,3535,3;Stormeel,24,6757,8;Gymrat,6,5432,2;Liftlord,60,7464,6;Snitchick,f9,3522,1;Crowbar,f9,7754,7;Scalekin,e,5443,3;Drakkenfire,e1,a667,a;Goldgnaw,0g,5843,5;Clovebun,3e,3746,5;Fogfox,d5,5736,6;Pearlurk,2e,5387,7;Piggibank,g0,4376,5;Neonarch,49,6a58,a;Mimesite,ag,7a66,a;Astrafox,e1,7a57,a;Lurelet,2f,4334,2;Gloomangler,2f,a458,9;Clampip,2c,4273,3;Pearlord,2c,73a7,9;Cadetling,6g,5443,3;Gladiatron,6g,a575,9;Synthex,a,6a67,a;Mirabit,a,7a66,a;Lizzlet,h,4633,3;Scalewarden,h,5475,6;Tyrantwyrm,hf,a766,a;Furnacelord,1h,a676,a;Alleydrake,h0,4633,3;Kingpinwyrm,h0,7765,8;Kitewyrm,h9,4633,3;Skyserpent,h9,5758,8;Bogdrake,h2,4264,3;Mirewyrm,h2,7567,8;Magmole,h8,4264,3;Lavawyrm,h8,7765,8;Rivetail,hg,4264,3;Ironwyrm,hg,6487,8;Smoulderling,hd,3636,4;Ashwyrm,hd,5758,8;Hoardrake,h0,6386,7;Valdrakon,he,a667,a;Coronaswan,5i,676a,a;Lunarch,9i,575a,9;Pixelpup,i,4444,3;Glitterhound,i,5834,5;Glamourwolf,i0,575a,9;Charmlet,i,4554,4;Luckcharm,i,5758,8;Bloomette,i3,4554,4;Petalqueen,i3,5758,8;Wishmoth,ib,4554,4;Dreamoth,ib,5758,8;Sugarpaw,i0,4633,3;Candiclaw,i0,7765,8;Glimmerfin,i2,4554,4;Coralune,i2,5758,8;Fizzwick,i4,6845,7;Mirthling,ia,4554,4;Jesterine,ia,5758,8;Hearthwarden,id,66a7,a;Emberveil,id,66a7,a;Ashlumen,id,66a7,a;Gustling,9,4633,3;Galeclaw,9,7765,8;Cliffkite,9c,4264,3;Updrafter,9c,7765,8;Featherpunk,9f,6845,7;Chimewing,9a,4658,7;Gridmaster,4g,575a,9;Cogpup,g,4554,4;Gearhound,g,6856,8;Rustcrab,g2,4264,3;Ironpincer,g2,7765,8;Cranebeak,g9,7664,7;Marshnewt,23,4554,4;Reedgator,23,6487,8;Saltpup,25,4554,4;Brineseal,25,6487,8;Lanternkoi,24,4658,7;Bogbubble,27,6386,7;Emberbat,19,4633,3;Pyrobat,19,7567,8;Ashtoad,18,4264,3;Magmatoad,18,6487,8;Cindermule,16,7664,7;Smogtower,7,4757,7;Sludgerat,70,4633,3;Sewerking,70,6487,8;Drainsnake,7g,4554,4;Pipecobra,7g,7765,8;Pocketcoon,0f,4633,3;Heistcoon,0f,7765,8;Bouncerox,06,6386,7;Gloomhood,f,4633,3;Hoodlurk,f,7567,8;Ravenkin,f9,4633,3;Ravenmarshal,f9,7765,8;Sootsprite,d1,3636,4;Smokeshade,d1,5758,8;Rubblewisp,dc,4264,3;Ruinwraith,dc,6487,8';
  /* ================= Tornie Triad: the rules engine =================
     Triple Triad (Final Fantasy VIII) with the Tornies as cards. No screen, sound or storage: the same code will run
     on the Torn Arcade server for Real Games (copied there as triad-engine.js, like tt-engine.js).
     Cards: "Name,types(base36),ranks(hex top/right/bottom/left),level(hex)" for Tornies 1-257 (types are not used).
     A board is 9 cells of null or { n, own } with own 'b' (the player) or 'r' (the opponent). */
  function TriadEngine(raw, rnd) {
    rnd = rnd || Math.random;
    const UR = [110, 111, 112, 113, 116, 169, 170, 171, 179, 216, 217, 218], MYTH = [178, 197, 121, 114, 115];
    const DEX = raw.split(';').map(function (s, i) {
      const p = s.split(','); const L = parseInt(p[3], 16), n = i + 1;
      return { n: n, name: p[0], r: p[2].split('').map(function (c) { return parseInt(c, 16); }), L: L,
        tier: MYTH.indexOf(n) >= 0 ? 'M' : UR.indexOf(n) >= 0 ? 'UR' : String(Math.min(5, Math.ceil(L / 2))) };
    });
    const card = function (n) { return DEX[n - 1]; };
    const TIER_ORDER = ['1', '2', '3', '4', '5', 'UR', 'M'];
    const RANKS = [['Rookie', 0], ['Pickpocket', 75], ['Hustler', 200], ['Dealer', 400], ['Enforcer', 700], ['Fixer', 1100], ['Lieutenant', 1600], ['Underboss', 2250], ['Kingpin', 3100], ['Legend', 4250]];
    const rankOf = function (xp) { let r = 0; RANKS.forEach(function (x, i) { if (xp >= x[1]) r = i; }); return r; };
    // what an opponent of each rank brings (tier odds in %) and how well it plays (0 careless .. 3 thinks a move ahead)
    const OPP = [
      { t: [['1', 100]], skill: 0 }, { t: [['1', 60], ['2', 40]], skill: 0 }, { t: [['1', 20], ['2', 60], ['3', 20]], skill: 1 },
      { t: [['2', 40], ['3', 60]], skill: 1 }, { t: [['3', 60], ['4', 40]], skill: 2 }, { t: [['3', 30], ['4', 60], ['5', 10]], skill: 2 },
      { t: [['4', 70], ['5', 30]], skill: 2 }, { t: [['4', 40], ['5', 55], ['UR', 5]], skill: 3 }, { t: [['5', 85], ['UR', 15]], skill: 3 },
      { t: [['5', 75], ['UR', 25]], skill: 3 }];
    const NAMES = ['Lucky Lou', 'Ace Malone', 'Dicey Dee', 'Velvet Vic', 'Big Sal', 'Neon Nina', 'Slick Rick', 'Mama Jackpot', 'Two-Bit Tony', 'Snake Eyes', 'Lady Luck', 'The Croupier',
      'Card Shark Cass', 'Fat Stack Frankie', 'Baccarat Bea', 'Joker Jay', 'Silent Sid', 'Dollar Dot', 'High Roller Hank', 'Queenie Spades', 'Monte Mo', 'Riverboat Ray', 'Chip Charlie', 'Wildcard Wren'];
    const pick = function (a) { return a[Math.floor(rnd() * a.length)]; };
    // tiers from a pool of card numbers (the cards this player can use: 1-179, or 1-257 with Ravenport)
    const tiersOf = function (pool) { const T = {}; pool.forEach(function (n) { const t = card(n).tier; (T[t] = T[t] || []).push(n); }); return T; };
    const roll = function (odds, T) {   // odds: [[tier, percent], ...] -> a card number
      let x = rnd() * 100, t = odds[odds.length - 1][0];
      for (let i = 0; i < odds.length; i++) { if (x < odds[i][1]) { t = odds[i][0]; break; } x -= odds[i][1]; }
      const p = T[t] && T[t].length ? T[t] : T[TIER_ORDER.filter(function (k) { return T[k] && T[k].length; })[0]];
      return pick(p);
    };
    const opponent = function (myRank) {
      const r = Math.max(0, Math.min(9, myRank + [-1, 0, 0, 0, 1][Math.floor(rnd() * 5)]));   // usually your rank, sometimes one either side
      return { name: pick(NAMES), rank: r, skill: OPP[r].skill };
    };
    // the opponent's hand: no repeats; 1 game in 100 one card is swapped for a Mythical
    const oppHand = function (opp, pool) {
      const T = tiersOf(pool), h = []; let guard = 0;
      while (h.length < 5 && guard++ < 300) { const n = roll(OPP[opp.rank].t, T); if (h.indexOf(n) < 0) h.push(n); }
      if (T.M && T.M.length && rnd() < 0.01) h[Math.floor(rnd() * 5)] = pick(T.M);
      return h;
    };
    const DIRS = [[-1, 0, 0, 2], [0, 1, 1, 3], [1, 0, 2, 0], [0, -1, 3, 1]];   // dRow, dCol, my side, their side (top, right, bottom, left)
    const near = function (i, d) { const r = Math.floor(i / 3) + d[0], c = i % 3 + d[1]; return r < 0 || r > 2 || c < 0 || c > 2 ? -1 : r * 3 + c; };
    // place done already (b[i] set); flip everything the rules allow. Returns the cells flipped (in order) and the rules that fired.
    const resolve = function (b, i, who, R) {
      const flips = [], said = [], chain = [], me = card(b[i].n);
      const basic = function (at, ch) {
        DIRS.forEach(function (d) {
          const j = near(at, d), o = j < 0 ? null : b[j]; if (!o || o.own === b[at].own) return;
          if (card(b[at].n).r[d[2]] > card(o.n).r[d[3]]) { o.own = b[at].own; flips.push(j); if (ch) chain.push(j); }
        });
      };
      const special = function (key, val) {
        const groups = {};
        DIRS.forEach(function (d) {
          const j = near(i, d);
          if (j < 0) { if (key === 'Same' && R.wall && me.r[d[2]] === 10) (groups.eq = groups.eq || []).push('W'); return; }   // Same Wall: the edge counts as A
          if (!b[j]) return; const k = val(me.r[d[2]], card(b[j].n).r[d[3]]); if (k !== null) (groups[k] = groups[k] || []).push(j);
        });
        for (const k in groups) if (groups[k].length >= 2) {
          let hit = false;
          groups[k].forEach(function (j) { if (j !== 'W' && b[j].own !== who) { b[j].own = who; flips.push(j); chain.push(j); hit = true; } });
          if (hit && said.indexOf(key) < 0) said.push(key);
        }
      };
      if (R.same) special('Same', function (a, o) { return a === o ? 'eq' : null; });
      if (R.plus) special('Plus', function (a, o) { return a + o; });
      basic(i, false);
      if (R.combo && chain.length) { let g = 0; while (chain.length && g++ < 20) { const before = flips.length; basic(chain.shift(), true); if (flips.length > before && said.indexOf('Combo') < 0) said.push('Combo'); } }
      return { flips: flips, said: said };
    };
    const score = function (b, h) { const s = { b: h.b.length, r: h.r.length }; b.forEach(function (x) { if (x) s[x.own]++; }); return s; };
    const copy = function (b) { return b.map(function (x) { return x && { n: x.n, own: x.own }; }); };
    const moves = function (b, hand) { const out = []; hand.forEach(function (n, hi) { for (let i = 0; i < 9; i++) if (!b[i]) out.push({ hi: hi, i: i, n: n }); }); return out; };
    const tryMove = function (b, m, who, R) { const c = copy(b); c[m.i] = { n: m.n, own: who }; return { b: c, flips: resolve(c, m.i, who, R).flips.length }; };
    // the computer's move for side me ('r' unless given): careless ones half the time play anything, better ones keep strong cards back,
    // cover weak sides next to empty squares, and the best subtract the player's best reply
    const aiMove = function (b, hand, foeHand, skill, R, me) {
      me = me || 'r'; const foe = me === 'r' ? 'b' : 'r';
      const all = moves(b, hand); if (!all.length) return null;
      if (skill === 0 && rnd() < 0.5) return pick(all);
      let best = null;
      all.forEach(function (m) {
        const t = tryMove(b, m, me, R), c = card(m.n); let sc = t.flips * 10;
        if (skill >= 2) { sc -= c.L * 0.6; DIRS.forEach(function (d) { const j = near(m.i, d); if (j >= 0 && !t.b[j]) sc -= (10 - c.r[d[2]]) * 0.35; }); }
        if (skill >= 3) { let worst = 0; moves(t.b, foeHand).forEach(function (o) { worst = Math.max(worst, tryMove(t.b, o, foe, R).flips); }); sc -= worst * 8; }
        sc += rnd() * (skill === 1 ? 4 : 0.5);
        if (!best || sc > best.sc) best = { sc: sc, hi: m.hi, i: m.i };
      });
      return best;
    };
    /* ---------- a whole game: the same steps on the phone (Practice Games offline) and on the server (everything online) ---------- */
    // S: { board, hand: { b, r }, start: { b, r }, turn, sd (Sudden Death replays), R (rules), said: { b, r }, result: null | 'b' | 'r' | 'd' }
    const newGame = function (hb, hr, R, first) {
      return { board: Array(9).fill(null), hand: { b: hb.slice(), r: hr.slice() }, start: { b: hb.slice(), r: hr.slice() }, turn: first || (rnd() < 0.5 ? 'b' : 'r'), sd: 0, R: R, said: { b: 0, r: 0 }, result: null };
    };
    // One card placed. Returns the step ({ who, hi, n, cell, flips, said, sudden? }) or { err }.
    const move = function (S, who, hi, cell) {
      if (S.result) return { err: 'over' };
      if (S.turn !== who) return { err: 'not_your_turn' };
      hi = Number(hi); cell = Number(cell);
      if (!(cell >= 0 && cell < 9 && Math.floor(cell) === cell) || S.board[cell] || !(hi >= 0 && hi < S.hand[who].length && Math.floor(hi) === hi)) return { err: 'bad_move' };
      const n = S.hand[who].splice(hi, 1)[0]; S.board[cell] = { n: n, own: who };
      const res = resolve(S.board, cell, who, S.R); S.said[who] += res.said.length;
      S.turn = who === 'b' ? 'r' : 'b';
      const step = { who: who, hi: hi, n: n, cell: cell, flips: res.flips, said: res.said };
      if (S.board.every(Boolean)) {
        const sc = score(S.board, S.hand);
        if (sc.b === sc.r && S.R.sudden && S.sd < 5) {   // Sudden Death: play again with the cards each side ended with
          const h = { b: S.hand.b.slice(), r: S.hand.r.slice() }; S.board.forEach(function (x) { h[x.own].push(x.n); });
          S.sd++; S.board = Array(9).fill(null); S.hand = h; S.turn = rnd() < 0.5 ? 'b' : 'r'; step.sudden = true;
        } else { S.result = sc.b > sc.r ? 'b' : sc.b < sc.r ? 'r' : 'd'; S.perfect = S.result !== 'd' && S.board.every(function (x) { return x.own === S.result; }); }
      }
      return step;
    };
    // Every card a player could get: Tornies 1-179, and the Ravenport ones (180-257) with the add-on
    const pool = function (rp) { const out = []; for (let n = 1; n <= (rp ? 257 : 179); n++) out.push(n); return out; };
    /* ---------- the collection (kept by the server; the phone shows it) ---------- */
    const byName = function (nm) { return DEX.find(function (c) { return c.name === nm; }).n; };
    const ECO = {
      STARTER: ['Pawsprout', 'Kindlekit', 'Splotter', 'Gutterat', 'Chiplet', 'Munchgrub', 'Fuzzwatt', 'Rubblet', 'Binkit', 'Lizzlet'].map(byName),
      WELCOME: [['1', 40], ['2', 28], ['3', 18], ['4', 9], ['5', 2.5], ['UR', 2], ['M', 0.5]],
      FREE: 10, BONUS_CAP: 30, SENDS: 3,
      TIER_PRIZE: { '1': 5, '2': 5, '3': 8, '4': 10, '5': 15, UR: 20, M: 30 },
      LOYAL: (function () {   // the 30-day loyalty calendar
        const d = [];
        for (let i = 1; i <= 30; i++) d.push({ tok: i <= 5 ? 2 : i <= 15 ? 3 : i <= 25 ? 4 : 5,
          card: { 5: [['1', 50], ['2', 50]], 10: [['2', 50], ['3', 50]], 15: [['3', 75], ['4', 25]], 20: [['3', 50], ['4', 50]], 25: [['4', 80], ['5', 20]], 30: [['5', 90], ['UR', 9], ['M', 1]] }[i] || null,
          label: { 5: 'Tier 1–2', 10: 'Tier 2–3', 15: 'Tier 3–4', 20: 'Tier 3–4', 25: 'Tier 4–5', 30: 'Loyalty Pack' }[i] || '' });
        return d;
      })()
    };
    return { DEX: DEX, card: card, TIER_ORDER: TIER_ORDER, RANKS: RANKS, rankOf: rankOf, OPP: OPP, tiersOf: tiersOf, roll: roll,
      opponent: opponent, oppHand: oppHand, resolve: resolve, score: score, aiMove: aiMove, rnd: rnd, newGame: newGame, move: move, pool: pool, ECO: ECO };
  }
module.exports = function (rnd) { return TriadEngine(TRIAD_DATA, rnd); };

"""Torn Arcade forum post, in TUCC's style (dark and red, numbered sections, a dropdown for each game).
Built to the Torn HTML Handbook (tested 14/11/26): inline styles only, allowed CSS only, no classes or ids, no emoji,
plain ASCII. Writes docs/forum-post.html. Check it with: python3 tools/check_forum_post.py docs/forum-post.html"""
import os
VER = '2.66'
RAW = 'https://raw.githubusercontent.com/Eaglewing91/Torn-Arcade.user.js/main/screenshots/forum/'
INSTALL = 'https://github.com/Eaglewing91/Torn-Arcade.user.js/raw/main/Torn-Arcade.user.js'
REPO = 'https://github.com/Eaglewing91/Torn-Arcade.user.js'
BG, CARD, ROW2, LINE, TXT, DIM, RED, REDL, GOLD = '#0f0f11', '#18181b', '#1f1f23', '#3f3f46', '#f4f4f5', '#a1a1aa', '#dc2626', '#f87171', '#f87171'
ACC, ACC2 = REDL, '#5f1414'
FONT = ''
PILLS = {'green': ('#14351f', '#4ade80'), 'grey': ('#27272a', '#f4f4f5'), 'dim': ('#27272a', '#a1a1aa'), 'red': ('#3b1113', '#fca5a5'), 'blue': ('#14243b', '#7cb7ff')}

def pill(t, kind='grey', fg=None):
    bg, fc = PILLS.get(kind, (kind, fg or '#ffffff'))
    return f'<span style="padding: 1px 9px; border-radius: 9px; background: {bg}; color: {fc}; font-size: 11px; font-weight: bold;">{t}</span> '
def b(t): return f'<strong>{t}</strong>'
def link(href, t): return f'<a style="color: {REDL};" href="{href}">{t}</a>'
def h2(n, t):
    return (f'<h2 style="margin: 28px 0 10px; color: {TXT}; font-size: 17px; letter-spacing: 2px; text-transform: uppercase;">'
            f'<span style="display: inline-block; width: 26px; height: 26px; line-height: 26px; text-align: center; border-radius: 50%; background: {RED}; color: #ffffff; font-size: 13px; letter-spacing: 0;">{n}</span> {t}</h2>\n')
def p(t, dim=False): return f'<p style="margin: 8px 0;{" color: " + DIM + "; font-size: 13px;" if dim else ""}">{t}</p>\n'
def ul(items): return '<ul>' + ''.join(f'<li>{i}</li>' for i in items) + '</ul>\n'
def img(name, alt, w=None):
    return f'<div style="text-align: center; margin: 8px 0 0;"><img style="border-radius: 8px; border: 1px solid {LINE};" src="{RAW}{name}" alt="{alt}"{" width=" + chr(34) + str(w) + chr(34) if w else ""} /></div>'
def card(title, text, w='29%'):
    return (f'<div style="width: {w}; min-width: 200px; padding: 10px 12px; background: {CARD}; border: 1px solid {LINE}; border-radius: 10px; text-align: left;">'
            f'<div style="color: {REDL}; font-weight: bold; font-size: 13px; padding: 0 0 4px;">{title}</div><div style="font-size: 13px; color: {TXT};">{text}</div></div>')
def cards(items, w='29%'):
    return '<div style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; padding: 4px 0;">' + ''.join(card(t, x, w) for t, x in items) + '</div>\n'
def rows(pairs):   # the label / value table used for details and Terms of Service
    return (f'<div style="border: 1px solid {LINE}; border-radius: 8px; overflow: hidden; margin: 8px 0; font-size: 13px; background: {CARD};">' +
            ''.join(f'<div style="display: flex; gap: 10px; padding: 6px 10px;{" background: " + ROW2 + ";" if i % 2 else ""}"><div style="width: 28%; min-width: 110px; color: {DIM};">{k}</div><div style="width: 70%;">{v}</div></div>'
                    for i, (k, v) in enumerate(pairs)) + '</div>\n')
def label(t): return f'<div style="color: {REDL}; font-size: 11px; font-weight: bold; letter-spacing: 1px;">{t}</div>'
def tos(pairs, title=''): return (label(title.upper()) if title else label('TERMS OF SERVICE')) + rows(pairs)
def steps(items):
    return (f'<div style="border: 1px solid {LINE}; border-radius: 8px; overflow: hidden; margin: 8px 0;">' +
            ''.join(f'<div style="display: flex; gap: 10px; align-items: center; padding: 7px 10px; background: {ROW2 if i % 2 else CARD};"><div style="width: 28px;">'
                    f'<span style="display: inline-block; width: 24px; height: 24px; line-height: 24px; text-align: center; border-radius: 50%; background: #27272a; border: 1px solid {LINE}; color: {REDL}; font-weight: bold; font-size: 12px;">{i + 1}</span></div>'
                    f'<div style="width: 92%; font-size: 13px;">{s}</div></div>' for i, s in enumerate(items)) + '</div>\n')
def drop(ic, name, tag, body, pills=''):
    return (f'<div style="background: {CARD}; border: 1px solid {LINE}; border-radius: 10px; padding: 8px 12px; margin: 8px 0;"><details><summary>{ic} '
            f'<span style="font-weight: bold;">{name}</span> <span style="color: {DIM}; font-size: 12px;">{tag}</span> {pills}</summary>{body}</details></div>\n')
def tiles(items):
    return ('<div style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; padding: 10px 0 0;">' + ''.join(
        f'<div style="width: 21%; min-width: 120px; padding: 8px; background: {CARD}; border: 1px solid {LINE}; border-radius: 10px; text-align: center;">'
        f'<div style="font-size: 22px; font-weight: bold; color: {REDL}; text-align: center;">{n}</div><div style="font-size: 12px; color: {DIM}; text-align: center;">{t}</div></div>' for n, t in items) + '</div>\n')
def hero(kicker, title, sub, pill_rows, icon=''):
    return (f'<div style="background: linear-gradient(135deg, #18181b, #5f1414, #18181b); border: 1px solid #7f1d1d; border-radius: 14px; padding: 22px 16px; text-align: center;">'
            f'<div style="font-size: 12px; letter-spacing: 4px; color: {REDL}; font-weight: bold; text-align: center;">{kicker}</div>{icon}'
            f'<div style="font-size: 40px; font-weight: bold; color: #ffffff; letter-spacing: 6px; line-height: 1.2; text-align: center;">{title}</div>'
            f'<div style="color: {TXT}; font-size: 15px; text-align: center;">{sub}</div>' +
            ''.join(f'<div style="padding: {"12px" if i == 0 else "6px"} 0 0; text-align: center;">{r}</div>' for i, r in enumerate(pill_rows)) +
            f'<div style="padding: 8px 0 0; color: {DIM}; font-size: 13px; text-align: center;">by <a style="color: {REDL};" href="/profiles.php?XID=571041">Eaglewing [571041]</a></div></div>\n')
def outro(title, sub, btn):
    return (f'<div style="margin: 24px 0 0; background: linear-gradient(135deg, #18181b, #5f1414, #18181b); border: 1px solid #7f1d1d; border-radius: 14px; padding: 18px 16px; text-align: center;">'
            f'<div style="font-size: 18px; font-weight: bold; color: #ffffff; letter-spacing: 3px; text-align: center;">{title}</div>'
            f'<div style="color: {DIM}; font-size: 13px; padding: 4px 0 0; text-align: center;">{sub}</div>'
            f'<div style="padding: 12px 0 0; text-align: center;"><a style="display: inline-block; background: {RED}; color: #ffffff; font-weight: bold; padding: 9px 24px; border-radius: 10px; text-decoration: none;" href="{INSTALL}">{btn}</a></div></div>\n')
def frame(inner): return f'<div style="background: {BG}; color: {TXT}; border: 1px solid {LINE}; border-radius: 14px; padding: 16px 18px 20px; font-size: 14px; line-height: 1.5;">\n{inner}</div>\n'
ICON_ID = {'Tornies': 'pocket', 'Tornie Triad': 'triad', 'Angry Bogies': 'bogies', 'Faction Defence': 'defence', 'Flappy Torn': 'flappy',
           "Anton's Egg Dash": 'eggdash', 'Torn Territories': 'territories', 'Chess': 'chess', 'Rotfall': 'rotfall'}
def appicon(name, size):
    return f'<img style="vertical-align: middle; border-radius: 7px;" src="{RAW}icons/{ICON_ID[name]}.png" alt="{name}" width="{size}" height="{size}" />'
def lettericon(t):
    return f'<span style="display: inline-block; width: 26px; line-height: 26px; text-align: center; border-radius: 7px; background: #27272a; border: 1px solid {LINE}; color: #fff; font-size: 10px; font-weight: bold;">{t}</span>'

ON = pill('Online', 'blue')
GAMES = [  # -, -, -, name, tag, pills, pictures, one-line summary, detail rows
 (0, 0, 0, 'Tornies', 'creature-collecting RPG', pill('Online trades', 'blue'), [('v266-tornies.jpg', 'Exploring Torn City', 520)],
  'Catch, train and battle your way across Torn City.',
  [('What it is', 'A creature-collecting RPG. Start in Maple Hollow with one of three partner Tornies, win 8 Arena medals, then face the Torn Council and the Champion.'),
   ('Tornies', '179 to catch (257 with the free Ravenport expansion), 17 types and 181 moves.'),
   ('Extras', 'Day and night, weather, fishing, eggs, golden Tornies, merits and a Battle Tower.'),
   ('Online', 'Safe trades at any Clinic Tornie Locker: the swap only happens when both of you confirm.'),
   ('Guide', link(f'{REPO}/blob/main/guide/Tornies-Field-Guide.pdf', 'Tornies Field Guide') + ' (PDF)')]),
 (0, 0, 0, 'Tornie Triad', 'card game', ON, [('v266-triad-menu.jpg', 'The Tornie Triad menu', 520), ('v266-triad.jpg', 'A game of Tornie Triad', 520)],
  'Triple Triad, played with your Tornies.',
  [('What it is', 'Every Tornie is a card with four numbers and a tier. Place five cards on a 3x3 board and flip your opponent\'s by beating the touching number.'),
   ('Rules', 'Open, Same, Same Wall, Plus, Combo, Sudden Death and Random, each switchable.'),
   ('Tiers', 'Tier 1 to Tier 5, Ultra Rare and Mythical. Opponents get tougher from Rookie to Legend.'),
   ('Offline', 'Practice Games with every Tornie as a card.'),
   ('Online', 'Your own collection, Real Games where the winner takes a card, a loyalty calendar, the Card Log, Send Card, games against players and 12 leaderboards. A Real Game against the computer costs 1 play token; against players it\'s free.')]),
 (0, 0, 0, 'Angry Bogies', 'slingshot game', '', [('v266-bogies.jpg', 'The first level', 520)],
  'Bogie versus the Racket.',
  [('What it is', 'Fling Bogies into the gang\'s hideouts, smash the structures and knock out every thug.'),
   ('Levels', '15, with three stars each, from the backstreets to Racket HQ.'),
   ('Bogies', 'The Slime, the Fuzz that splits in three, the Brawler and the explosive Bot.')]),
 (0, 0, 0, 'Faction Defence', 'tower defence', '', [('v266-defence.jpg', 'Wave 1 on Westgate', 520)],
  'Hold your Faction HQ against the Racket.',
  [('What it is', 'Raiders walk the roads to your HQ. Build and upgrade defenders beside the road.'),
   ('Maps', '30 waves on 6 maps, from Westgate to Racket HQ.'),
   ('Defenders', 'Gunner, Cannon, Molotov, Taser and Sniper.'),
   ('Bosses', 'The Enforcer, the Riot Captain and the Juggernaut.')]),
 (0, 0, 0, 'Flappy Torn', 'arcade', '', [('v266-flappy.jpg', 'Flappy Torn in flight', 520)],
  'Tap to fly through the gaps over the Torn City skyline.',
  [('What it is', 'Every pipe is a point. Everyone plays the same difficulty, so every score counts on one leaderboard.')]),
 (0, 0, 0, "Anton's Egg Dash", 'endless runner', '', [('v266-egg.jpg', 'Anton on the run', 520)],
  'Anton, in his bunny onesie, runs the rooftops with the police on his tail.',
  [('What it is', 'Jump the gaps, slide under washing lines and hide from police drones.'),
   ('Scoring', 'Gold eggs, rotten eggs and combos up to x5, plus Carrot Bursts and the Bunny suit.')]),
 (0, 0, 0, 'Torn Territories', 'board game', ON, [('v266-territories.jpg', 'Building on the board', 520)],
  'Build your way to 14 Respect.',
  [('What it is', 'Roll the dice, collect Brick, Wood, Wheat, Ore and Cotton, and build roads, safehouses and HQs.'),
   ('Modes', 'The computer (Easy, Normal or Hard), pass-and-play, or online against up to 3 players.'),
   ('Flight Paths', 'An expansion with islands named after Torn\'s travel destinations, flight routes and the Air Marshal.'),
   ('Fair play', 'Online games are run on the server, so nobody can cheat and you only see your own cards.')]),
 (0, 0, 0, 'Chess', 'classic', ON, [('v266-chess.jpg', 'Chess against the computer', 520)],
  'Classic chess with Staunton-style pieces and smooth animations.',
  [('Modes', 'The computer on Easy, Normal or Hard, or online by Torn ID or Quick match with a 45-second move clock and a rating.'),
   ('Rules', 'Castling, en passant, promotion and every draw rule.')]),
 (0, 0, 0, 'Rotfall', 'zombie survivor', pill('New', 'red') + ON, [('v266-rotfall.jpg', 'A Rotfall run', 520)],
  'Torn City has fallen. Hold out against the horde.',
  [('What it is', 'Move, and your weapons fire by themselves. Level up, evolve your weapons and hold out until extraction.'),
   ('Stages', 'Six stages from Westgate to the TornTech Lab on Normal, Hard and Nightmare, plus Endless and a Daily Challenge.'),
   ('Rewards', 'Coins from every run. Serum from the 30-day loyalty calendar, the Daily Challenge or a coin swap. No real-money shop.'),
   ('Online', 'Four leaderboards: Daily Challenge, Endless, Most Kills and Nightmare Clears. The Daily Challenge top 10 win serum or coins.')]),
]
ADDONS = [
 ('A', '#7a8a9a', '#3a4a5a', 'Tornies Art', 'Art Pack', 'Illustrated artwork for every Tornie, plus the Faction Defence maps.', 'Torn-Arcade-Tornies-Art.user.js'),
 ('A', '#9a7a8a', '#4a3a4a', 'Character Art', 'Art Pack', 'Portraits for the people of Tornies, and the Egg Dash and Torn Territories artwork.', 'Torn-Arcade-Character-Art.user.js'),
 ('R', '#5ac8e0', '#2a3a8a', 'Ravenport', 'Tornies expansion', 'A new region across the sea for Champions: 78 new Tornies, the Dragon and Fairy types, three new Arenas and a new story. Its Tornies join Tornie Triad too.', 'Torn-Arcade-Ravenport.user.js'),
]

out = []
out.append(hero('EAGLEWING PRESENTS', 'TORN ARCADE', 'A games console, right in Torn\'s sidebar.',
                [pill('Free', 'green') + pill('No API key needed', 'green') + pill('No requests to Torn pages', 'green'), pill('Version ' + VER) + pill('All rights reserved')]))
out.append(tiles([('9', 'games'), ('257', 'Tornies to collect'), ('0', 'Torn page requests by itself'), ('100%', 'free')]))
out.append(h2(1, 'What is Torn Arcade?'))
out.append(p(f'Torn Arcade adds a {b("Torn Deck")} link to Torn\'s sidebar. Click it and a handheld games console opens over the page with nine games, leaderboards and settings. '
             'The big widescreen screen makes every game easy to see, and it has a full-screen mode. Play with your mouse and keyboard, the Deck\'s own buttons, or a plugged-in controller. '
             'Every picture, sound and tune is built into the script or its free Art Packs. No game needs an API key, an account or a server. On phones and Torn PDA it opens full screen.'))
out.append('<div style="text-align: center; margin: 8px 0 0;">' + ''.join(
    f'<img style="border-radius: 8px; border: 1px solid {LINE}; margin: 4px;" src="{RAW}{f}" alt="{t}" width="{w}" />'
    for f, t, w in [('v266-home.jpg', 'The Torn Deck home screen', 600)]) + '</div>\n')
out.append(h2(2, 'Highlights'))
out.append(cards([
    ('Nine games', 'An RPG, a card game, a zombie survivor, a slingshot game, tower defence, an endless runner, a board game, chess and Flappy Torn.'),
    ('Tornies', '179 creatures to catch across Torn City, 257 with Ravenport, with Arenas, a Champion and safe online trades.'),
    ('The Torn Deck', 'New: a handheld console with a big screen, full screen, working controls and controller support.'),
    ('Online if you want it', 'Games against other players, global leaderboards and cloud saves. Off until you turn it on.'),
    ('Made for Torn', 'Illustrated artwork made for Torn Arcade, original music and sounds, all inside the script.'),
    ('Plays by the rules', 'It never loads, clicks or reads Torn pages. The only Torn requests are optional official API calls.')]))
out.append(h2(3, 'Installing'))
out.append(steps([f'Install {link("https://www.tampermonkey.net/", "Tampermonkey")} in your browser.',
                  f'Open the {link(INSTALL, "Torn Arcade install link")} and click {b("Install")}.',
                  f'Open Torn and click {b("Torn Deck")} in the sidebar. On pages without the sidebar, a small Torn Deck button appears instead.',
                  f'Optional: tap {b("Tornies Art")}, {b("Character Art")} and {b("Ravenport")} under your games to add the artwork and the expansion.',
                  'Updates install themselves, and your progress is saved on your device.']))
out.append(h2(4, 'The games'))
out.append(p(f'Tap a game to open it. {pill("Online", "blue")}means it also has optional online play.', dim=True))
for _a, _b, _c, name, tag, pills, pic, text, pts in GAMES:
    body = f'<div style="color: {DIM}; font-size: 12px; font-style: italic; padding: 8px 0 0;">{text}</div>' + ''.join(img(x[0], x[1], x[2] if x[2] < 300 else None) for x in pic) + rows(pts)
    out.append(drop(appicon(name, 26), name, tag, body, pills))
out.append(h2(5, 'Free add-ons'))
out.append(p('Separate scripts you can add from the Torn Deck home screen, or here. They make no requests: they only hand their pictures to Torn Arcade on the page.'))
for L, c1, c2, name, tag, text, f in ADDONS:
    out.append(drop(lettericon(L), name, tag, rows([('What it adds', text), ('Install', link(f'{REPO}/raw/main/{f}', 'Install ' + name)), ('Requests', 'None')])))
out.append(h2(6, 'Online play and API keys'))
out.append(cards([
    ('Online play (optional)', 'Off until you turn it on in Settings. Adds games against other players, global leaderboards, safe Tornie trades, Tornie Triad\'s card collection and cloud saves. It talks only to the Torn Arcade server on Railway, with plain HTTPS and no websockets.'),
    ('Signing in', 'Verify your Torn ID with a Public key (or your saved key). The server asks api.torn.com who owns it, then forgets the key: it is never stored or logged. Or play as a guest.'),
    ('Event notifications', 'Optional. Add a Custom key and Torn Arcade shows your new Torn events while it is open: one call to api.torn.com every 5 seconds, only while it is open.'),
    ('Timed reminders', 'Optional, with the second Custom key: flights, hospital and jail, cooldowns, full bars, chains, unused refills, organised crimes and the new day. One call a minute.')], w='45%'))
out.append(img('v266-notify.jpg', 'An event notification on the Torn Deck', 600))
out.append(p('A new Torn event, shown in the corner while Torn Arcade is open. Tap it to open your Events page.', dim=True))
out.append(h2(7, 'Playing by Torn\'s rules'))
out.append(rows([('Torn pages', 'Never loaded, clicked or read. The only change is the Torn Deck link (and, optionally, lifting Torn\'s own chat above it).'),
                 ('Requests to Torn', 'None, apart from optional official API calls with a key you add.'),
                 ('Other websites', 'Only the Torn Arcade server, and only with Online play on. No websockets.'),
                 ('Keyboard and controllers', 'Games only react while Torn Arcade is open, never while you are typing. The Deck\'s buttons and controllers only press keys in the open game, one at a time.'),
                 ('Fair play', 'Online games, Tornie Triad collections and leaderboards are run by the server, so results can\'t be faked.')]))
out.append(h2(8, 'Terms of Service'))
out.append(tos([('Data Storage', 'Only locally: settings, best scores and game saves in Tampermonkey on your device, and your API key if you add one. Events are only shown, never saved.'),
                ('Data Sharing', 'Nobody'), ('Purpose of Use', 'Public amusement (games), event notifications and timed reminders'),
                ('Key Storage &amp; Sharing', 'Stored locally / Used only for automation (event and reminder checks while Torn Arcade is open). Never shared.'),
                ('Key Access Level', 'Custom, optional. Key 1: user &gt; basic, events. Key 2: adds travel, cooldowns, bars, refills, organizedcrime.')], 'The games and notifications'))
out.append(tos([('Data Storage', 'Persistent - until account deletion, on the Torn Arcade server: your Torn ID, name, best scores, online rating, online game records, Tornie trades, your Tornie Triad card collection, play tokens, XP, cards sent or received and card codes redeemed, and cloud saves if you turn them on. Persistent - forever for trade anti-cheat records.'),
                ('Data Sharing', 'General public: your name, Torn ID, rating and best scores on the leaderboards. Opponents and trade partners see your name, Torn ID, moves, the Tornie you offer and the cards you play. The service owner sees trade records for anti-cheat.'),
                ('Purpose of Use', 'Public community tools (leaderboards, online games, Tornie trades and the Tornie Triad collection)'),
                ('Key Storage &amp; Sharing', 'Not stored / Not shared (sent once to confirm your Torn ID with api.torn.com, then forgotten)'),
                ('Key Access Level', 'Public (user &gt; basic)')], 'Online play (optional, off by default)'))
out.append(tos([('Data Storage', 'No'), ('Data Sharing', 'Nobody'), ('Purpose of Use', 'Public amusement (artwork and the Ravenport expansion)'),
                ('Key Storage &amp; Sharing', 'Not stored / Not shared (no key used)'), ('Key Access Level', 'None')], 'Art Packs and Ravenport'))
out.append(p(f'The server is hosted on Railway ({link("https://railway.com/legal/privacy", "privacy policy")}). See also the Torn API terms on {link("https://www.torn.com/api.html", "Torn\'s API page")}.', dim=True))
out.append(h2(9, 'Credits and licence'))
out.append(p(f'Torn Arcade, its games, artwork, music and server are by {b("Eaglewing [571041]")}. All rights reserved, for use on Torn only: install it from the official links and read the code to check it is safe, but please don\'t copy, change or share it elsewhere without permission. Bugs or ideas? Message Eaglewing [571041].'))
out.append(outro('READY TO PLAY?', f'Needs Tampermonkey. Code, changelog and full Terms of Service on {link(REPO, "GitHub")}.', 'Install Torn Arcade'))
html = frame(''.join(out))

path = os.path.join(os.path.dirname(__file__), '..', 'docs', 'forum-post.html')
open(path, 'w', encoding='utf-8').write(html)
print(len(html), 'characters')

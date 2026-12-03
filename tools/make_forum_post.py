"""Torn Arcade forum post, in TUCC's style (dark and red, numbered sections, a dropdown for each game).
Built to the Torn HTML Handbook (tested 14/11/26): inline styles only, allowed CSS only, no classes or ids, no emoji,
plain ASCII. Writes docs/forum-post.html. Check it with: python3 tools/check_forum_post.py docs/forum-post.html"""
import os
VER = '2.61'
RAW = 'https://raw.githubusercontent.com/Eaglewing91/Torn-Arcade.user.js/main/screenshots/forum/'
INSTALL = 'https://github.com/Eaglewing91/Torn-Arcade.user.js/raw/main/Torn-Arcade.user.js'
REPO = 'https://github.com/Eaglewing91/Torn-Arcade.user.js'
BG, CARD, LINE, TXT, DIM, ACC, ACC2, GOLD = '#101014', '#18181e', '#2e1a1e', '#e8e8ec', '#a0a0aa', '#e0303e', '#7a1420', '#f0c060'
FONT = 'font-family: Arial, Helvetica, sans-serif;'

def pill(t, bg=ACC, fg='#ffffff'):
    return f'<span style="display: inline-block; background: {bg}; color: {fg}; border-radius: 10px; padding: 2px 9px; font-size: 11px; font-weight: bold; margin: 2px;">{t}</span>'
def b(t): return f'<span style="font-weight: bold; color: #ffffff;">{t}</span>'
def h2(n, t):
    return (f'<div style="margin-top: 26px; padding: 8px 12px; border-left: 4px solid {ACC}; background: linear-gradient(90deg, {LINE} 0%, {BG} 100%); border-radius: 4px;">'
            f'<span style="color: {ACC}; font-weight: bold; font-size: 18px;">{n:02d}</span> '
            f'<span style="color: #ffffff; font-weight: bold; font-size: 18px; letter-spacing: 1px;">{t.upper()}</span></div>\n')
def p(t): return f'<p style="color: {TXT}; line-height: 1.5;">{t}</p>\n'
def ul(items): return '<ul>' + ''.join(f'<li style="color: {TXT}; line-height: 1.5; margin-bottom: 3px;">{i}</li>' for i in items) + '</ul>\n'
def img(name, alt, w):
    return f'<div style="text-align: center; margin: 8px 0;"><img src="{RAW}{name}" alt="{alt}" width="{w}" style="border-radius: 10px; border: 1px solid {LINE}; max-width: 100%;" /></div>'
def icon(letter, c1, c2, size=34):
    return (f'<span style="display: inline-block; width: {size}px; height: {size}px; line-height: {size}px; text-align: center; border-radius: 9px; '
            f'background: linear-gradient(160deg, {c1} 0%, {c2} 100%); color: #ffffff; font-weight: bold; font-size: {size // 2}px; vertical-align: middle;">{letter}</span>')
ICON_ID = {'Tornies': 'pocket', 'Tornie Triad': 'triad', 'Angry Bogies': 'bogies', 'Faction Defence': 'defence', 'Flappy Torn': 'flappy',
           "Anton's Egg Dash": 'eggdash', 'Torn Territories': 'territories', 'Chess': 'chess'}
def appicon(name, size):   # the phone's own app icon, hosted in the repo
    return f'<img src="{RAW}icons/{ICON_ID[name]}.png" alt="{name}" width="{size}" height="{size}" style="vertical-align: middle; border-radius: 9px;" />'
def card(title, text, w='44%'):
    return (f'<div style="display: inline-block; vertical-align: top; width: {w}; min-width: 220px; margin: 5px; padding: 10px 12px; background: {CARD}; '
            f'border: 1px solid {LINE}; border-top: 3px solid {ACC}; border-radius: 8px;"><div style="color: #ffffff; font-weight: bold; font-size: 14px; margin-bottom: 4px;">{title}</div>'
            f'<div style="color: {DIM}; font-size: 12px; line-height: 1.45;">{text}</div></div>')
def drop(ic, name, tag, body, pills=''):
    return (f'<div style="margin: 6px 0;"><details><summary><span style="display: inline-block; width: 92%; padding: 6px 8px; background: {CARD}; border: 1px solid {LINE}; border-radius: 8px; vertical-align: middle;">'
            f'{ic} <span style="color: #ffffff; font-weight: bold; font-size: 15px; margin-left: 6px;">{name}</span> '
            f'<span style="color: {DIM}; font-size: 12px; margin-left: 4px;">{tag}</span> {pills}</span></summary>'
            f'<div style="padding: 8px 12px 4px 14px; margin: 4px 0 0 10px; border-left: 2px solid {ACC2};">{body}</div></details></div>\n')
def tos(rows, title):
    r = ''.join(f'<tr><td style="padding: 6px 8px; border-top: 1px solid {LINE}; color: #ffffff; font-weight: bold; width: 30%; vertical-align: top;">{k}</td>'
                f'<td style="padding: 6px 8px; border-top: 1px solid {LINE}; color: {TXT}; vertical-align: top;">{v}</td></tr>' for k, v in rows)
    return (f'<table style="width: 100%; border-collapse: collapse; background: {CARD}; border: 1px solid {LINE}; margin: 8px 0; font-size: 12px;">'
            f'<tr><td colspan="2" style="padding: 7px 8px; background: {ACC2}; color: #ffffff; font-weight: bold;">{title}</td></tr>{r}</table>\n')

GAMES = [  # letter, colours, name, tag, pills, picture, text, points
 ('T', '#6ac46a', '#1f6a3a', 'Tornies', 'creature-collecting RPG', pill('Online trades', '#2a5a8a'), [('tornies-route.png', 'Exploring a route in Tornies', 520), ('tornies-battle.png', 'A wild Tornie battle', 520)],
  'A creature-collecting RPG set in Torn City. Start in Maple Hollow with one of three partner Tornies, then catch, train and battle your way across the city.',
  [b('179 Tornies') + ' (257 with the free Ravenport expansion), 17 types and 181 moves.', b('8 Arena medals') + ', then the Torn Council and the Champion.',
   'Day and night, weather, fishing, eggs, golden Tornies, merits and a Battle Tower.', b('Safe online trades') + ' at any Clinic Tornie Locker: the swap only happens when both of you confirm.',
   'A full ' + f'<a href="{REPO}/blob/main/guide/Tornies-Field-Guide.pdf" style="color: {GOLD};">Tornies Field Guide</a> (PDF).']),
 ('C', '#e0a040', '#8a3a14', 'Tornie Triad', 'card game', pill('New', ACC) + pill('Online', '#2a5a8a'), [('v261-triad.png', 'A Real Game of Tornie Triad', 260)],
  'Triple Triad with your Tornies. Every Tornie is a card with four numbers and a tier, from Tier 1 to Ultra Rare and Mythical. Place your five cards on a 3x3 board and flip your opponent\'s by beating the number on the touching side.',
  ['Rules you can switch: Open, Same, Same Wall, Plus, Combo, Sudden Death and Random.', 'Opponents get tougher as your rank goes up, from Rookie to Legend.',
   b('Offline:') + ' Practice Games with every Tornie as a card.', b('With Online play:') + ' your own collection (10 starter cards and a bonus card), Real Games where the winner takes a card, a 30-day loyalty calendar, the Card Log with trade-ups, Send Card and games against other players.',
   b('Play tokens:') + ' a Real Game against the computer costs 1 (10 free every Torn day). Games against players are free.', '12 Tornie Triad leaderboards, all kept by the server.']),
 ('B', '#8ad04a', '#2a6a1a', 'Angry Bogies', 'slingshot game', '', [('angry-bogies.png', 'Angry Bogies: the first level', 520)],
  'Bogie versus the Racket. Fling Bogies into the gang\'s hideouts, smash the structures and knock out every thug.',
  [b('15 levels') + ' with three stars each, from the backstreets to Racket HQ.', 'Four Bogies: the Slime, the Fuzz that splits in three, the Brawler and the explosive Bot.']),
 ('D', '#e09a4a', '#6a3a1a', 'Faction Defence', 'tower defence', '', [('fd-play.png', 'Faction Defence: wave 22 on the Casino Strip', 520)],
  'Racket raiders walk the roads towards your Faction HQ. Build and upgrade defenders beside the road and hold out.',
  [b('30 waves on 6 maps') + ', from Westgate to Racket HQ.', 'Five defenders: Gunner, Cannon, Molotov, Taser and Sniper.', 'Bosses every ten waves: the Enforcer, the Riot Captain and the Juggernaut.']),
 ('F', '#5ab0e0', '#1a4a8a', 'Flappy Torn', 'arcade', '', [('flappy-torn.png', 'Flappy Torn in flight', 520)],
  'Tap to fly through the gaps in the pipes over the Torn City skyline. Every pipe is a point, and everyone plays the same difficulty, so every score counts on one leaderboard.', []),
 ('E', '#e070b0', '#6a2a5a', 'Anton\'s Egg Dash', 'endless runner', '', [('anton-egg-dash.png', 'Anton on the run in Egg Dash', 520)],
  'Anton, in his pink bunny onesie, runs across the rooftops with a sack of Easter eggs while the police chase him.',
  ['Jump the gaps, slide under washing lines and hide from police drones.', 'Gold eggs, rotten eggs and combos up to x5, plus Carrot Bursts and the Bunny suit.']),
 ('R', '#c0a050', '#4a3a1a', 'Torn Territories', 'board game', pill('Online', '#2a5a8a'), [('tt-online-game.png', 'An online game of Torn Territories', 520)],
  'A district-building board game. Roll the dice, collect Brick, Wood, Wheat, Ore and Cotton, build roads, safehouses and HQs, and be first to 14 Respect.',
  ['Play the computer (Easy, Normal or Hard), pass-and-play, or ' + b('online') + ' against up to 3 players.', b('Flight Paths') + ' expansion: islands named after Torn\'s travel destinations, flight routes and the Air Marshal.', 'Online games are run on the server, so nobody can cheat and you only see your own cards.']),
 ('K', '#d8d8d8', '#5a5a5a', 'Chess', 'classic', pill('Online', '#2a5a8a'), [('v261-chess.png', 'Chess against the computer', 230)],
  'Classic chess with Staunton-style pieces, tap-or-drag moves and smooth animations.',
  ['Play the computer on Easy, Normal or Hard.', b('Online:') + ' invite by Torn ID or Quick match, with a 45-second move clock and a Chess rating.', 'Full rules: castling, en passant, promotion and every draw rule.']),
]
ADDONS = [
 ('A', '#7a8a9a', '#3a4a5a', 'Tornies Art', 'Art Pack', 'Illustrated artwork for every Tornie, plus the Faction Defence maps.', 'Torn-Arcade-Tornies-Art.user.js'),
 ('A', '#9a7a8a', '#4a3a4a', 'Character Art', 'Art Pack', 'Portraits for the people of Tornies, and the Egg Dash and Torn Territories artwork.', 'Torn-Arcade-Character-Art.user.js'),
 ('R', '#5ac8e0', '#2a3a8a', 'Ravenport', 'Tornies expansion', 'A new region across the sea for Champions: 78 new Tornies, the Dragon and Fairy types, three new Arenas and a new story. Its Tornies join Tornie Triad too.', 'Torn-Arcade-Ravenport.user.js'),
]

out = [f'<div style="background: {BG}; border: 1px solid {LINE}; border-radius: 12px; padding: 14px; {FONT} color: {TXT};">\n']
# banner
out.append(f'<div style="background: linear-gradient(135deg, #1a0a0e 0%, {ACC2} 60%, {ACC} 100%); border-radius: 10px; padding: 24px 16px; text-align: center; border: 1px solid {ACC};">'
           f'<div style="font-size: 12px; letter-spacing: 5px; color: {GOLD}; font-weight: bold;">EAGLEWING PRESENTS</div>'
           f'<div style="font-size: 36px; font-weight: bold; color: #ffffff; letter-spacing: 4px; margin-top: 4px;">TORN ARCADE</div>'
           f'<div style="font-size: 15px; color: #f4d8dc; margin-top: 4px;">A phone full of games, right in Torn\'s sidebar.</div>'
           f'<div style="margin-top: 12px;">{pill("Version " + VER, "#ffffff", ACC2)}{pill("Free", GOLD, "#2a1a00")}{pill("All rights reserved", "#2a2a32")}{pill("Torn rules safe", "#1f5a3a")}</div></div>\n')
tiles = [('8', 'GAMES'), ('257', 'TORNIES'), ('0', 'REQUESTS TO TORN PAGES'), ('100%', 'FREE')]
out.append('<div style="text-align: center; margin-top: 10px;">' + ''.join(
    f'<div style="display: inline-block; vertical-align: top; width: 21%; min-width: 120px; margin: 4px; padding: 8px; background: {CARD}; border: 1px solid {LINE}; border-radius: 8px;">'
    f'<div style="font-size: 24px; font-weight: bold; color: {ACC};">{n}</div><div style="font-size: 10px; letter-spacing: 1px; color: {DIM};">{t}</div></div>' for n, t in tiles) + '</div>\n')
# 1 what
out.append(h2(1, 'What is Torn Arcade'))
out.append(p(f'Torn Arcade adds a {b("Mobile Phone")} link to Torn\'s sidebar. Click it and a phone opens over the page with eight games, leaderboards and settings. '
             f'Everything plays inside the phone: every picture, sound and tune is built into the script or its free Art Packs. No game needs an API key, an account or a server.'))
out.append('<div style="text-align: center;">' + ''.join(
    f'<div style="display: inline-block; width: 64px; margin: 4px; text-align: center; vertical-align: top;">{appicon(g[3], 44)}<div style="font-size: 10px; color: {DIM}; margin-top: 3px;">{g[3]}</div></div>' for g in GAMES) + '</div>\n')
out.append('<div style="text-align: center; margin: 8px 0;">' + ''.join(
    f'<img src="{RAW}{f}" alt="{t}" width="200" style="border-radius: 10px; border: 1px solid {LINE}; margin: 4px; vertical-align: top;" />'
    for f, t in [('v261-home.png', 'The home screen'), ('v261-notify.png', 'An event notification'), ('v261-triad.png', 'Tornie Triad')]) + '</div>\n')
# 2 highlights
out.append(h2(2, 'Highlights'))
out.append('<div style="text-align: center;">' + ''.join(card(t, x) for t, x in [
    ('Eight games', 'An RPG, a card game, a slingshot game, tower defence, an endless runner, a board game, chess and Flappy Torn.'),
    ('Tornies', '179 creatures to catch across Torn City, 257 with Ravenport, with arenas, a Champion and safe online trades.'),
    ('Tornie Triad', 'New: Triple Triad with your Tornies. Collect cards, win them from rivals and send them to friends.'),
    ('Play online if you want', 'Games against other players, global leaderboards and cloud saves. Off until you turn it on.'),
    ('Made for Torn', 'Illustrated artwork made for Torn Arcade, original music and sounds, all in the script.'),
    ('Plays by the rules', 'It never loads, clicks or reads Torn pages. The only Torn requests are optional official API calls.')]) + '</div>\n')
# 3 install
out.append(h2(3, 'Installing'))
steps = [f'Install the <a href="https://www.tampermonkey.net/" style="color: {GOLD};">Tampermonkey</a> browser extension.',
         f'Open the <a href="{INSTALL}" style="color: {GOLD};">Torn Arcade install link</a> and click {b("Install")}.',
         f'Open Torn and click {b("Mobile Phone")} in the sidebar. On pages without the sidebar, a small Phone button appears instead.',
         f'Optional: tap the {b("Tornies Art")}, {b("Character Art")} and {b("Ravenport")} apps on the bottom row of the phone to add the artwork and the expansion.',
         'Updates install themselves. Your progress is saved on your device.']
out.append('<div>' + ''.join(f'<div style="margin: 5px 0; padding: 7px 10px; background: {CARD}; border-radius: 8px; border: 1px solid {LINE};"><span style="display: inline-block; width: 22px; height: 22px; line-height: 22px; text-align: center; border-radius: 11px; background: {ACC}; color: #ffffff; font-weight: bold; font-size: 12px; margin-right: 8px;">{i}</span><span style="color: {TXT};">{s}</span></div>' for i, s in enumerate(steps, 1)) + '</div>\n')
# 4 games
out.append(h2(4, 'The games'))
out.append(p(f'Tap a game to open it. {pill("Online", "#2a5a8a")} means it also has optional online play.'))
for L, c1, c2, name, tag, pills, pic, text, pts in GAMES:
    body = p(text) + (ul(pts) if pts else '') + ''.join(img(x[0], x[1], x[2]) for x in pic)
    out.append(drop(appicon(name, 34), name, tag, body, pills))
# 5 add-ons
out.append(h2(5, 'Free add-ons'))
out.append(p('Separate scripts you can add from the phone\'s bottom row, or here. They make no requests: they only hand their pictures to Torn Arcade on the page.'))
for L, c1, c2, name, tag, text, f in ADDONS:
    out.append(drop(icon(L, c1, c2), name, tag, p(text) + p(f'<a href="{REPO}/raw/main/{f}" style="color: {GOLD}; font-weight: bold;">Install {name}</a>')))
# 6 online
out.append(h2(6, 'Online play and API keys'))
out.append('<div style="text-align: center;">' + ''.join(card(t, x) for t, x in [
    ('Online play (optional)', 'Off until you turn it on in Settings. Adds games against other players, global leaderboards, safe Tornie trades, Tornie Triad\'s card collection and cloud saves. It talks only to the Torn Arcade server, run by Eaglewing [571041] on Railway, with plain HTTPS and no websockets.'),
    ('Signing in', 'Verify your Torn ID with a Public key (or your saved key). The server asks api.torn.com who owns it, then forgets the key: it is never stored or logged. Or play as a guest with no key.'),
    ('Event notifications (optional)', 'Add a Custom key and the phone shows your new Torn events while it is open: one call to api.torn.com every 5 seconds, only while the phone is open.'),
    ('Timed reminders (optional)', 'With the second Custom key: flights landing, hospital and jail, cooldowns, full energy and nerve, chains, unused refills, organised crimes and the new day. One call a minute while the phone is open.')]) + '</div>\n')
out.append(p('A new Torn event, shown on the phone while it is open. Tap it to open your Events page.'))
out.append(img('v261-notify.png', 'An event notification on the phone', 230))
# 7 rules
out.append(h2(7, 'Playing by Torn\'s rules'))
out.append(ul(['Apart from the Mobile Phone link, it never reads, clicks or changes anything on Torn\'s page. (Optional: it lifts Torn\'s own chat above the phone so you can keep chatting. Nothing is clicked or sent.)',
               'It never loads Torn pages and makes no non-API requests to Torn.',
               'The only websites it talks to are the official Torn API (only with a key you add) and, only with Online play on, the Torn Arcade server.',
               'No websockets. Games only react to keys while the phone is open, and never while you are typing.',
               'Online games, Tornie Triad collections and leaderboards are run by the server, so results can\'t be faked.']))
# 8 tos
out.append(h2(8, 'Terms of Service'))
out.append(tos([('Data Storage', 'Only locally: settings, best scores and game saves in Tampermonkey on your device, and your API key if you add one. Events are only shown, never saved. Optional saved Tornies maps (pictures only) in this browser\'s storage.'),
                ('Data Sharing', 'Nobody'), ('Purpose of Use', 'Public amusement (games), event notifications and timed reminders on the phone'),
                ('Key Storage &amp; Sharing', 'Stored locally / Used only for automation (event and reminder checks while the phone is open). Never shared.'),
                ('Key Access Level', 'Custom, optional (no game needs it). Key 1: user &gt; basic, events. Key 2: user &gt; basic, events, travel, cooldowns, bars, refills, organizedcrime.')], 'The games and notifications'))
out.append(tos([('Data Storage', 'Persistent - until account deletion, on the Torn Arcade server: your Torn ID, name, best scores, online rating, online game records, Tornie trades, your Tornie Triad card collection, play tokens, XP, cards sent or received and card codes redeemed, and cloud saves if you turn them on. Persistent - forever for trade anti-cheat records (Tornie IDs and owners\' Torn IDs, refused trade attempts and trade bans).'),
                ('Data Sharing', 'General public: your name, Torn ID, rating and best scores on the leaderboards. Players in your online games and trades see your name, Torn ID, your moves and the Tornie you offer; Tornie Triad opponents see your rank and the cards you play; players you send a card to see your name. The service owner sees trade records for anti-cheat.'),
                ('Purpose of Use', 'Public community tools (leaderboards, online Torn Territories, Chess and Tornie Triad games, Tornie trades with anti-cheat, and the Tornie Triad card collection)'),
                ('Key Storage &amp; Sharing', 'Not stored / Not shared (sent once to confirm your Torn ID with api.torn.com, then forgotten)'),
                ('Key Access Level', 'Public (user &gt; basic)')], 'Online play (optional, off by default)'))
out.append(tos([('Data Storage', 'No'), ('Data Sharing', 'Nobody'), ('Purpose of Use', 'Public amusement (artwork and the Ravenport expansion)'),
                ('Key Storage &amp; Sharing', 'Not stored / Not shared (no key used)'), ('Key Access Level', 'None')], 'Art Packs and Ravenport'))
out.append(p(f'The server is hosted on Railway (<a href="https://railway.com/legal/privacy" style="color: {GOLD};">Railway privacy policy</a>). See also the Torn API terms on <a href="https://www.torn.com/api.html" style="color: {GOLD};">Torn\'s API page</a>.'))
# 9 credits
out.append(h2(9, 'Credits and licence'))
out.append(p(f'Torn Arcade, its games, artwork, music and server are by {b("Eaglewing [571041]")}. All rights reserved: for use on Torn only. You may install it from the official links and read the code to check it is safe; please don\'t copy, change or share it elsewhere without permission. Bugs or ideas? Message Eaglewing [571041].'))
# closing
out.append(f'<div style="margin-top: 22px; background: linear-gradient(135deg, {ACC2} 0%, #1a0a0e 100%); border-radius: 10px; padding: 18px; text-align: center; border: 1px solid {ACC};">'
           f'<div style="color: #ffffff; font-size: 18px; font-weight: bold; letter-spacing: 2px;">READY TO PLAY?</div>'
           f'<div style="margin-top: 10px;"><a href="{INSTALL}" style="display: inline-block; background: #ffffff; color: {ACC2}; font-weight: bold; font-size: 16px; padding: 10px 26px; border-radius: 22px; text-decoration: none;">Install Torn Arcade</a></div>'
           f'<div style="margin-top: 8px; font-size: 11px; color: #f4d8dc;">Needs Tampermonkey. <a href="{REPO}" style="color: {GOLD};">Code, changelog and full Terms of Service on GitHub</a></div></div>\n')
out.append('</div>\n')
html = ''.join(out)
path = os.path.join(os.path.dirname(__file__), '..', 'docs', 'forum-post.html')
open(path, 'w', encoding='utf-8').write(html)
print(len(html), 'characters')

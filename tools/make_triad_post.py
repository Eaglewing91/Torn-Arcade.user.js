"""Tornie Triad announcement post, in the same theme as the main forum post (tools/make_forum_post.py, TUCC's style).
Writes docs/forum-post-triad.html. Check: python3 tools/check_forum_post.py docs/forum-post-triad.html"""
import os, sys, io, contextlib
sys.path.insert(0, os.path.dirname(__file__))
with contextlib.redirect_stdout(io.StringIO()):
    import make_forum_post as M   # the shared theme (importing it also rebuilds the main post, unchanged)

o = []
icon = f'<div style="padding: 8px 0 4px; text-align: center;"><img style="border-radius: 14px;" src="{M.RAW}icons/triad.png" alt="Tornie Triad" width="64" height="64" /></div>'
o.append(M.hero('NEW IN TORN ARCADE', 'TORNIE TRIAD', 'Triple Triad, played with your Tornies.',
                [M.pill('Free', 'green') + M.pill('257 cards', 'green') + M.pill('Online optional', 'green'), M.pill('Torn Arcade ' + M.VER)], icon))
o.append(M.tiles([('257', 'cards'), ('7', 'rules to mix'), ('12', 'leaderboards'), ('10', 'free tokens a day')]))
o.append(M.p(f'Tornie Triad is a new app on the Torn Arcade phone. {M.b("Every Tornie is a card")} with four numbers and a tier. Place your five cards on a 3x3 board, one at a time, and flip your opponent\'s cards by beating the number on the side that touches. Own the most cards when the board is full and you win.'))
o.append('<div style="text-align: center; margin: 8px 0 0;">' + ''.join(
    f'<img style="border-radius: 8px; border: 1px solid {M.LINE}; margin: 4px;" src="{M.RAW}{f}" alt="{t}" width="200" />'
    for f, t in [('v261-triad.png', 'A game against the computer'), ('v261-triad-end.png', 'Winning and losing cards'), ('v261-triad-log.png', 'The Card Log')]) + '</div>\n')
o.append(M.h2(1, 'How it plays'))
o.append(M.rows([('Cards', 'Four numbers on each card: top, right, bottom and left (A is 10). Beat the touching number to flip a card to your colour.'),
                 ('Rules', 'Open, Same, Same Wall, Plus, Combo, Sudden Death and Random. Switch each one on or off.'),
                 ('Tiers', 'Tier 1 to Tier 5, then Ultra Rare and the five Mythicals.'),
                 ('Opponents', 'They get tougher as your rank goes up, from Rookie to Legend.'),
                 ('Artwork', 'The Tornies Art pictures, or the drawn Tornies without the Art Pack. Ravenport\'s Tornies join the deck with the Ravenport add-on.')]))
o.append(M.h2(2, 'Real Games and Practice Games'))
o.append(M.cards([
    ('Real Game', 'The winner picks one of the loser\'s five cards, face down. A draw moves nothing, and a player with only five cards keeps them.'),
    ('Practice Game', 'Free, with nothing to lose. A win gives a little XP.'),
    ('Play tokens', 'A Real Game against the computer costs 1. You get 10 free every Torn day; games against other players are free.'),
    ('Other players', 'Invite by Torn ID or Quick match. One Real Game a day with the same player, and 45 seconds a turn.')], w='45%'))
o.append(M.h2(3, 'Your collection'))
o.append(M.steps([f'{M.b("Start with 11 cards:")} ten starters and one bonus card, which could be anything.',
                  f'{M.b("Loyalty calendar:")} 30 days of play tokens, with a card on every fifth day.',
                  f'{M.b("Card Log:")} see what you have and what\'s missing, and trade up five spare cards of a tier for one of the next. Complete a tier for bonus tokens.',
                  f'{M.b("Send Card:")} give up to three cards a day to another player. You always keep at least five.',
                  f'{M.b("12 leaderboards:")} Most Wins, Top Duelists, This Week, Win Streak, Card Log, Most Cards, Mythicals, Ultra Rares, Top Rank, Perfect Games, Combo Kings and Most Loyal.']))
o.append(M.h2(4, 'Offline or online'))
o.append(M.rows([('Offline', 'Works straight away: Practice Games against the computer with every Tornie as a card, kept on your device.'),
                 ('Online', 'Turn on Online play in Settings and verify your Torn ID. The Torn Arcade server keeps your collection and runs every game, so cards, tokens and results can\'t be faked.'),
                 ('Torn rules', 'No requests to Torn\'s pages. The only other site is the Torn Arcade server, and only with Online play on.'),
                 ('Terms of Service', 'Online play now covers your card collection. Opponents see your name, Torn ID, rank and the cards you play.')]))
o.append(M.outro('ALREADY HAVE TORN ARCADE?', 'It updates by itself. Open the phone and tap Tornie Triad.', 'Install Torn Arcade'))
html = M.frame(''.join(o))
open(os.path.join(os.path.dirname(__file__), '..', 'docs', 'forum-post-triad.html'), 'w', encoding='utf-8').write(html)
print(len(html), 'characters')

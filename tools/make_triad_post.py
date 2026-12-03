"""Tornie Triad announcement post, in the same style as the main forum post (tools/make_forum_post.py).
Writes docs/forum-post-triad.html. Check: python3 tools/check_forum_post.py docs/forum-post-triad.html"""
import os, sys, io, contextlib
sys.path.insert(0, os.path.dirname(__file__))
with contextlib.redirect_stdout(io.StringIO()):
    import make_forum_post as M   # the shared style (it also rebuilds the main post, unchanged)
b, p, ul, h2, pill, card, tos = M.b, M.p, M.ul, M.h2, M.pill, M.card, M.tos
BG, CARD, LINE, TXT, DIM, ACC, ACC2, GOLD, RAW, INSTALL, REPO, FONT = M.BG, M.CARD, M.LINE, M.TXT, M.DIM, M.ACC, M.ACC2, M.GOLD, M.RAW, M.INSTALL, M.REPO, M.FONT
o = [f'<div style="background: {BG}; border: 1px solid {LINE}; border-radius: 12px; padding: 14px; {FONT} color: {TXT};">\n']
o.append(f'<div style="background: linear-gradient(135deg, #1a0a0e 0%, {ACC2} 60%, {ACC} 100%); border-radius: 10px; padding: 22px 16px; text-align: center; border: 1px solid {ACC};">'
         f'<div style="font-size: 12px; letter-spacing: 5px; color: {GOLD}; font-weight: bold;">NEW IN TORN ARCADE</div>'
         f'<div style="margin-top: 8px;"><img src="{RAW}icons/triad.png" alt="Tornie Triad" width="64" height="64" style="border-radius: 14px;" /></div>'
         f'<div style="font-size: 32px; font-weight: bold; color: #ffffff; letter-spacing: 3px; margin-top: 6px;">TORNIE TRIAD</div>'
         f'<div style="font-size: 15px; color: #f4d8dc; margin-top: 4px;">Triple Triad, played with your Tornies.</div>'
         f'<div style="margin-top: 12px;">{pill("Version " + M.VER, "#ffffff", ACC2)}{pill("Free", GOLD, "#2a1a00")}{pill("257 cards", "#2a2a32")}{pill("Online optional", "#2a5a8a")}</div></div>\n')
o.append(p(f'Tornie Triad is a new app on the Torn Arcade phone. {b("Every Tornie is a card")} with four numbers and a tier. Place your five cards on a 3x3 board, one at a time, and flip your opponent\'s cards by beating the number on the side that touches. Own the most cards when the board is full and you win.'))
o.append('<div style="text-align: center; margin: 8px 0;">' + ''.join(
    f'<img src="{RAW}{f}" alt="{t}" width="200" style="border-radius: 10px; border: 1px solid {LINE}; margin: 4px; vertical-align: top;" />'
    for f, t in [('v261-triad.png', 'A game against the computer'), ('v261-triad-end.png', 'Winning and losing cards'), ('v261-triad-log.png', 'The Card Log')]) + '</div>\n')
o.append(h2(1, 'How it plays'))
o.append(ul([b('Four numbers') + ' on each card: top, right, bottom and left (A is 10). Beat the touching number to flip a card to your colour.',
             b('Rules you choose:') + ' Open, Same, Same Wall, Plus, Combo, Sudden Death and Random.',
             b('Tiers:') + ' Tier 1 to Tier 5, then Ultra Rare and the five Mythicals.',
             b('Opponents') + ' get tougher as your rank goes up, from Rookie to Legend.',
             'Cards use the Tornies Art pictures, or the drawn Tornies without the Art Pack. Ravenport\'s Tornies join the deck with the Ravenport add-on.']))
o.append(h2(2, 'Real Games and Practice Games'))
o.append('<div style="text-align: center;">' + ''.join(card(t, x) for t, x in [
    ('Real Game', 'The winner picks one of the loser\'s five cards, face down. A draw moves nothing, and a player with only five cards keeps them. Against the computer it costs 1 play token; against other players it\'s free.'),
    ('Practice Game', 'Free, with nothing to lose. A win gives a little XP.'),
    ('Play tokens', '10 free every Torn day, plus bonus tokens from the loyalty calendar and rank-ups (up to 30).'),
    ('Other players', 'Invite by Torn ID or Quick match. One Real Game a day with the same player, and 45 seconds a turn.')]) + '</div>\n')
o.append(h2(3, 'Your collection'))
o.append(ul([b('Start with 11 cards:') + ' ten starters and one bonus card, which could be anything.',
             b('Loyalty calendar:') + ' 30 days of play tokens, with a card on every fifth day.',
             b('Card Log:') + ' see what you have and what\'s missing, and trade up five spare cards of a tier for one of the next tier. Complete a tier for bonus tokens.',
             b('Send Card:') + ' give up to three cards a day to another player (you always keep at least five).',
             b('12 leaderboards:') + ' Most Wins, Top Duelists, This Week, Win Streak, Card Log, Most Cards, Mythicals, Ultra Rares, Top Rank, Perfect Games, Combo Kings and Most Loyal.']))
o.append(h2(4, 'Offline or online'))
o.append(p(f'{b("Offline")}, Tornie Triad works straight away: Practice Games against the computer with every Tornie as a card, kept on your device. '
           f'{b("With Online play")} (Settings, then Online, with your Torn ID verified) the Torn Arcade server keeps your collection and runs every game, so cards, tokens and results can\'t be faked. '
           'It makes no requests to Torn\'s pages. The Online play Terms of Service now cover your card collection, and opponents see your name, Torn ID, rank and the cards you play.'))
o.append(f'<div style="margin-top: 18px; background: linear-gradient(135deg, {ACC2} 0%, #1a0a0e 100%); border-radius: 10px; padding: 16px; text-align: center; border: 1px solid {ACC};">'
         f'<div style="color: #ffffff; font-size: 16px; font-weight: bold; letter-spacing: 2px;">ALREADY HAVE TORN ARCADE?</div>'
         f'<div style="color: #f4d8dc; font-size: 13px; margin-top: 4px;">It updates by itself. Open the phone and tap Tornie Triad.</div>'
         f'<div style="margin-top: 10px;"><a href="{INSTALL}" style="display: inline-block; background: #ffffff; color: {ACC2}; font-weight: bold; font-size: 15px; padding: 9px 24px; border-radius: 22px; text-decoration: none;">Install Torn Arcade</a></div></div>\n')
o.append('</div>\n')
html = ''.join(o)
open(os.path.join(os.path.dirname(__file__), '..', 'docs', 'forum-post-triad.html'), 'w', encoding='utf-8').write(html)
print(len(html), 'characters')

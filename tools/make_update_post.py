"""Torn Arcade 2.66 update notes, in the same theme as the main forum post (tools/make_forum_post.py).
Writes docs/forum-post-2.66.html. Check: python3 tools/check_forum_post.py docs/forum-post-2.66.html"""
import os, sys, io, contextlib
sys.path.insert(0, os.path.dirname(__file__))
with contextlib.redirect_stdout(io.StringIO()):
    import make_forum_post as M   # the shared theme

o = []
o.append(M.hero('UPDATE NOTES', 'TORN ARCADE 2.66', 'Triad menus, nicer loyalty pages and safer saves.',
                [M.pill('Free', 'green') + M.pill('Updates by itself', 'green'), M.pill('Torn Arcade 2.66.4')]))

o.append(M.h2(1, 'Tornie Triad'))
o.append(M.rows([('Main menu', 'Triad now opens on a proper title screen: your rank and XP, tokens, cards collected and daily reward, with big buttons for Play the computer, Play online, Card Log, Daily reward, Leaderboards, How to play and Ranks.'),
                 ('After a match', 'A new Main menu button sits next to Rematch, Random hand and Change hand.'),
                 ('How to play', 'A new page explaining the cards and every rule.'),
                 ('Ranks', 'Every rank now needs 5 times the XP, from Pickpocket at 75 to Legend at 4,250. Your XP is kept and your rank is worked out from it.')]))
o.append(M.img('v266-triad-menu.jpg', 'The new Tornie Triad menu', 560))

o.append(M.h2(2, 'Loyalty pages'))
o.append(M.cards([
    ('Tornie Triad Daily reward', 'A Day 7 of 30 header with a progress bar, the next card day, a big Claim button showing what you get, and ticks on the days you have claimed.'),
    ('Rotfall Loyalty', 'The same look: progress bar, next serum day, Claim at the top, gold coin days and glowing blue serum days.')], w='45%'))

o.append(M.h2(3, 'Safer Tornies saves'))
o.append(M.steps([f'{M.b("Fixed:")} with Torn open in more than one tab (including Torn PDA tabs left open in the background), an older tab could write over your Tornies save. Every save now has its own storage and can\'t be overwritten from another tab.',
                  f'{M.b("Backup copy:")} Tornies keeps a second copy of your save on your device, used if the main save is ever missing.',
                  f'{M.b("Saves more often:")} on every new map, after every battle, and every 30 seconds while you walk around.',
                  f'{M.b("Tip:")} turn on Online play with Cloud saves in Settings for a copy on the server too.']))

o.append(M.h2(4, 'Earlier this week: the Torn Deck'))
o.append(M.p(f'Torn Arcade now opens as the {M.b("Torn Deck")} on PC: a handheld console with a bigger screen, full screen, a Quick Menu and controller support. See the Torn Deck post for everything.'))

o.append(M.outro('ALREADY HAVE TORN ARCADE?', 'It updates by itself. Thanks to everyone sending feedback!', 'Install Torn Arcade'))
html = M.frame(''.join(o))
open(os.path.join(os.path.dirname(__file__), '..', 'docs', 'forum-post-2.66.html'), 'w', encoding='utf-8').write(html)
print(len(html), 'characters')

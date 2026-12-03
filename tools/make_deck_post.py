"""Torn Deck announcement post (Torn Arcade 2.63 to 2.65), in the same theme as the main forum post (tools/make_forum_post.py).
Writes docs/forum-post-deck.html. Check: python3 tools/check_forum_post.py docs/forum-post-deck.html"""
import os, sys, io, contextlib
sys.path.insert(0, os.path.dirname(__file__))
with contextlib.redirect_stdout(io.StringIO()):
    import make_forum_post as M   # the shared theme

def pics(items):
    return '<div style="text-align: center; margin: 8px 0 0;">' + ''.join(
        f'<img style="border-radius: 8px; border: 1px solid {M.LINE}; margin: 4px;" src="{M.RAW}{f}" alt="{t}" width="{w}" />' for f, t, w in items) + '</div>\n'

o = []
o.append(M.hero('TORN ARCADE 2.65', 'TORN DECK', 'Your games, on a bigger screen.',
                [M.pill('Free', 'green') + M.pill('Bigger games', 'green') + M.pill('Controller support', 'green'), M.pill('Torn Arcade 2.65')]))
o.append(M.tiles([('2x', 'bigger game screen'), ('9', 'games'), ('1', 'button for full screen'), ('0', 'requests to Torn')]))
o.append(M.p(f'The phone has been retired on PC. Torn Arcade now opens as the {M.b("Torn Deck")}, a handheld console with a widescreen screen and working controls, so every game is {M.b("bigger and easier to play")}. Prefer the phone? Switch back any time in Settings.'))
o.append(M.img('v265-deck-home.jpg', 'The Torn Deck home screen', 600))

o.append(M.h2(1, 'A bigger screen'))
o.append(M.rows([('Size', 'About 1400 x 880 on a 1080p monitor, against the old phone at 1120 x 560 sideways.'),
                 ('Games', 'Every game grows to fill the screen without stretching. Rotfall and Chess use the full width.'),
                 ('Tornie Triad', 'The classic table: your opponent\'s hand on the left, the board in the middle, yours on the right. Bigger cards everywhere.'),
                 ('Full screen', 'One button hides the console and fills your whole screen.')]))
o.append(pics([('v265-deck-rotfall.jpg', 'Rotfall in widescreen', 290), ('v265-deck-triad.jpg', 'Tornie Triad table', 290)]))

o.append(M.h2(2, 'Play with the buttons'))
o.append(M.steps([f'{M.b("D-pad and sticks:")} move in every game. In Chess, Triad and Territories a green box jumps to what you can press.',
                  f'{M.b("A, B, X, Y:")} A presses, B goes back, X and Y do each game\'s extra moves.',
                  f'{M.b("Controllers:")} plug in an Xbox or PlayStation controller and it works the Deck.',
                  f'{M.b("Keyboard and mouse:")} still work exactly as before.']))
o.append(pics([('v265-deck-chess.jpg', 'Chess played with the D-pad', 290), ('v265-deck-territories.jpg', 'Territories with the green cursor', 290)]))

o.append(M.h2(3, 'New home, menus and settings'))
o.append(M.cards([
    ('Console home', 'Your last game shown big with Play and Leaderboards, all nine games in a row underneath.'),
    ('Quick Menu', 'The Menu button pauses your game: sound, volume, full screen, home and lock.'),
    ('Settings', 'Categories down the left, big options on the right. Redeem code now lives under General.'),
    ('Badges', 'With Online play on, the game tiles show waiting invites, turns and trades.')], w='45%'))
o.append(pics([('v265-deck-quick.jpg', 'The Quick Menu', 290), ('v265-deck-settings.jpg', 'Settings', 290)]))

o.append(M.h2(4, 'Phones and Torn PDA'))
o.append(M.rows([('Held upright', 'The full-screen phone, as before.'),
                 ('Held sideways', 'The Torn Deck fills the screen with touch controls either side.'),
                 ('Torn rules', 'The controls only press keys in games on your own screen. No requests to Torn\'s pages, nothing new is stored or shared.')]))

o.append(M.outro('ALREADY HAVE TORN ARCADE?', 'It updates by itself. Click Torn Deck in the sidebar.', 'Install Torn Arcade'))
html = M.frame(''.join(o))
open(os.path.join(os.path.dirname(__file__), '..', 'docs', 'forum-post-deck.html'), 'w', encoding='utf-8').write(html)
print(len(html), 'characters')

"""Puts Rotfall's game page (games/rotfall/rotfall.html) into Torn-Arcade.user.js between the ROTFALL markers."""
import json, os, re
root = os.path.join(os.path.dirname(__file__), '..')
page = open(os.path.join(root, 'games', 'rotfall', 'rotfall.html'), encoding='utf-8').read()
F = os.path.join(root, 'Torn-Arcade.user.js'); s = open(F, encoding='utf-8').read()
a = s.index('/* ROTFALL:BEGIN'); a = s.index('\n', a) + 1; z = s.index('  /* ROTFALL:END */', a)
s = s[:a] + '  const ROTFALL_HTML = ' + json.dumps(page, ensure_ascii=True).replace('</', '<\\/') + ';\n' + s[z:]
open(F, 'w', encoding='utf-8').write(s)
print('Rotfall page embedded:', len(page), 'characters')

"""Puts Rotfall (games/rotfall/rotfall.html) into Torn-Arcade.user.js between the ROTFALL markers:
ROTFALL_HTML is the page without its script (it goes in the game's frame), and ROTFALL_GAME is the game's code,
run by Torn Arcade itself against that frame. Torn's page security blocks scripts written into a frame, but not
code that runs from the userscript."""
import json, os
root = os.path.join(os.path.dirname(__file__), '..')
page = open(os.path.join(root, 'games', 'rotfall', 'rotfall.html'), encoding='utf-8').read()
a, z = page.index('<script>'), page.rindex('</script>') + len('</script>')
html, js = page[:a] + page[z:], page[a + len('<script>'):z - len('</script>')]
html = html.replace('<!--RF:BOOT-->', '')
F = os.path.join(root, 'Torn-Arcade.user.js'); s = open(F, encoding='utf-8').read()
a = s.index('/* ROTFALL:BEGIN'); a = s.index('\n', a) + 1; z = s.index('  /* ROTFALL:END */', a)
code = ('  const ROTFALL_HTML = ' + json.dumps(html, ensure_ascii=True).replace('</', '<\\/') + ';\n'
        '  // The game, run against its frame: window and document are the frame\'s, parent is the phone\'s message bridge.\n'
        '  function ROTFALL_GAME(window, document, parent, location, requestAnimationFrame) {\n' + js + '\n  }\n')
s = s[:a] + code + s[z:]
open(F, 'w', encoding='utf-8').write(s)
print('Rotfall embedded: page', len(html), 'code', len(js))

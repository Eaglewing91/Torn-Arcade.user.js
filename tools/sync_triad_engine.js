// Copies Tornie Triad's rules engine (and its card list) from the phone script into the server, so both run the
// same code. Run after changing TriadEngine in Torn-Arcade.user.js:  node tools/sync_triad_engine.js
// The server tests check the two still match.
'use strict';
const fs = require('fs'), path = require('path');
function build() {
  const s = fs.readFileSync(path.join(__dirname, '..', 'Torn-Arcade.user.js'), 'utf8');
  const data = /\n  const TRIAD_DATA = '[^']+';\n/.exec(s)[0].trim();
  const a = s.indexOf('  /* ================= Tornie Triad: the rules engine'), z = s.indexOf('  /* ================= Tornie Triad (the phone app)');
  return '// Tornie Triad: a copy of the rules engine in Torn-Arcade.user.js (made by tools/sync_triad_engine.js; do not edit here).\n\'use strict\';\n' +
    data + '\n' + s.slice(a, z).trimEnd() + '\nmodule.exports = function (rnd) { return TriadEngine(TRIAD_DATA, rnd); };\n';
}
module.exports = build;
if (require.main === module) { fs.writeFileSync(path.join(__dirname, '..', 'server', 'src', 'triad-engine.js'), build()); console.log('server/src/triad-engine.js updated'); }

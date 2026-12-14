// Coloca a versão atual em <repo>/updates/ para o jogo instalado encontrar (sem precisar de Release).
// Uso: node tools/publish-update.js "Novidade 1" "Novidade 2" ...   (depois: git add, commit e push)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), repo = path.join(root, '..'), dir = path.join(repo, 'updates');
const pkg = require(path.join(root, 'package.json'));
const src = path.join(root, 'release', `magnata-update-${pkg.version}.json`);
if (!fs.existsSync(src)) { console.error('Rode antes: node tools/make-update.js'); process.exit(1); }
const pk = JSON.parse(fs.readFileSync(src, 'utf8'));
fs.mkdirSync(dir, { recursive: true });
fs.readdirSync(dir).filter(f => /^magnata-update-.*\.json$/.test(f)).forEach(f => fs.unlinkSync(path.join(dir, f)));
const name = `magnata-update-${pkg.version}.json`;
fs.copyFileSync(src, path.join(dir, name));
const notes = process.argv.slice(2).map(n => '- ' + n).join('\n');
const man = { version: pkg.version, name: 'Magnata ' + pkg.version, date: new Date().toISOString(), shell: pk.shell, notes, patch: 'updates/' + name, patchSize: fs.statSync(src).size };
fs.writeFileSync(path.join(dir, 'latest.json'), JSON.stringify(man, null, 2) + '\n');
console.log(JSON.stringify(man, null, 2));

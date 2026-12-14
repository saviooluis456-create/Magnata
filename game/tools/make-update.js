// Gera release/magnata-update-<versão>.json: o pacote de atualização rápida (pasta app/ inteira).
// Uso: node tools/make-update.js
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..');
const pkg = require(path.join(root, 'package.json'));
const SHELL = +(/const SHELL = (\d+)/.exec(fs.readFileSync(path.join(root, 'main.js'), 'utf8'))[1]);
const files = {};
const walk = (dir, rel = '') => fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
  const r = rel ? rel + '/' + e.name : e.name;
  if (e.isDirectory()) walk(path.join(dir, e.name), r); else files[r] = fs.readFileSync(path.join(dir, e.name)).toString('base64');
});
walk(path.join(root, 'app'));
const h = crypto.createHash('sha256'); Object.keys(files).sort().forEach(k => { h.update(k); h.update(files[k]); });
const out = path.join(root, 'release', `magnata-update-${pkg.version}.json`);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify({ version: pkg.version, shell: SHELL, sha256: h.digest('hex'), files }));
console.log(out, (fs.statSync(out).size / 1048576).toFixed(2) + ' MB', Object.keys(files).length + ' arquivos');

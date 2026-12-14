const { app, BrowserWindow, Menu, shell, ipcMain, net } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');
const crypto = require('crypto');
const { spawn } = require('child_process');

// ---------- atualizações ----------
// SHELL sobe quando main.js/preload.js mudam: aí só o instalador completo serve.
const SHELL = 1;
const REPO = 'saviooluis456-create/Magnata';
const UPDATE_URL = process.env.MAGNATA_UPDATE_URL || `https://api.github.com/repos/${REPO}/releases/latest`;
const updRoot = () => path.join(app.getPath('userData'), 'app-update');
const cmpVer = (a, b) => { const x = String(a).replace(/^v/, '').split('.').map(n => parseInt(n, 10) || 0), y = String(b).replace(/^v/, '').split('.').map(n => parseInt(n, 10) || 0); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0) ? 1 : -1; } return 0; };
const readPatch = () => {
  try {
    const cur = JSON.parse(fs.readFileSync(path.join(updRoot(), 'current.json'), 'utf8'));
    const dir = path.join(updRoot(), cur.version);
    if (cur.shell <= SHELL && cmpVer(cur.version, app.getVersion()) > 0 && fs.existsSync(path.join(dir, 'index.html'))) return { version: cur.version, dir };
  } catch (e) { }
  return null;
};
const currentVersion = () => { const p = readPatch(); return p ? p.version : app.getVersion(); };
const appDir = () => { const p = readPatch(); return p ? p.dir : path.join(__dirname, 'app'); };
const get = async (url, accept) => { const r = await net.fetch(url, { headers: { 'Accept': accept || 'application/vnd.github+json', 'User-Agent': 'Magnata-Updater' }, cache: 'no-store' }); if (!r.ok) throw new Error(`HTTP ${r.status}`); return r; };
const download = async (url, onPct) => {
  const r = await get(url, 'application/octet-stream');
  const total = +r.headers.get('content-length') || 0; const reader = r.body.getReader(); const chunks = []; let got = 0;
  for (;;) { const { done, value } = await reader.read(); if (done) break; chunks.push(Buffer.from(value)); got += value.length; if (total) onPct(Math.round(got / total * 100)); }
  return Buffer.concat(chunks);
};
let lastRelease = null;
const send = (e, pct, msg) => { try { e.sender.send('upd:progress', { pct, msg }); } catch (x) { } };
ipcMain.handle('upd:info', () => ({ version: currentVersion(), base: app.getVersion(), shell: SHELL, packaged: app.isPackaged, platform: process.platform }));
ipcMain.handle('upd:check', async () => {
  try {
    const rel = await (await get(UPDATE_URL)).json();
    const latest = String(rel.tag_name || '').replace(/^v/, '');
    if (!latest) return { ok: false, error: 'Nenhuma versão publicada ainda.' };
    const assets = rel.assets || [];
    const patch = assets.find(a => /^magnata-update-.*\.json$/i.test(a.name));
    const setup = assets.find(a => /\.exe$/i.test(a.name));
    const m = /\[shell\s*(\d+)\]/i.exec(rel.body || ''); const needShell = m ? +m[1] : 1;
    const mode = needShell > SHELL || !patch ? (setup ? 'installer' : null) : 'patch';
    lastRelease = { latest, patch, setup, mode };
    return { ok: true, current: currentVersion(), latest, newer: cmpVer(latest, currentVersion()) > 0, mode, name: rel.name || ('Versão ' + latest), notes: String(rel.body || '').replace(/\[shell\s*\d+\]/ig, '').trim(), date: rel.published_at, size: mode === 'patch' ? patch.size : setup ? setup.size : 0 };
  } catch (err) { return { ok: false, error: /HTTP 404/.test(err.message) ? 'Nenhuma versão publicada ainda.' : 'Sem conexão com o servidor de atualizações (' + err.message + ').' }; }
});
ipcMain.handle('upd:apply', async (e) => {
  const R = lastRelease; if (!R || !R.mode) return { ok: false, error: 'Procure a atualização primeiro.' };
  try {
    if (R.mode === 'patch') {
      send(e, 0, 'Baixando atualização…');
      const buf = await download(R.patch.browser_download_url, p => send(e, p, 'Baixando atualização…'));
      const pk = JSON.parse(buf.toString('utf8'));
      if (!pk.files || !pk.files['index.html']) throw new Error('pacote inválido');
      const h = crypto.createHash('sha256'); Object.keys(pk.files).sort().forEach(k => { h.update(k); h.update(pk.files[k]); });
      if (pk.sha256 && h.digest('hex') !== pk.sha256) throw new Error('pacote corrompido, tente de novo');
      if ((pk.shell || 1) > SHELL) throw new Error('esta versão precisa do instalador completo');
      const version = String(pk.version || R.latest); const dir = path.join(updRoot(), version); const tmp = dir + '.tmp';
      fs.rmSync(tmp, { recursive: true, force: true });
      for (const [rel, b64] of Object.entries(pk.files)) {
        const out = path.resolve(tmp, rel);
        if (!out.startsWith(path.resolve(tmp) + path.sep)) throw new Error('caminho inválido no pacote');
        fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, Buffer.from(b64, 'base64'));
      }
      fs.rmSync(dir, { recursive: true, force: true }); fs.renameSync(tmp, dir);
      fs.writeFileSync(path.join(updRoot(), 'current.json'), JSON.stringify({ version, shell: pk.shell || 1, t: Date.now() }));
      for (const d of fs.readdirSync(updRoot())) if (d !== version && d !== 'current.json') fs.rmSync(path.join(updRoot(), d), { recursive: true, force: true });
      send(e, 100, 'Pronto!');
      return { ok: true, mode: 'patch', version };
    }
    send(e, 0, 'Baixando instalador…');
    const buf = await download(R.setup.browser_download_url, p => send(e, p, 'Baixando instalador…'));
    const file = path.join(os.tmpdir(), R.setup.name.replace(/[^\w.\-]/g, '_'));
    fs.writeFileSync(file, buf);
    send(e, 100, 'Abrindo instalador…');
    if (process.platform === 'win32') { spawn(file, [], { detached: true, stdio: 'ignore' }).unref(); setTimeout(() => app.quit(), 800); }
    return { ok: true, mode: 'installer', file };
  } catch (err) { return { ok: false, error: err.message }; }
});
ipcMain.handle('upd:restart', () => { app.relaunch(); app.exit(0); });
ipcMain.handle('upd:open', () => shell.openExternal(`https://github.com/${REPO}/releases`));
const saveDir = () => { const d = path.join(app.getPath('userData'), 'saves'); fs.mkdirSync(d, { recursive: true }); return d; };
const safe = n => String(n).replace(/[^a-zA-Z0-9_.\-]/g, '_').slice(0, 120);
ipcMain.handle('fs:save', (e, name, data) => { const f = path.join(saveDir(), safe(name) + '.json'); fs.writeFileSync(f + '.tmp', data, 'utf8'); fs.renameSync(f + '.tmp', f); return true; });
ipcMain.handle('fs:load', (e, name) => { const f = path.join(saveDir(), safe(name) + '.json'); return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null; });
ipcMain.handle('fs:del', (e, name) => { const f = path.join(saveDir(), safe(name) + '.json'); if (fs.existsSync(f)) fs.unlinkSync(f); return true; });
ipcMain.handle('fs:list', () => fs.readdirSync(saveDir()).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)));
function create() {
  const win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1100, minHeight: 700,
    backgroundColor: '#07080c', title: 'Magnata', show: false,
    icon: path.join(__dirname, 'app', 'icon.png'),
    webPreferences: { contextIsolation: true, nodeIntegration: false, spellcheck: false, preload: path.join(__dirname, 'preload.js') }
  });
  Menu.setApplicationMenu(null);
  const dir = appDir();
  win.loadFile(path.join(dir, 'index.html'));
  // se a versão atualizada falhar ao carregar, volta para a original
  win.webContents.once('did-fail-load', () => { if (dir !== path.join(__dirname, 'app')) { try { fs.rmSync(path.join(updRoot(), 'current.json'), { force: true }); } catch (e) { } win.loadFile(path.join(__dirname, 'app', 'index.html')); } });
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    if (input.type === 'keyDown' && input.key === 'F12' && input.control && input.shift) { win.webContents.toggleDevTools(); }
  });
}
app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());

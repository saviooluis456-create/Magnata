const { app, BrowserWindow, Menu, shell, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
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
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    if (input.type === 'keyDown' && input.key === 'F12' && input.control && input.shift) { win.webContents.toggleDevTools(); }
  });
}
app.whenReady().then(create);
app.on('window-all-closed', () => app.quit());

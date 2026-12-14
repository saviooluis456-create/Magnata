const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('magnataFS', {
  save: (name, data) => ipcRenderer.invoke('fs:save', name, data),
  load: (name) => ipcRenderer.invoke('fs:load', name),
  del: (name) => ipcRenderer.invoke('fs:del', name),
  list: () => ipcRenderer.invoke('fs:list')
});
contextBridge.exposeInMainWorld('magnataUpd', {
  info: () => ipcRenderer.invoke('upd:info'),
  check: () => ipcRenderer.invoke('upd:check'),
  apply: () => ipcRenderer.invoke('upd:apply'),
  restart: () => ipcRenderer.invoke('upd:restart'),
  openPage: () => ipcRenderer.invoke('upd:open'),
  onProgress: (fn) => ipcRenderer.on('upd:progress', (e, d) => fn(d))
});

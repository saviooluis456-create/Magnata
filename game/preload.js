const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('magnataFS', {
  save: (name, data) => ipcRenderer.invoke('fs:save', name, data),
  load: (name) => ipcRenderer.invoke('fs:load', name),
  del: (name) => ipcRenderer.invoke('fs:del', name),
  list: () => ipcRenderer.invoke('fs:list')
});

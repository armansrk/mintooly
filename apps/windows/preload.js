const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('toolkitsmith', {
  retry: () => ipcRenderer.send('toolkitsmith:retry'),
});

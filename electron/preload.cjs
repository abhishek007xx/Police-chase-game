// Secure preload bridge exposing native PC desktop APIs to the Three.js game renderer.

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktopAPI', {
  isDesktop: true,
  platform: process.platform,
  quit: () => ipcRenderer.invoke('desktop:quit'),
  toggleFullscreen: () => ipcRenderer.invoke('desktop:toggleFullscreen'),
  isFullscreen: () => ipcRenderer.invoke('desktop:isFullscreen'),
  readSaveSync: () => ipcRenderer.sendSync('desktop:readSaveSync'),
  writeSaveSync: (data) => ipcRenderer.sendSync('desktop:writeSaveSync', data),
  getSavePath: () => ipcRenderer.invoke('desktop:getSavePath'),
});

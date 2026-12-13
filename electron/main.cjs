// NO ESCAPE: HEAT INFINITY — Standalone Windows PC Game Main Process (Electron)
// Hardware-accelerated WebGL2, zero browser chrome, native fullscreen (F11 / Alt+Enter),
// Gamepad & Web Audio support, single-instance lock, and native %APPDATA% disk saves.

const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

// Force dedicated dGPU (NVIDIA Optimus / AMD Switchable) + hardware WebGL2 acceleration
app.commandLine.appendSwitch('force_high_performance_gpu');
app.commandLine.appendSwitch('use-gl', 'angle');
app.commandLine.appendSwitch('use-angle', 'd3d11');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('enable-zero-copy');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

// Single-instance guard so double-clicking the .exe twice focuses the active game
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
}

let mainWin = null;
const saveFilePath = () => path.join(app.getPath('userData'), 'noescape-save.json');

function readDiskSave() {
  try {
    const p = saveFilePath();
    if (!fs.existsSync(p)) return null;
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return null;
  }
}

function writeDiskSave(data) {
  try {
    const p = saveFilePath();
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch {
    return false;
  }
}

function createWindow() {
  Menu.setApplicationMenu(null);

  const iconPath = path.join(__dirname, '..', 'build', 'icon.ico');
  const startFullscreen = process.argv.includes('--fullscreen');

  mainWin = new BrowserWindow({
    width: 1280,
    height: 720,
    minWidth: 960,
    minHeight: 540,
    title: 'NO ESCAPE: HEAT ∞',
    icon: fs.existsSync(iconPath) ? iconPath : undefined,
    backgroundColor: '#04050a',
    autoHideMenuBar: true,
    fullscreen: startFullscreen,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      backgroundThrottling: false,
    },
  });

  mainWin.once('ready-to-show', () => {
    if (!mainWin) return;
    mainWin.show();
    mainWin.focus();
  });

  // Native PC Fullscreen shortcuts: F11 or Alt+Enter
  mainWin.webContents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    const isF11 = input.key === 'F11';
    const isAltEnter = input.key === 'Enter' && input.alt;
    if (isF11 || isAltEnter) {
      event.preventDefault();
      if (mainWin) mainWin.setFullScreen(!mainWin.isFullScreen());
    }
  });

  const devUrl = process.env.VITE_DEV_URL;
  if (devUrl) {
    mainWin.loadURL(devUrl);
  } else {
    mainWin.loadFile(path.join(__dirname, '..', 'dist', 'index.html'));
  }

  mainWin.on('closed', () => {
    mainWin = null;
  });
}

// IPC bridge for renderer
ipcMain.handle('desktop:quit', () => {
  app.quit();
});
ipcMain.handle('desktop:toggleFullscreen', () => {
  if (!mainWin) return false;
  const next = !mainWin.isFullScreen();
  mainWin.setFullScreen(next);
  return next;
});
ipcMain.handle('desktop:isFullscreen', () => (mainWin ? mainWin.isFullScreen() : false));
ipcMain.on('desktop:readSaveSync', (event) => {
  event.returnValue = readDiskSave();
});
ipcMain.on('desktop:writeSaveSync', (event, payload) => {
  event.returnValue = writeDiskSave(payload);
});
ipcMain.handle('desktop:getSavePath', () => saveFilePath());

app.on('second-instance', () => {
  if (mainWin) {
    if (mainWin.isMinimized()) mainWin.restore();
    mainWin.focus();
  }
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

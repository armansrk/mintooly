const { app, BrowserWindow, Menu, dialog, ipcMain, shell } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const APP_ID = 'com.toolkitsmith.app';
const APP_URL = 'https://toolkitsmith.com';
const APP_HOST = 'toolkitsmith.com';
const FALLBACK_FILE = path.join(__dirname, 'fallback.html');
const FALLBACK_URL = pathToFileURL(FALLBACK_FILE).toString();
const ICON_PATH = path.join(__dirname, 'build', process.platform === 'win32' ? 'icon.ico' : 'icon.png');

let mainWindow = null;
let showingFallback = false;

function isAppUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    return url.protocol === 'https:' && (url.hostname === APP_HOST || url.hostname.endsWith(`.${APP_HOST}`));
  } catch {
    return false;
  }
}

function openExternalHttp(rawUrl) {
  try {
    const url = new URL(rawUrl);
    if (url.protocol === 'https:' || url.protocol === 'http:') {
      void shell.openExternal(url.toString());
    }
  } catch {
    // Ignore malformed URLs.
  }
}

function showFallback(errorCode, errorDescription) {
  if (!mainWindow || mainWindow.isDestroyed() || showingFallback) return;
  showingFallback = true;
  mainWindow
    .loadFile(FALLBACK_FILE, {
      query: {
        code: String(errorCode ?? ''),
        reason: errorDescription || 'Network error',
      },
    })
    .catch(() => {
      showingFallback = false;
    });
}

function retryLoad() {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  showingFallback = false;
  const currentUrl = mainWindow.webContents.getURL();
  if (currentUrl.startsWith('file:')) {
    mainWindow.webContents.loadURL(APP_URL).catch(() => {});
  } else {
    mainWindow.webContents.reload();
  }
}

function buildMenu() {
  const template = [
    {
      label: 'File',
      submenu: [
        {
          label: 'Home',
          accelerator: 'Alt+Home',
          click: () => {
            if (mainWindow) mainWindow.webContents.loadURL(APP_URL).catch(() => {});
          },
        },
        { type: 'separator' },
        { role: 'quit', label: 'Exit' },
      ],
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
        { role: 'selectAll' },
      ],
    },
    {
      label: 'View',
      submenu: [
        {
          label: 'Reload',
          accelerator: 'CmdOrCtrl+R',
          click: () => {
            if (mainWindow) mainWindow.webContents.reload();
          },
        },
        { role: 'forceReload' },
        { type: 'separator' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { role: 'resetZoom' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
      ],
    },
    {
      label: 'Go',
      submenu: [
        {
          label: 'Back',
          accelerator: 'Alt+Left',
          click: () => {
            if (mainWindow && mainWindow.webContents.canGoBack()) mainWindow.webContents.goBack();
          },
        },
        {
          label: 'Forward',
          accelerator: 'Alt+Right',
          click: () => {
            if (mainWindow && mainWindow.webContents.canGoForward()) mainWindow.webContents.goForward();
          },
        },
      ],
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'Visit Website',
          click: () => {
            void shell.openExternal(APP_URL);
          },
        },
        {
          label: 'About ToolkitSmith',
          click: () => {
            void dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'About ToolkitSmith',
              message: 'ToolkitSmith',
              detail: `Version ${app.getVersion()}\n${APP_URL}`,
            });
          },
        },
      ],
    },
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 900,
    minHeight: 600,
    show: false,
    title: 'ToolkitSmith',
    backgroundColor: '#ECEFE8',
    icon: ICON_PATH,
    autoHideMenuBar: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
    },
  });

  mainWindow.once('ready-to-show', () => {
    if (mainWindow) mainWindow.show();
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (isAppUrl(url)) {
      mainWindow.webContents.loadURL(url).catch(() => {});
    } else {
      openExternalHttp(url);
    }
    return { action: 'deny' };
  });

  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (isAppUrl(url) || url.startsWith(FALLBACK_URL)) return;
    event.preventDefault();
    openExternalHttp(url);
  });

  mainWindow.webContents.on('did-fail-load', (_event, errorCode, errorDescription, _validatedURL, isMainFrame) => {
    if (!isMainFrame || errorCode === -3) return;
    showFallback(errorCode, errorDescription);
  });

  mainWindow.webContents.on('did-finish-load', () => {
    if (!mainWindow) return;
    const currentUrl = mainWindow.webContents.getURL();
    if (!currentUrl.startsWith('file:')) showingFallback = false;
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  mainWindow.loadURL(APP_URL).catch(() => {});
}

const gotSingleInstanceLock = app.requestSingleInstanceLock();

if (!gotSingleInstanceLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (!mainWindow) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    if (!mainWindow.isVisible()) mainWindow.show();
    mainWindow.focus();
  });

  app.whenReady().then(() => {
    if (process.platform === 'win32') app.setAppUserModelId(APP_ID);

    ipcMain.on('toolkitsmith:retry', retryLoad);

    buildMenu();
    createWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}

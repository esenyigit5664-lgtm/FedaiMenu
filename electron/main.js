const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

// DEBUG LOGGING
console.log('--- MAIN PROCESS STARTING ---');
console.log('App Path:', app.getAppPath());
console.log('UserData Path:', app.getPath('userData'));

process.env.DIST = path.join(__dirname, '../dist');
process.env.VITE_PUBLIC = app.isPackaged ? process.env.DIST : path.join(__dirname, '../public');

console.log('VITE_PUBLIC:', process.env.VITE_PUBLIC);

let win;
// 🚧 Use ['ENV_NAME'] avoid vite:define plugin - Vite@2.x
const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL'];
console.log('VITE_DEV_SERVER_URL:', VITE_DEV_SERVER_URL);

function createWindow() {
  console.log('Creating window...');
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(process.env.VITE_PUBLIC, 'electron-vite.svg'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false, // Try disabling sandbox
    },
    // Make it look modern
    frame: false, 
    transparent: true,
    backgroundColor: '#00000000', // Transparent background
  });

  // win.webContents.openDevTools(); // Commented out for production feel

  // Test active push message to Renderer-process.
  win.webContents.on('did-finish-load', () => {
    console.log('Window finished loading');
    win.webContents.send('main-process-message', (new Date).toLocaleString());
  });
  
  win.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
    console.error('Failed to load:', errorCode, errorDescription);
  });

  if (VITE_DEV_SERVER_URL) {
    console.log('Loading URL:', VITE_DEV_SERVER_URL);
    win.loadURL(VITE_DEV_SERVER_URL).catch(e => console.error('Failed to load URL:', e));
  } else {
    // win.loadFile('dist/index.html')
    const indexHtml = path.join(process.env.DIST, 'index.html');
    console.log('Loading File:', indexHtml);
    win.loadFile(indexHtml).catch(e => console.error('Failed to load file:', e));
  }
}

// Disable GPU acceleration for debugging
app.disableHardwareAcceleration();

app.on('ready', () => {
    console.log('App is ready');
    createWindow();
    // Check for updates
    autoUpdater.checkForUpdatesAndNotify();
});

// Auto-Updater Events
autoUpdater.on('update-available', () => {
  log.info('Update available.');
  if(win) win.webContents.send('update_available');
});

autoUpdater.on('update-downloaded', () => {
  log.info('Update downloaded.');
  if(win) win.webContents.send('update_downloaded');
});

ipcMain.on('restart_app', () => {
  autoUpdater.quitAndInstall();
});

// IPC handlers
ipcMain.handle('minimize-window', () => {
  win.minimize();
});

ipcMain.handle('maximize-window', () => {
  if (win.isMaximized()) {
    win.unmaximize();
  } else {
    win.maximize();
  }
});

ipcMain.handle('close-window', () => {
  win.close();
});

// Simple key validation (Mock)
ipcMain.handle('validate-key', async (event, key) => {
  // In a real app, you'd check a database or API
  const validKeys = ['FEDAI-123', 'ADMIN-KEY', 'TEST-KEY'];
  return validKeys.includes(key);
});

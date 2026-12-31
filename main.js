const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(__dirname, 'icon.png'),
    autoHideMenuBar: true, // পিসির ডিফল্ট ফাইল/এডিট মেনু হাইড রাখবে
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  // অফলাইনেও ওয়েলকাম পেজ ও ৩-ডট মেনু লোড করবে
  win.loadFile(path.join(__dirname, 'www', 'index.html'));
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

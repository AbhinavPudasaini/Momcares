// const { app, BrowserWindow, ipcMain } = require('electron');
// const path = require('path');
// const db = require('./electron/dbManager');

// function createWindow () {
//   const win = new BrowserWindow({
//     width: 800,
//     height: 600,
//     webPreferences: {
//       preload: path.join(__dirname, '../preload.js'), // preload to bridge
//       contextIsolation: true,
//       nodeIntegration: false,
//     }
//   });

//   win.loadURL('http://localhost:3000'); // or loadFile if built
// }

// app.whenReady().then(createWindow);

// // Example: IPC listener to fetch users
// ipcMain.handle('get-users', () => {
//   const stmt = db.prepare('SELECT * FROM users');
//   return stmt.all(); // returns array of users
// });

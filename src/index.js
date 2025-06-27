const { app, BrowserWindow, dialog } = require('electron');
const path = require('node:path');

if (require('electron-squirrel-startup')) {
  app.quit();
}

let mainWindow;

const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    autoHideMenuBar: true,
    icon: `./src/assets/images/icon.ico`,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // Interceptar el cierre de la ventana
  mainWindow.on('close', (event) => {
    // Prevenir que la ventana se cierre
    event.preventDefault();

    // Mostrar el diálogo con mensaje de error
    dialog.showMessageBox(mainWindow, {
      type: 'error',
      buttons: ['OK'],
      defaultId: 0,
      title: 'Error',
      message: 'Error: presiona OK para poder cerrar la app',
      detail: 'Nunca te confies de vic.dic54',
    });
  });
};

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

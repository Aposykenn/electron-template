// Import core electron modules (app manages lifecycle, BrowserWindow creates windows)
const { app, BrowserWindow, ipcMain } = require("electron");
// Import path module to handle file paths
const path = require("path");

// Global reference to the main window
let win;

// Function to create the main application window
const createWindow = () => {
    // Create the browser window with specific dimensions
    win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            // Attach preload script to bridge Node.js and the renderer
            preload: path.join(__dirname, "preload.js"),
            // Good practice: disable node integration in the renderer for security
            nodeIntegration: false,
            // (Optional in newer Electron versions) enableRemoteModule: false,
            // Good practice: enable context isolation to separate renderer from internal Electron processes
            contextIsolation: true,
        },
    });

    // Load the UI via the index.html file
    win.loadFile("index.html");
    // win.webContents.openDevTools(); // Open the DevTools
};

// When Electron completes initialization, create the window
app.on('ready', () => {
    // Basic IPC Example: Listen for 'ping' from renderer, and reply with 'pong'
    ipcMain.handle('ping', () => 'pong');

    createWindow();
});

// Quit the app when all windows are closed (except on macOS)
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

// Re-create a window on macOS when the dock icon is clicked and no other windows are open
app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});

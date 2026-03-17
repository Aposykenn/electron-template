// ContextBridge is used to safely expose backend features to the frontend (renderer)
// ipcRenderer allows the renderer to communicate with the main process
const { contextBridge, ipcRenderer } = require("electron");

// Expose a safe API to the renderer process
contextBridge.exposeInMainWorld('electronAPI', {
    // This allows the frontend to call `window.electronAPI.ping()` which invokes "ping" in main process
    ping: () => ipcRenderer.invoke('ping')
});
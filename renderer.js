// Example of interacting with the main process via our exposed API
const testIPC = async () => {
    // This calls the `ping` handler we set up in `preload.js` and `main.js`
    const response = await window.electronAPI.ping();
    console.log("Response from main process:", response); // Should log: 'pong'

    // Let's modify the DOM from the renderer as well
    const mainDiv = document.getElementById("main");
    const newParagraph = document.createElement("p");
    newParagraph.textContent = `IPC Response: ${response}`;
    mainDiv.appendChild(newParagraph);
};

// Run our test
testIPC();

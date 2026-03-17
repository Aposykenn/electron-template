# Electron Template

A minimal, ready-to-use template for building cross-platform desktop applications with [Electron](https://www.electronjs.org/).

## Features

- Basic Electron boilerplate with Main, Renderer, and Preload scripts.
- Secure IPC communication setup ready.
- HTML, CSS, and Vanilla JS structure.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository to your local machine:
   ```bash
   git clone https://github.com/your-username/Electron-Template.git
   ```
2. Navigate to the project directory:
   ```bash
   cd Electron-Template
   ```
3. Install the required dependencies:
   ```bash
   npm install
   ```

### Running the App

Start the application by running:

```bash
npm start
```

## Project Structure

- `main.js`: The entry point for the Electron main process. Manages window creation and application lifecycle.
- `preload.js`: Preload script to safely expose Node.js APIs to the renderer process.
- `renderer.js`: The frontend script running in the browser window.
- `index.html`: The main UI structure.
- `main.css`: Stylesheet for the user interface.

## License

This project is open-source and available under the [MIT License](LICENSE).

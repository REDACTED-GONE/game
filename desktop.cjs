const { app, BrowserWindow, Menu } = require("electron");
const fs = require("node:fs");
const path = require("node:path");

const gameDirectory = path.join(__dirname, "game");
let mainWindow;
let reloadTimeout;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    title: "game",
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  mainWindow.setMenu(null);
  mainWindow.setMenuBarVisibility(false);

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
  mainWindow.loadFile(path.join(gameDirectory, "index.html"));
}

function watchGameFiles() {
  const watchedDirectories = new Map([
    [gameDirectory, new Set(["index.html", "main.js", "player.js", "window.js"])],
    [
      path.join(gameDirectory, "Assets"),
      new Set(["temp_bg.avif"]),
    ],
    [
      path.join(gameDirectory, "Assets", "Player"),
      new Set(["p_standing.png", "p_walking.png", "dropshadow.png"]),
    ],
  ]);

  for (const [directory, files] of watchedDirectories) {
    const watcher = fs.watch(directory, (_eventType, filename) => {
      if (filename && !files.has(filename.toString())) return;

      clearTimeout(reloadTimeout);
      reloadTimeout = setTimeout(() => {
        if (mainWindow && !mainWindow.isDestroyed()) {
          mainWindow.webContents.reloadIgnoringCache();
        }
      }, 150);
    });

    watcher.on("error", (error) => {
      console.error(`File watcher failed for ${directory}:`, error);
    });
  }
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  createWindow();
  watchGameFiles();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

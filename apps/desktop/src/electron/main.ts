import { app, BrowserWindow, ipcMain, utilityProcess } from "electron";

import {
  openDatabase,
  sessionsTable,
  segmentsTable,
  eq,
} from "@gaijin/database";

import path from "path";

const dbPath = process.env.GAIJIN_DB_PATH;
if (!dbPath) {
  throw new Error("GAIJIN_DB_PATH environment variable is not set");
}
const db = openDatabase(dbPath);

const listenerPath = path.join(process.cwd(), "../listener/dist/index.js");

const createWindow = () => {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    webPreferences: {
      preload: path.join(import.meta.dirname, "../preload/index.cjs"),
    },
  });

  // Em `npm run dev` o electron-vite sobe um dev server (com HMR) e
  // informa a URL por esta variável. Em produção, carrega o HTML gerado.
  if (!app.isPackaged && process.env.ELECTRON_RENDERER_URL) {
    win.loadURL(process.env.ELECTRON_RENDERER_URL);
  } else {
    win.loadFile(path.join(import.meta.dirname, "../renderer/index.html"));
  }
};

app.whenReady().then(() => {
  createWindow();

  ipcMain.handle("sessions:list", () => db.select().from(sessionsTable).all());
  ipcMain.handle("segments:bySession", (_e, sessionId: number) =>
    db
      .select()
      .from(segmentsTable)
      .where(eq(segmentsTable.sessionId, sessionId))
      .all(),
  );

  const listenerProcess = utilityProcess.fork(listenerPath, [], {
    stdio: "pipe",
    serviceName: "listener",
  });

  listenerProcess.on("spawn", () => {
    console.log("Listener process spawned");
  });
  listenerProcess.stdout?.on("data", (data) => {
    console.log(`[listenerProcess stdout] ${data.toString()}`);
  });

  listenerProcess.stderr?.on("data", (data) => {
    console.error(`[listenerProcess stderr] ${data.toString()}`);
  });

  listenerProcess.on("exit", (code) => {
    console.log("listenerProcess exited with code:", code);
  });

  ipcMain.handle("session:start", () => {
    listenerProcess.postMessage({ type: "listener:start" });
    // TODO: Lidar com interrupção de sessão, encerrando o processo/gravação e avisando o frontend
  });

  ipcMain.handle("session:stop", () => {
    listenerProcess.postMessage({ type: "listener:stop" });
  });

  // macOS: recria a janela ao clicar no ícone do dock
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Windows/Linux: fecha o app quando todas as janelas forem fechadas
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

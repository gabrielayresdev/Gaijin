import { app, BrowserWindow, ipcMain } from "electron";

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

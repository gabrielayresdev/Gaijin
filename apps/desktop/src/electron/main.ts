import { app, BrowserWindow, ipcMain, protocol, net } from "electron";

import {
  openDatabase,
  sessionsTable,
  segmentsTable,
  eq,
  transcriptionsTable,
} from "@gaijin/database";

import path from "path";
import { createListener } from "./createListener";
import { pathToFileURL } from "url";

const dbPath = process.env.GAIJIN_DB_PATH;
if (!dbPath) {
  throw new Error("GAIJIN_DB_PATH environment variable is not set");
}
const db = openDatabase(dbPath);

protocol.registerSchemesAsPrivileged([
  {
    scheme: "media",
    privileges: {
      stream: true,
      supportFetchAPI: true,
      corsEnabled: true, // fetch para gerar o waveform
    },
  },
]);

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

  // Vai permitir o acesso aos áudios
  // TODO: validar o path
  protocol.handle("media", async (req) => {
    const fileName = path.basename(
      decodeURIComponent(new URL(req.url).pathname),
    );
    const audioPath = path.resolve(
      process.cwd(),
      "..",
      "listener/records",
      fileName,
    );
    const res = await net.fetch(pathToFileURL(audioPath).toString());
    const headers = new Headers(res.headers);
    headers.set("Access-Control-Allow-Origin", "*");
    return new Response(res.body, { status: res.status, headers });
  });

  ipcMain.handle("sessions:list", () =>
    db
      .select()
      .from(sessionsTable)
      .leftJoin(segmentsTable, eq(sessionsTable.id, segmentsTable.sessionId))
      .leftJoin(
        transcriptionsTable,
        eq(segmentsTable.id, transcriptionsTable.segmentId),
      )
      .all(),
  );
  ipcMain.handle("segments:bySession", (_e, sessionId: number) =>
    db
      .select()
      .from(segmentsTable)
      .where(eq(segmentsTable.sessionId, sessionId))
      .all(),
  );

  const listenerProcess = createListener();

  listenerProcess.on("message", (msg: any) => {
    switch (msg.type) {
      case "listener:update-sessions":
        BrowserWindow.getAllWindows()[0].webContents.send(
          "listener:update-sessions",
        );
        break;
    }
  });

  let isRecording = false;
  ipcMain.handle("session:start", () => {
    if (isRecording) return;
    isRecording = true;
    listenerProcess.postMessage({ type: "listener:start" });
    // TODO: Lidar com interrupção de sessão, encerrando o processo/gravação e avisando o frontend
  });

  ipcMain.handle("session:stop", () => {
    listenerProcess.postMessage({ type: "listener:stop" });
    isRecording = false;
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

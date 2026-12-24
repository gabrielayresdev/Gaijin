import {
  app,
  BrowserWindow,
  ipcMain,
  protocol,
  net,
  safeStorage,
} from "electron";

import {
  openDatabase,
  sessionsTable,
  segmentsTable,
  eq,
  evaluationsTable,
  getTableColumns,
  transcriptionsTable,
  llmSettingsTable,
  appSettingsTable,
} from "@gaijin/database";

import path from "path";
import { createListener } from "./createListener";
import { evaluateSession } from "./evaluations/evaluate-session";
import { pathToFileURL } from "url";
import type { ProviderId } from "../pages/Settings/pages/llm/providers";

// Listar modelos é a chamada autenticada mais barata de cada provedor:
// confirma a chave sem gastar tokens.
const healthChecks: Record<ProviderId, (key: string) => Request> = {
  gemini: (key) =>
    new Request("https://generativelanguage.googleapis.com/v1beta/models", {
      headers: { "x-goog-api-key": key },
    }),
  openai: (key) =>
    new Request("https://api.openai.com/v1/models", {
      headers: { Authorization: `Bearer ${key}` },
    }),
  anthropic: (key) =>
    new Request("https://api.anthropic.com/v1/models", {
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01" },
    }),
};

const isProviderId = (value: unknown): value is ProviderId =>
  typeof value === "string" && Object.hasOwn(healthChecks, value);

async function checkKey(provider: ProviderId, key: string) {
  try {
    const res = await net.fetch(healthChecks[provider](key), {
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return { ok: true } as const;
    // Gemini responde 400 para chave inválida
    if ([400, 401, 403].includes(res.status)) {
      return { ok: false, reason: "unauthorized" } as const;
    }
    return { ok: false, reason: "unexpected" } as const;
  } catch {
    return { ok: false, reason: "unreachable" } as const;
  }
}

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

  ipcMain.handle("settings:llm:get", () => {
    const settings = db
      .select({
        id: llmSettingsTable.id,
        provider: llmSettingsTable.provider,
        model: llmSettingsTable.model,
        apiKeyLast4: llmSettingsTable.apiKeyLast4,
      })
      .from(llmSettingsTable)
      .all();
    const active = db.select().from(appSettingsTable).get();

    return {
      activeProvider:
        settings.find((s) => s.id === active?.activeLlmSettingId)?.provider ??
        null,
      settings: settings.map(({ provider, model, apiKeyLast4 }) => ({
        provider,
        model,
        apiKeyLast4,
      })),
    };
  });

  ipcMain.handle("settings:llm:save", async (_e, data) => {
    const { provider, model, key: rawKey } = data ?? {};
    if (
      !isProviderId(provider) ||
      typeof model !== "string" ||
      typeof rawKey !== "string"
    ) {
      return { ok: false, reason: "invalid-format" };
    }
    const key = rawKey.trim();

    const saved = db
      .select({ apiKeyEncripted: llmSettingsTable.apiKeyEncripted })
      .from(llmSettingsTable)
      .where(eq(llmSettingsTable.provider, provider))
      .get();
    // Chave vazia mantém a que já está salva
    if (!key && !saved?.apiKeyEncripted) {
      return { ok: false, reason: "invalid-format" };
    }

    let newKey = {};
    if (key) {
      const check = await checkKey(provider, key);
      if (!check.ok) return check;

      const encrypted = await safeStorage.encryptStringAsync(key);
      newKey = {
        apiKeyEncripted: encrypted.toString("base64"),
        apiKeyLast4: key.slice(-4),
      };
    }

    db.transaction((tx) => {
      const [llm] = tx
        .insert(llmSettingsTable)
        .values({ provider, model, ...newKey })
        .onConflictDoUpdate({
          target: llmSettingsTable.provider,
          set: { model, ...newKey },
        })
        .returning({ id: llmSettingsTable.id })
        .all();

      tx.insert(appSettingsTable)
        .values({ id: 1, activeLlmSettingId: llm.id })
        .onConflictDoUpdate({
          target: appSettingsTable.id,
          set: {
            activeLlmSettingId: llm.id,
          },
        })
        .run();
    });

    return { ok: true };
  });

  ipcMain.handle("evaluations:bySession", (_e, sessionId: number) =>
    db
      .select(getTableColumns(evaluationsTable))
      .from(evaluationsTable)
      .innerJoin(
        transcriptionsTable,
        eq(evaluationsTable.transcriptionId, transcriptionsTable.id),
      )
      .innerJoin(
        segmentsTable,
        eq(transcriptionsTable.segmentId, segmentsTable.id),
      )
      .where(eq(segmentsTable.sessionId, sessionId))
      .all(),
  );

  ipcMain.handle("session:evaluate", (_e, sessionId: number) =>
    evaluateSession(db, sessionId),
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

import { safeStorage } from "electron";
import {
  appSettingsTable,
  eq,
  evaluationsTable,
  inArray,
  llmSettingsTable,
  segmentsTable,
  sessionsTable,
  transcriptionsTable,
  type openDatabase,
} from "@gaijin/database";

import { providers } from "../../pages/Settings/pages/llm/providers";
import { createLlmJobAdapter } from "./create-llm-job-adapter";
import { LlmJobError, type LlmJobErrorReason } from "./llm-job.error";

type Db = ReturnType<typeof openDatabase>;

export type EvaluateSessionResult =
  | { ok: true; count: number }
  | {
      ok: false;
      reason:
        | LlmJobErrorReason
        | "already-running"
        | "not-transcribed"
        | "no-english"
        | "not-configured"
        | "key-unavailable";
    };

const running = new Set<number>();

export async function evaluateSession(
  db: Db,
  sessionId: number,
): Promise<EvaluateSessionResult> {
  if (running.has(sessionId)) return { ok: false, reason: "already-running" };
  running.add(sessionId);

  try {
    return await run(db, sessionId);
  } catch (error) {
    console.error(`Failed to evaluate session ${sessionId}:`, error);
    const reason = error instanceof LlmJobError ? error.reason : "unexpected";
    return { ok: false, reason };
  } finally {
    running.delete(sessionId);
  }
}

async function run(db: Db, sessionId: number): Promise<EvaluateSessionResult> {
  const rows = db
    .select({
      id: transcriptionsTable.id,
      language: transcriptionsTable.language,
      transcription: transcriptionsTable.transcription,
      sessionStatus: sessionsTable.status,
    })
    .from(segmentsTable)
    .innerJoin(sessionsTable, eq(segmentsTable.sessionId, sessionsTable.id))
    .leftJoin(
      transcriptionsTable,
      eq(segmentsTable.id, transcriptionsTable.segmentId),
    )
    .where(eq(segmentsTable.sessionId, sessionId))
    .orderBy(segmentsTable.startedAt)
    .all();

  const ready =
    rows.length > 0 &&
    rows.every((r) => r.sessionStatus === "ended" && r.transcription !== null);
  if (!ready) return { ok: false, reason: "not-transcribed" };

  // Só as falas em inglês saem da máquina, como a tela de configurações promete
  const transcriptions = rows.flatMap(({ id, language, transcription }) =>
    id !== null && language === "en" && transcription?.trim()
      ? [{ id, transcription }]
      : [],
  );
  if (transcriptions.length === 0) return { ok: false, reason: "no-english" };

  const settings = db
    .select({
      provider: llmSettingsTable.provider,
      model: llmSettingsTable.model,
      encryptedKey: llmSettingsTable.apiKeyEncripted,
    })
    .from(appSettingsTable)
    .innerJoin(
      llmSettingsTable,
      eq(appSettingsTable.activeLlmSettingId, llmSettingsTable.id),
    )
    .get();
  const provider = providers.find((p) => p.id === settings?.provider);
  if (!provider || !settings?.model || !settings.encryptedKey) {
    return { ok: false, reason: "not-configured" };
  }

  let apiKey: string;
  try {
    const decrypted = await safeStorage.decryptStringAsync(
      Buffer.from(settings.encryptedKey, "base64"),
    );
    apiKey = decrypted.result;
  } catch (error) {
    console.error("Failed to decrypt the API key:", error);
    return { ok: false, reason: "key-unavailable" };
  }

  const mistakes = await createLlmJobAdapter({
    provider: provider.id,
    apiKey,
    model: settings.model,
  }).evaluate(transcriptions);

  db.transaction((tx) => {
    tx.delete(evaluationsTable)
      .where(
        inArray(
          evaluationsTable.transcriptionId,
          tx
            .select({ id: transcriptionsTable.id })
            .from(transcriptionsTable)
            .innerJoin(
              segmentsTable,
              eq(transcriptionsTable.segmentId, segmentsTable.id),
            )
            .where(eq(segmentsTable.sessionId, sessionId)),
        ),
      )
      .run();

    if (mistakes.length > 0) {
      tx.insert(evaluationsTable)
        .values(
          mistakes.map((m) => ({
            transcriptionId: m.transcription_id,
            correctedSentence: m.corrected_sentence,
            feedback: m.feedback,
            errorType: m.error_type,
          })),
        )
        .run();
    }

    tx.update(sessionsTable)
      .set({ evaluatedAt: new Date() })
      .where(eq(sessionsTable.id, sessionId))
      .run();
  });

  return { ok: true, count: mistakes.length };
}

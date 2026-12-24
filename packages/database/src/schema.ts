import {
  check,
  integer,
  real,
  sqliteTable,
  text,
} from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const sessionsTable = sqliteTable("sessions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  startedAt: integer("started_at", { mode: "timestamp_ms" })
    .notNull()
    .default(sql`(cast(unixepoch('subsec') * 1000 as integer))`),
  endedAt: integer("ended_at", { mode: "timestamp_ms" }),
  status: text({ enum: ["recording", "ended"] })
    .notNull()
    .default("recording"),
  evaluatedAt: integer("evaluated_at", { mode: "timestamp_ms" }),
});

export const segmentsTable = sqliteTable("segments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  sessionId: integer("session_id")
    .notNull()
    .references(() => sessionsTable.id, { onDelete: "cascade" }),
  path: text("path").notNull(),
  duration: integer("duration"), // milliseconds
  startedAt: integer("started_at", { mode: "timestamp_ms" }).notNull(),
});

export const transcriptionsTable = sqliteTable("transcriptions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  segmentId: integer("segment_id")
    .notNull()
    .unique()
    .references(() => segmentsTable.id, { onDelete: "cascade" }),
  language: text(),
  reliability: real(),
  transcription: text(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .default(sql`(cast(unixepoch('subsec') * 1000 as integer))`),
});

// Uma transcrição pode ter várias avaliações: uma por frase com erro
export const evaluationsTable = sqliteTable("evaluations", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  transcriptionId: integer("transcription_id")
    .notNull()
    .references(() => transcriptionsTable.id, { onDelete: "cascade" }),
  correctedSentence: text("corrected_sentence").notNull(),
  feedback: text(),
  errorType: text("error_type", { enum: ["unnatural", "grammar"] }).notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .default(sql`(cast(unixepoch('subsec') * 1000 as integer))`),
});

export const llmSettingsTable = sqliteTable("llm_settings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  apiKeyEncripted: text("api_key_encripted"),
  apiKeyLast4: text("api_key_last4"),
  provider: text().unique(),
  model: text(),
});

export const appSettingsTable = sqliteTable(
  "app_settings",
  {
    id: integer("id").primaryKey().default(1),
    activeLlmSettingId: integer("active_llm_setting_id").references(
      () => llmSettingsTable.id,
      { onDelete: "set null" },
    ),
  },
  (t) => [check("app_settings_singleton", sql`${t.id} = 1`)],
);

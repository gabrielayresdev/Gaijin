import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const sessionsTable = sqliteTable("sessions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  startedAt: integer("started_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
  endedAt: integer("ended_at", { mode: "timestamp" }),
  status: text({ enum: ["recording", "ended"] })
    .notNull()
    .default("recording"),
});

export const segmentsTable = sqliteTable("segments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  sessionId: integer("session_id")
    .notNull()
    .references(() => sessionsTable.id, { onDelete: "cascade" }),
  path: text("path").notNull(),
  duration: integer("duration"), // milliseconds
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
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
});

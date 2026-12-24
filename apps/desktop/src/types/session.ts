import type {
  evaluationsTable,
  segmentsTable,
  sessionsTable,
  transcriptionsTable,
} from "@gaijin/database";

export type Status =
  | "recording"
  | "waiting"
  | "transcribed"
  | "processed"
  | "failed"
  | "processing";

export type Evaluation = typeof evaluationsTable.$inferSelect;
export type Transcription = typeof transcriptionsTable.$inferSelect;
export type Segment = typeof segmentsTable.$inferSelect & {
  transcription: Transcription | null;
};
export type Session = typeof sessionsTable.$inferSelect & {
  segments: Segment[];
};

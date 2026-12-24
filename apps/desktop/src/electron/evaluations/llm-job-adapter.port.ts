import type { JobData } from "./job-data.schema";

export type TranscriptionInput = {
  id: number;
  transcription: string;
};

export interface LlmJobAdapter {
  /** Lança LlmJobError quando o provedor falha ou responde fora do formato. */
  evaluate(transcriptions: TranscriptionInput[]): Promise<JobData>;
}

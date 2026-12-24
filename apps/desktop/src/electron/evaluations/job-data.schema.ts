import { z } from "zod";

export const JobDataSchema = z.array(
  z.object({
    transcription_id: z.number(),
    corrected_sentence: z.string(),
    feedback: z.string().optional(),
    error_type: z.enum(["unnatural", "grammar"]),
  }),
);

export type JobData = z.infer<typeof JobDataSchema>;

// A raiz é um objeto porque nem todo provedor aceita um array na saída estruturada
export const LlmResponseSchema = z.object({ mistakes: JobDataSchema });

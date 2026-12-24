import { z } from "zod";

import { LlmResponseSchema, type JobData } from "./job-data.schema";
import type { TranscriptionInput } from "./llm-job-adapter.port";

type ParseResult = { ok: true; data: JobData } | { ok: false; error: string };

export function parseLlmResponse(
  text: string,
  transcriptions: TranscriptionInput[],
): ParseResult {
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch (error) {
    return { ok: false, error: `Response is not valid JSON: ${error}` };
  }

  const result = LlmResponseSchema.safeParse(json);
  if (!result.success) {
    return { ok: false, error: z.prettifyError(result.error) };
  }

  const { mistakes } = result.data;
  const ids = new Set(transcriptions.map((t) => t.id));
  const data = mistakes.filter((m) => ids.has(m.transcription_id));

  // Sem isso, uma resposta só com ids errados pareceria "nenhum erro"
  if (mistakes.length > 0 && data.length === 0) {
    return {
      ok: false,
      error: "No transcription_id matches an id from the input",
    };
  }

  return { ok: true, data };
}

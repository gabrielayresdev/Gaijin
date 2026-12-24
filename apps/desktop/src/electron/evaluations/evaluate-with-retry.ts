import type { JobData } from "./job-data.schema";
import type { TranscriptionInput } from "./llm-job-adapter.port";
import { LlmJobError } from "./llm-job.error";
import { parseLlmResponse } from "./parse-llm-response";
import { buildRetryPrompt, EVALUATION_PROMPT } from "./prompt";

const MAX_ATTEMPTS = 3;

/**
 * Se a resposta vier fora do formato, tenta de novo informando o erro ao modelo.
 * Erros lançados por `generate` não são repetidos.
 */
export async function evaluateWithRetry(
  transcriptions: TranscriptionInput[],
  generate: (systemPrompt: string) => Promise<string>,
): Promise<JobData> {
  let prompt = EVALUATION_PROMPT;
  let lastError = "";

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const response = await generate(prompt);
    const result = parseLlmResponse(response, transcriptions);
    if (result.ok) return result.data;

    lastError = result.error;
    console.warn(
      `Invalid LLM response (attempt ${attempt}/${MAX_ATTEMPTS}):\n${lastError}`,
    );
    prompt = buildRetryPrompt(response, lastError);
  }

  throw new LlmJobError(
    "invalid-response",
    `No valid response after ${MAX_ATTEMPTS} attempts. Last error: ${lastError}`,
  );
}

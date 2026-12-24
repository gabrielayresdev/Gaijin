import { net } from "electron";
import { z } from "zod";

import { evaluateWithRetry } from "../evaluate-with-retry";
import { LlmResponseSchema, type JobData } from "../job-data.schema";
import type { LlmJobAdapter, TranscriptionInput } from "../llm-job-adapter.port";
import { LlmJobError } from "../llm-job.error";

const URL = "https://generativelanguage.googleapis.com/v1beta/interactions";
const TIMEOUT_MS = 120_000;

const RESPONSE_JSON_SCHEMA = {
  ...z.toJSONSchema(LlmResponseSchema),
  $schema: undefined,
};

const InteractionSchema = z.object({
  status: z.string(),
  steps: z
    .array(
      z.object({
        type: z.string(),
        content: z
          .array(z.object({ type: z.string(), text: z.string().optional() }))
          .optional(),
      }),
    )
    .default([]),
});

export class GeminiAdapter implements LlmJobAdapter {
  private readonly apiKey: string;
  private readonly model: string;

  constructor(apiKey: string, model: string) {
    this.apiKey = apiKey;
    this.model = model;
  }

  async evaluate(transcriptions: TranscriptionInput[]): Promise<JobData> {
    if (transcriptions.length === 0) return [];

    return evaluateWithRetry(transcriptions, (systemPrompt) =>
      this.generate(systemPrompt, transcriptions),
    );
  }

  private async generate(
    systemPrompt: string,
    transcriptions: TranscriptionInput[],
  ): Promise<string> {
    const body = await this.request(systemPrompt, transcriptions);

    const interaction = InteractionSchema.safeParse(body);
    if (!interaction.success) {
      throw new LlmJobError("invalid-response", "Unknown Gemini response", {
        cause: interaction.error,
      });
    }

    const { status, steps } = interaction.data;
    // TODO: dividir sessões longas em lotes para a resposta não ser cortada ("incomplete")
    if (status !== "completed") {
      throw new LlmJobError(
        "invalid-response",
        `Gemini interaction ended as "${status}"`,
      );
    }

    return steps
      .filter((step) => step.type === "model_output")
      .flatMap((step) => step.content ?? [])
      .filter((content) => content.type === "text")
      .map((content) => content.text ?? "")
      .join("");
  }

  private async request(
    systemPrompt: string,
    transcriptions: TranscriptionInput[],
  ): Promise<unknown> {
    const input = transcriptions.map(({ id, transcription }) => ({
      id,
      transcription,
    }));

    let status: number;
    let text: string;
    try {
      const res = await net.fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": this.apiKey,
        },
        body: JSON.stringify({
          model: this.model,
          system_instruction: systemPrompt,
          input: JSON.stringify(input),
          response_format: {
            type: "text",
            mime_type: "application/json",
            schema: RESPONSE_JSON_SCHEMA,
          },
          store: false, // o padrão da API é guardar a conversa
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      status = res.status;
      text = await res.text();
    } catch (cause) {
      // TODO: separar timeout de falha de rede
      throw new LlmJobError("unreachable", "Could not reach Gemini", { cause });
    }

    if (status < 200 || status >= 300) throw this.httpError(status, text);

    try {
      return JSON.parse(text);
    } catch (cause) {
      throw new LlmJobError("invalid-response", "Gemini sent invalid JSON", {
        cause,
      });
    }
  }

  private httpError(status: number, body: string): LlmJobError {
    const message = `Gemini responded with ${status}: ${body.slice(0, 500)}`;
    // Gemini responde 400 para chave inválida, mas também para corpo inválido
    const invalidKey = status === 400 && body.includes("API_KEY_INVALID");
    if (invalidKey || status === 401 || status === 403) {
      return new LlmJobError("unauthorized", message);
    }
    if (status === 429) return new LlmJobError("rate-limited", message);
    return new LlmJobError("unexpected", message);
  }
}

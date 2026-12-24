import type { ProviderId } from "../../pages/Settings/pages/llm/providers";
import { GeminiAdapter } from "./adapters/gemini.adapter";
import type { LlmJobAdapter } from "./llm-job-adapter.port";

type Config = {
  provider: ProviderId;
  apiKey: string;
  model: string;
};

export function createLlmJobAdapter({
  provider,
  apiKey,
  model,
}: Config): LlmJobAdapter {
  switch (provider) {
    case "gemini":
      return new GeminiAdapter(apiKey, model);
    case "openai":
    case "anthropic":
      throw new Error(`Provider not supported yet: ${provider}`);
  }
}

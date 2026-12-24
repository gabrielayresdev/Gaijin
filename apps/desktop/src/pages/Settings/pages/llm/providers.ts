export type ProviderId = "gemini" | "openai" | "anthropic";

export type Model = {
  id: string;
  // Preços em US$ por milhão de tokens (tabela padrão do provedor).
  inputUsdPerMTok: number;
  outputUsdPerMTok: number;
};

export type Provider = {
  id: ProviderId;
  name: string;
  description: string;
  disabled: boolean;
  models: Model[];
};

// Estimativa por minuto de sessão: ~100 tokens de fala enviados
// e ~100 tokens de resposta gerados pelo modelo.
export const INPUT_TOKENS_PER_MINUTE = 100;
export const OUTPUT_TOKENS_PER_MINUTE = 100;

export const providers: Provider[] = [
  {
    id: "gemini",
    name: "Gemini",
    description: "Nuvem · chave",
    disabled: false,
    models: [
      {
        id: "gemini-3.5-flash-lite",
        inputUsdPerMTok: 0.3,
        outputUsdPerMTok: 2.5,
      },
      { id: "gemini-helium", inputUsdPerMTok: 1.5, outputUsdPerMTok: 7.5 },
    ],
  },
  {
    id: "openai",
    name: "OpenAI",
    description: "Em breve",
    disabled: true,
    models: [
      { id: "gpt-5-mini", inputUsdPerMTok: 0.25, outputUsdPerMTok: 2 },
      { id: "gpt-5", inputUsdPerMTok: 1.25, outputUsdPerMTok: 10 },
    ],
  },
  {
    id: "anthropic",
    name: "Anthropic",
    description: "Em breve",
    disabled: true,
    models: [
      { id: "claude-haiku-5-5", inputUsdPerMTok: 0.1, outputUsdPerMTok: 0.5 },
      { id: "claude-sonnet-5-5", inputUsdPerMTok: 2, outputUsdPerMTok: 10 },
      { id: "claude-opus-5-5", inputUsdPerMTok: 4, outputUsdPerMTok: 20 },
    ],
  },
];

export function costPerMinute(model: Model) {
  return (
    (model.inputUsdPerMTok * INPUT_TOKENS_PER_MINUTE +
      model.outputUsdPerMTok * OUTPUT_TOKENS_PER_MINUTE) /
    1_000_000
  );
}

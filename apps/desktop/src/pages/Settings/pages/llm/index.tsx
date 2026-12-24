import React from "react";
import { TextField } from "../../../../components/text-field";
import { Select } from "../../../../components/select";
import { TitleOverline } from "../../../../components/TitleOverline/styles";
import {
  providers,
  costPerMinute,
  INPUT_TOKENS_PER_MINUTE,
  OUTPUT_TOKENS_PER_MINUTE,
  type ProviderId,
} from "./providers";

const number = new Intl.NumberFormat("pt-BR", { maximumSignificantDigits: 2 });
const usd = { format: (value: number) => `US$ ${number.format(value)}` };
import {
  Container,
  Title,
  ProviderGrid,
  ProviderCard,
  ProviderName,
  ProviderDescription,
  Fields,
  Actions,
  OutlineButton,
  InfoGrid,
  InfoCell,
  InfoLabel,
  InfoText,
  CostValue,
} from "./styles";
import { useToast } from "../../../../contexts/toast-context";

type ProviderConfig = {
  apiKey: string;
  savedKeyLast4: string | null;
  model: string;
};

const initialConfigs = Object.fromEntries(
  providers.map((provider) => [
    provider.id,
    {
      apiKey: "",
      savedKeyLast4: null,
      model: provider.models[0].id,
    },
  ]),
) as Record<ProviderId, ProviderConfig>;

const keyErrors = {
  "invalid-format": "Chave de API inválida",
  unauthorized: "Chave recusada pelo provedor",
  unreachable: "Não foi possível falar com o provedor",
  unexpected: "O provedor respondeu com um erro inesperado",
};

function LlmSettings() {
  const [activeId, setActiveId] = React.useState<ProviderId>("gemini");
  const [configs, setConfigs] = React.useState(initialConfigs);

  const provider = providers.find((p) => p.id === activeId)!;
  const config = configs[activeId];
  const model =
    provider.models.find((m) => m.id === config.model) ?? provider.models[0];
  const perMinute = costPerMinute(model);

  const [saving, setSaving] = React.useState(false);
  const toast = useToast();

  const updateProvider = (id: ProviderId, patch: Partial<ProviderConfig>) =>
    setConfigs((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }));
  const update = (patch: Partial<ProviderConfig>) =>
    updateProvider(activeId, patch);

  React.useEffect(() => {
    let cancelled = false;

    window.services
      .getLlmSettings()
      .then(({ activeProvider, settings }) => {
        if (cancelled) return;

        const active = providers.find((p) => p.id === activeProvider);
        if (active) setActiveId(active.id);

        for (const saved of settings) {
          const savedProvider = providers.find((p) => p.id === saved.provider);
          if (!savedProvider) continue;

          const savedModel = savedProvider.models.find(
            (m) => m.id === saved.model,
          );
          updateProvider(savedProvider.id, {
            savedKeyLast4: saved.apiKeyLast4,
            ...(savedModel && { model: savedModel.id }),
          });
        }
      })
      .catch((error) => {
        console.error(error);
        if (!cancelled) {
          toast.error("Não foi possível carregar as configurações");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [toast]);

  const save = async () => {
    const key = config.apiKey.trim();
    setSaving(true);
    try {
      const result = await window.services.saveLlmSettings(
        activeId,
        model.id,
        key,
      );
      if (!result.ok) {
        toast.error(keyErrors[result.reason]);
        return;
      }
      if (key) {
        updateProvider(activeId, {
          apiKey: "",
          savedKeyLast4: key.slice(-4),
        });
      }
      toast.success("Configurações salvas");
    } catch {
      toast.error("Não foi possível salvar");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container>
      <div>
        <TitleOverline>06 —— Análise (LLM)</TitleOverline>
        <Title>Análise</Title>
      </div>

      <ProviderGrid role="radiogroup" aria-label="Provedor">
        {providers.map((p) => (
          <ProviderCard
            key={p.id}
            type="button"
            role="radio"
            aria-checked={p.id === activeId}
            disabled={p.disabled}
            $active={p.id === activeId}
            onClick={() => setActiveId(p.id)}
          >
            <ProviderName>{p.name}</ProviderName>
            <ProviderDescription>{p.description}</ProviderDescription>
          </ProviderCard>
        ))}
      </ProviderGrid>

      <Fields>
        <TextField
          label="Chave de API"
          type="password"
          autoComplete="off"
          value={config.apiKey}
          onChange={(e) => update({ apiKey: e.target.value })}
          placeholder={
            config.savedKeyLast4 ? `•••• •••• ${config.savedKeyLast4}` : undefined
          }
          hint={
            config.savedKeyLast4
              ? "Guardada no cofre do sistema. Preencha só para trocar"
              : "Guardada no cofre do sistema"
          }
        />

        <Select
          label="Modelo"
          value={config.model}
          onChange={(e) => update({ model: e.target.value })}
          options={provider.models.map((m) => ({ value: m.id, label: m.id }))}
        />
      </Fields>

      <Actions>
        <OutlineButton
          type="button"
          onClick={save}
          disabled={saving || (!config.apiKey.trim() && !config.savedKeyLast4)}
        >
          {saving ? "Salvando…" : "Salvar"}
        </OutlineButton>
      </Actions>

      <InfoGrid>
        <InfoCell>
          <InfoLabel $tone="ok">O que é enviado</InfoLabel>
          <InfoText>
            Só o texto das falas em inglês, para {provider.name}, quando você
            clica em Processar. Áudio nunca sai.
          </InfoText>
        </InfoCell>
        <InfoCell>
          <InfoLabel>Custo estimado</InfoLabel>
          <CostValue>~{usd.format(perMinute)}</CostValue>
          <InfoText $muted>
            por minuto · ~{INPUT_TOKENS_PER_MINUTE} tokens de fala + ~
            {OUTPUT_TOKENS_PER_MINUTE} de resposta · sessão de 1 h ≈{" "}
            {usd.format(perMinute * 60)}
          </InfoText>
        </InfoCell>
      </InfoGrid>
    </Container>
  );
}

export { LlmSettings };

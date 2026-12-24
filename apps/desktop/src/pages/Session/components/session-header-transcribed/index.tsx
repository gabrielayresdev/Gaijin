import { PageTitle } from "../../../../components/PageTitle/styles";
import { TitleOverline } from "../../../../components/TitleOverline/styles";
import {
  ButtonSpinner,
  Container,
  Estimation,
  Row,
  Side,
  WhiteOverline,
} from "./styles";
import {
  formatDate,
  formatDuration,
  getSessionStatus,
  getTotalDuration,
} from "../../../../utils/session";
import type { Session } from "../../../../types/session";
import { SessionStatus } from "../../../../components/SessionStatus/styles";
import { format } from "date-fns";
import { Button } from "../../../../components/button";
import React from "react";
import { useSessions } from "../../../../contexts/sessions-context";
import { useToast } from "../../../../contexts/toast-context";

const evaluationErrors = {
  "already-running": "Esta sessão já está sendo analisada",
  "not-transcribed": "A sessão ainda não foi toda transcrita",
  "no-english": "Nenhuma fala em inglês nesta sessão",
  "not-configured": "Configure um provedor de análise nas configurações",
  "key-unavailable": "Não foi possível ler a chave de API salva",
  unauthorized: "Chave recusada pelo provedor",
  "rate-limited": "Limite de uso do provedor atingido",
  unreachable: "Não foi possível falar com o provedor",
  "invalid-response": "O provedor respondeu em um formato inválido",
  unexpected: "Não foi possível analisar a sessão",
};

type Props = {
  session: Session;
};

function SessionHeaderTranscribed({ session }: Props) {
  const status = getSessionStatus(session);
  const { loadSessions } = useSessions();
  const toast = useToast();
  const [evaluating, setEvaluating] = React.useState(false);

  const date = formatDate(session.startedAt);
  const hour = format(session.startedAt, "HH:mm");
  const durationInSeconds = getTotalDuration(session);
  const durationFormated = formatDuration(durationInSeconds);

  const evaluate = async () => {
    setEvaluating(true);
    try {
      const result = await window.services.evaluateSession(session.id);
      if (!result.ok) {
        toast.error(evaluationErrors[result.reason]);
        return;
      }
      await loadSessions();
    } catch (error) {
      console.error(error);
      toast.error(evaluationErrors.unexpected);
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <Container>
      <Side>
        <TitleOverline>
          Sessões
          <WhiteOverline> / {date}</WhiteOverline>
        </TitleOverline>
        <PageTitle>
          {date}, {hour}
        </PageTitle>
        <Row>
          <SessionStatus type={status.type}>{status.label}</SessionStatus>
          <p>{durationFormated}</p>
          <p>{session.segments.length} trechos</p>
          {/* <p>186 MB no disco</p> */}
          {/* TODO: Calc segments size */}
        </Row>
      </Side>
      <Side>
        <Button onClick={evaluate} disabled={evaluating}>
          {evaluating ? (
            <>
              <ButtonSpinner label="Analisando" />
              Analisando
            </>
          ) : (
            "Analisar"
          )}
        </Button>
        <Estimation>Tempo estimado: Alguns segundos</Estimation>
      </Side>
    </Container>
  );
}

export { SessionHeaderTranscribed };

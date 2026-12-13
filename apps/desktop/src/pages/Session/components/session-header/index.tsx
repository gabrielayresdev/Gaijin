import { PageTitle } from "../../../../components/PageTitle/styles";
import { TitleOverline } from "../../../../components/TitleOverline/styles";
import { Container, Estimation, Row, Side, WhiteOverline } from "./styles";
import { SessionUtils } from "../../../../utils/sessionUtils";
import {
  useSessions,
  type Session,
} from "../../../../contexts/sessions-context";
import { SessionStatus } from "../../../../components/SessionStatus/styles";
import { format } from "date-fns";
import { Button } from "../../../../components/button";

type Props = {
  session: Session;
};

// Fator de tempo real (segundos de processamento por segundo de áudio) do
// faster-whisper large-v3, CPU, int8, beam_size=5 — config usada em
// apps/whisper/src/whisper/modules/classification/services.py.
// Valor aproximado
const WHISPER_REAL_TIME_FACTOR = 1.0;
// Tempo fixo para carregar o modelo antes de começar a transcrever.
const WHISPER_MODEL_LOAD_SECONDS = 10;

function estimateTranscriptionTime(audioSeconds: number): string {
  if (audioSeconds <= 0) return "";
  const extimated =
    WHISPER_MODEL_LOAD_SECONDS + audioSeconds * WHISPER_REAL_TIME_FACTOR;
  switch (true) {
    case extimated > 60 * 60:
      return "Algumas horas";
    case extimated > 60:
      return "Alguns minutos";
    default:
      return "Alguns segundos";
  }
}

function SessionHeader({ session }: Props) {
  const status = SessionUtils.getSessionStatus(session);
  const { stopSession } = useSessions();

  const date = SessionUtils.formatDate(session.startedAt);
  const hour = format(session.startedAt, "HH:mm");
  const durationInSeconds = session.segments.reduce(
    (acc, segment) => acc + (segment.duration ?? 0) / 1000,
    0,
  );
  const durationFormated = SessionUtils.formatDuration(durationInSeconds);
  const recording = status.type === "recording";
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
        <Button onClick={recording ? stopSession : () => {}}>
          ● {recording ? "Interromper sessão" : "Transcrever"}
        </Button>
        <Estimation>
          Tempo estimado: {estimateTranscriptionTime(durationInSeconds)}
        </Estimation>
      </Side>
    </Container>
  );
}

export { SessionHeader };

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
  estimateTranscriptionTime,
  formatDate,
  formatDuration,
  getSessionStatus,
  getTotalDuration,
} from "../../../../utils/session";
import { useSessions } from "../../../../contexts/sessions-context";
import type { Session } from "../../../../types/session";
import { SessionStatus } from "../../../../components/SessionStatus/styles";
import { format } from "date-fns";
import { Button } from "../../../../components/button";
import { transcribeSession } from "../../../../services/whisper";
import React from "react";
import { useToast } from "../../../../contexts/toast-context";

type Props = {
  session: Session;
};

function SessionHeader({ session }: Props) {
  const status = getSessionStatus(session);
  const { stopSession, loadSessions } = useSessions();
  const [transcribing, setTranscribing] = React.useState(false);

  const date = formatDate(session.startedAt);
  const hour = format(session.startedAt, "HH:mm");
  const durationInSeconds = getTotalDuration(session);
  const durationFormated = formatDuration(durationInSeconds);
  const recording = status.type === "recording";
  const toast = useToast();

  const transcribe = async () => {
    setTranscribing(true);
    transcribeSession(session.id)
      .then((data) => {
        if (data.length > 0) loadSessions();
      })
      .catch((error) => {
        console.error(error);
        toast.error("Não foi possível transcrever a sessão");
      })
      .finally(() => {
        setTranscribing(false);
      });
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
        <Button
          onClick={recording ? stopSession : transcribe}
          disabled={transcribing}
        >
          {recording ? (
            "● Interromper sessão"
          ) : transcribing ? (
            <>
              <ButtonSpinner label="Transcrevendo" />
              Transcrevendo
            </>
          ) : (
            "Transcrever"
          )}
        </Button>
        <Estimation>
          Tempo estimado: {estimateTranscriptionTime(durationInSeconds)}
        </Estimation>
      </Side>
    </Container>
  );
}

export { SessionHeader };

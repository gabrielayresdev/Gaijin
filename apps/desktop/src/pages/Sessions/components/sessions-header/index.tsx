import { useSessions } from "../../../../contexts/sessions-context";
import { Button } from "../../../../components/button";
import {
  Container,
  Title,
  TitleWrapper,
  TitleOverline,
  TitleBackground,
} from "./styles";
import { Recording } from "../recording";
function SessionsHeader() {
  const { sessions, recording, startSession, stopSession } = useSessions();
  const currentSession = recording ? sessions[sessions.length - 1] : null;
  return (
    <Container>
      <TitleWrapper>
        <TitleBackground />
        <TitleOverline>01 —— Sessões</TitleOverline>
        <Title>Sessões</Title>
      </TitleWrapper>
      {recording && (
        <Recording
          number_of_segments={
            currentSession?.status == "recording"
              ? currentSession?.segments.length
              : 0
          }
        />
      )}
      <Button onClick={recording ? stopSession : startSession}>
        ● {recording ? "Interromper sessão" : "Iniciar sessão"}
      </Button>
    </Container>
  );
}

export { SessionsHeader };

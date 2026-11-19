import { useSessions } from "../../../../contexts/sessions-context";
import { Button } from "../../../../components/button";
import { Container } from "./styles";
function SessionsHeader() {
  const { recording, startSession, stopSession } = useSessions();

  return (
    <Container>
      <h1>Sessões</h1>
      {recording && <span>Gravando...</span>}
      <Button onClick={recording ? stopSession : startSession}>
        ● {recording ? "Interromper sessão" : "Iniciar sessão"}
      </Button>
    </Container>
  );
}

export { SessionsHeader };

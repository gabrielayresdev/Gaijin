import React from "react";
import {
  Container,
  NoContentTitle,
  NoContentOverline,
  NoContentBackground,
  NoContentWrapper,
  NoContentDescription,
} from "./styles";
import { Button } from "../../components/button";

function Sessions() {
  const [sessions, setSessions] = React.useState<any[]>([]);
  const [recording, setRecording] = React.useState(false);

  // React.useEffect(() => {
  //   const loadSessions = async () => {
  //     const data = await window.services.getSessions();
  //     setSessions(data);
  //   };

  //   loadSessions();
  // }, []);

  const handleStartSession = async () => {
    await window.listener.startSession();
    setRecording(true);
  };

  const handleStopSession = async () => {
    await window.listener.stopSession();
    setRecording(false);
  };

  if (sessions.length === 0)
    return (
      <Container>
        <NoContentBackground />
        <NoContentWrapper>
          <NoContentOverline>Nenhuma sessão ainda</NoContentOverline>
          <NoContentTitle>
            A cidade está <br /> em silêncio
          </NoContentTitle>
          <NoContentDescription>
            Inicie uma sessão antes de jogar. Quando terminar, processe para
            <br /> ver seus erros.
          </NoContentDescription>

          <Button onClick={recording ? handleStopSession : handleStartSession}>
            ● {recording ? "Interromper sessão" : "Iniciar sessão"}
          </Button>
          {/* TODO: Implementar atalho para inciar sessão
          <span>Ou, de dentro do jogo, </span> Ctrl + Shift + L
        */}
        </NoContentWrapper>
      </Container>
    );

  return null;
}

export { Sessions };

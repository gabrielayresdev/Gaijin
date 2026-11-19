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

  // React.useEffect(() => {
  //   const loadSessions = async () => {
  //     const data = await window.services.getSessions();
  //     setSessions(data);
  //   };

  //   loadSessions();
  // }, []);

  const handleStartSession = async () => {
    await window.listener.startSession();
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

          <Button onClick={handleStartSession}>● Iniciar sessão</Button>
          {/* TODO: Implementar atalho para inciar sessão
          <span>Ou, de dentro do jogo, </span> Ctrl + Shift + L
        */}
        </NoContentWrapper>
      </Container>
    );

  return null;
}

export { Sessions };

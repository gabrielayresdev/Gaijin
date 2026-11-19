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
import { useSessions } from "../../contexts/sessions-context";

function Sessions() {
  const { sessions, recording, startSession, stopSession } = useSessions();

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

          <Button onClick={recording ? stopSession : startSession}>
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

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
import React from "react";

type Props = {
  session: Session;
};

function SessionHeaderTranscribed({ session }: Props) {
  const status = getSessionStatus(session);
  const [reviewing, setReviewing] = React.useState(false);

  const date = formatDate(session.startedAt);
  const hour = format(session.startedAt, "HH:mm");
  const durationInSeconds = getTotalDuration(session);
  const durationFormated = formatDuration(durationInSeconds);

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
        <Button onClick={() => {}} disabled={false}>
          {reviewing ? (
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

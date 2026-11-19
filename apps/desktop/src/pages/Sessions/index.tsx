import { useSessions } from "../../contexts/sessions-context";
import { NoContent } from "./components/no-content";
import { SessionsHeader } from "./components/sessions-header";
import { Container } from "./styles";

function Sessions() {
  // const { sessions } = useSessions();
  const sessions = [];

  if (sessions.length === 0)
    return (
      <Container>
        <SessionsHeader />
        <NoContent />
      </Container>
    );

  return (
    <>
      <SessionsHeader />
    </>
  );
}

export { Sessions };

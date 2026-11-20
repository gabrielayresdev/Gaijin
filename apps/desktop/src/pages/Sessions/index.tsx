import { useSessions } from "../../contexts/sessions-context";
import { NoContent } from "./components/no-content";
import { SessionGroup } from "./components/session-group";
import { SessionsHeader } from "./components/sessions-header";
import { Container, SessionsList } from "./styles";
import { format } from "date-fns";

function Sessions() {
  const { sessions } = useSessions();
  console.log(sessions);
  const groupedByDateSessions = sessions.reduce<
    Record<string, typeof sessions>
  >((acc, session) => {
    const formattedDate = format(session.startedAt, "MM/dd/yyyy");

    if (!acc[formattedDate]) {
      acc[formattedDate] = [];
    }

    acc[formattedDate].push(session);

    return acc;
  }, {});

  if (sessions.length === 0)
    return (
      <Container>
        <SessionsHeader />
        <NoContent />
      </Container>
    );

  return (
    <Container>
      <SessionsHeader />
      <SessionsList>
        {Object.entries(groupedByDateSessions)
          .reverse()
          .map(([date, sessions]) => (
            <SessionGroup key={date} sessions={sessions} />
          ))}
      </SessionsList>
    </Container>
  );
}

export { Sessions };

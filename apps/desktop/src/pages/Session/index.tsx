import { useParams } from "react-router";
import { SessionHeader } from "./components/session-header";
import { useSessions } from "../../contexts/sessions-context";
import { SegmentList } from "./components/segment-list";
import { SegmentListTranscribed } from "./components/segment-list-transcribed";
import { getSessionStatus } from "../../utils/session";
import { SessionEvaluation } from "./components/session-evaluation";
import type { Session as SessionType } from "../../types/session";
import { SessionHeaderTranscribed } from "./components/session-header-transcribed";

function SessionBody({ session }: { session: SessionType }) {
  switch (getSessionStatus(session).type) {
    case "recording":
    case "waiting":
      return (
        <>
          <SessionHeader session={session} />
          <SegmentList session={session} />
        </>
      );
    case "transcribed":
      return (
        <>
          <SessionHeaderTranscribed session={session} />
          <SegmentListTranscribed session={session} />
        </>
      );
    case "processed":
      return <SessionEvaluation key={session.id} session={session} />;
  }
}

function Session() {
  const { id } = useParams();
  const { getSession } = useSessions();
  if (!id) {
    throw new Error("Params must contain 'id'");
  }

  const session = getSession(Number(id));

  // TODO: Create a 404 page
  if (!session) {
    return <>Session Not Found</>;
  }

  return (
    <div>
      <SessionBody session={session} />
    </div>
  );
}

export { Session };

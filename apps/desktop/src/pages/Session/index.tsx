import React from "react";
import { useParams } from "react-router";
import { SessionHeader } from "./components/session-header";
import { useSessions } from "../../contexts/sessions-context";
import { SegmentList } from "./components/segment-list";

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
      <SessionHeader session={session} />
      <SegmentList session={session} />
    </div>
  );
}

export { Session };

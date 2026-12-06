import type { Session } from "../../../../contexts/sessions-context";
import { format } from "date-fns";
import {
  SessionButton,
  SessionDate,
  SessionHour,
  SessionInfo,
  SessionRecordingData,
  SessionRow,
} from "./styles";
import { useNavigate } from "react-router";
import { SessionStatus } from "../../../../components/SessionStatus/styles";
import { SessionUtils } from "../../../../utils/sessionUtils";

type Props = {
  sessions: Session[];
};

function SessionGroup({ sessions }: Props) {
  const navigate = useNavigate();
  if (sessions.length === 0) {
    return null;
  }
  const date = SessionUtils.formatDate(sessions[0].startedAt);
  return (
    <>
      <SessionDate>{date}</SessionDate>
      {sessions.map((session) => {
        const hour = format(session.startedAt, "HH:mm");
        const interrupted =
          session.endedAt === null && session.status != "ended";
        console.log({ session, interrupted });
        console.log(
          session.segments.reduce(
            (acc, segment) => acc + (segment.duration ?? 0) / 1000,
            0,
          ),
        );
        const duration = SessionUtils.formatDuration(
          session.segments.reduce(
            (acc, segment) => acc + (segment.duration ?? 0) / 1000,
            0,
          ),
        );
        const status = SessionUtils.getSessionStatus(session);

        return (
          <SessionRow>
            <SessionHour>{hour}</SessionHour>
            <SessionInfo>
              <div>
                {duration} · {session.segments.length} trechos
              </div>
              {interrupted && (
                <span>Encerrada inesperadamente · trechos preservados</span>
              )}
            </SessionInfo>
            <SessionStatus type={status.type}>{status.label}</SessionStatus>
            {status.type === "recording" && (
              <SessionRecordingData>Em andamento...</SessionRecordingData>
            )}
            {status.type === "waiting" && <span />}
            <SessionButton
              type={status.type}
              onClick={() => navigate(`./${session.id}`)}
            >
              {status.buttonLabel}
            </SessionButton>
          </SessionRow>
        );
      })}
    </>
  );
}

export { SessionGroup };

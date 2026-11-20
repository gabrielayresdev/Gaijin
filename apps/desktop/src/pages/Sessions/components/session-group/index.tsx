import type { Session } from "../../../../contexts/sessions-context";
import {
  isToday,
  isYesterday,
  format,
  isThisYear,
  intervalToDuration,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  SessionButton,
  SessionDate,
  SessionHour,
  SessionInfo,
  SessionRecordingData,
  SessionRow,
  SessionStatus,
} from "./styles";

type Props = {
  sessions: Session[];
};

const formatDate = (date: Date) => {
  if (isToday(date)) {
    return "hoje";
  }

  if (isYesterday(date)) {
    return "ontem";
  }

  if (isThisYear(date)) {
    return format(date, "d 'de' MMMM", { locale: ptBR });
  }

  return format(date, "d 'de' MMMM de yyyy", { locale: ptBR });
};

function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h === 0) return `${m}min ${s}s`;
  return `${h}h ${m}min ${s}s`;
}

const getSessionStatus = (session: Session) => {
  switch (session.status) {
    case "ended":
      return {
        label: "Aguardando",
        type: "waiting" as const,
        buttonLabel: "Processar",
      };
    case "recording":
      return {
        label: "● Gravando",
        type: "recording" as const,
        buttonLabel: "Abrir",
      };
  }
};

function SessionGroup({ sessions }: Props) {
  if (sessions.length === 0) {
    return null;
  }
  const date = formatDate(sessions[0].startedAt);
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
        const duration = formatDuration(
          session.segments.reduce(
            (acc, segment) => acc + (segment.duration ?? 0) / 1000,
            0,
          ),
        );
        const status = getSessionStatus(session);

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
            <SessionButton type={status.type}>
              {status.buttonLabel}
            </SessionButton>
          </SessionRow>
        );
      })}
    </>
  );
}

export { SessionGroup };

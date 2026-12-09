import React from "react";
import type {
  segmentsTable,
  sessionsTable,
} from "../../../../packages/database/src";

export type Status =
  | "recording"
  | "waiting"
  | "processed"
  | "failed"
  | "processing";

type SessionsContextValue = {
  sessions: Session[];
  loadSessions: () => Promise<void>;
  getSession: (id: number) => Session | undefined;
  recording: boolean;
  startSession: () => Promise<void>;
  stopSession: () => Promise<void>;
};

export type Segments = typeof segmentsTable.$inferSelect;
export type Session = typeof sessionsTable.$inferSelect & {
  segments: Segments[];
};

const SessionsContext = React.createContext<SessionsContextValue | null>(null);

const SessionsProvider = ({ children }: React.PropsWithChildren) => {
  const [sessions, setSessions] = React.useState<Session[]>([]);
  const [recording, setRecording] = React.useState(false);

  const loadSessions = async () => {
    const data = await window.services.getSessions();
    const dataReduced = data.reduce<Session[]>((acc, row) => {
      const session = row.sessions;
      const segments = row.segments;
      if (!acc.find((s) => s.id === session.id)) {
        acc.push({ ...session, segments: [] });
      }
      const index = acc.findIndex((s) => s.id === session.id);
      if (segments) {
        acc[index].segments.push(segments);
      }
      return acc;
    }, []);
    setSessions(dataReduced);
  };

  const getSession = (id: number) => {
    return sessions.find((s) => s.id == id);
  };

  const startSession = async () => {
    await window.listener.startSession();
    setRecording(true);
  };

  const stopSession = async () => {
    await window.listener.stopSession();
    setRecording(false);
  };

  React.useEffect(() => {
    loadSessions();
    const unsubscribe = window.listener.onSessionsUpdate(loadSessions);

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <SessionsContext.Provider
      value={{
        sessions,
        loadSessions,
        getSession,
        recording,
        startSession,
        stopSession,
      }}
    >
      {children}
    </SessionsContext.Provider>
  );
};

export default SessionsProvider;

export const useSessions = () => {
  const context = React.useContext(SessionsContext);
  if (!context) {
    throw new Error("useSessions must be used within a SessionsProvider");
  }
  return context;
};

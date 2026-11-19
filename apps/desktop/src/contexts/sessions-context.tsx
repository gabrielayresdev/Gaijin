import React from "react";

type SessionsContextValue = {
  sessions: Session[];
  loadSessions: () => Promise<void>;
  recording: boolean;
  startSession: () => Promise<void>;
  stopSession: () => Promise<void>;
};

type Session = {
  id: number;
  startedAt: Date;
  endedAt: Date | null;
};

const SessionsContext = React.createContext<SessionsContextValue | null>(null);

const SessionsProvider = ({ children }: React.PropsWithChildren) => {
  const [sessions, setSessions] = React.useState<Session[]>([]);
  const [recording, setRecording] = React.useState(false);

  const loadSessions = async () => {
    const data = await window.services.getSessions();
    setSessions(data);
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
  }, []);

  return (
    <SessionsContext.Provider
      value={{ sessions, loadSessions, recording, startSession, stopSession }}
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

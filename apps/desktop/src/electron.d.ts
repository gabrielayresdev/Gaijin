export {};

type SaveLlmSettingsResult =
  | { ok: true }
  | {
      ok: false;
      reason: "invalid-format" | "unauthorized" | "unreachable" | "unexpected";
    };

declare global {
  interface Window {
    versions: {
      node: () => string;
      chrome: () => string;
      electron: () => string;
    };

    services: {
      getSessions: () => Promise<
        {
          sessions: {
            id: number;
            startedAt: Date;
            endedAt: Date | null;
            status: "recording" | "ended";
          };
          segments: {
            id: number;
            sessionId: number;
            path: string;
            duration: number | null;
            startedAt: Date;
          } | null;
          transcriptions: {
            id: number;
            segmentId: number;
            language: string;
            reliability: number;
            transcription: string;
            createdAt: Date;
          } | null;
        }[]
      >;
      getSegmentsBySession: (sessionId: number) => Promise<
        {
          id: number;
          sessionId: number;
          path: string;
          duration: number | null;
        }[]
      >;
      saveLlmSettings: (
        provider: string,
        model: string,
        key: string,
      ) => Promise<SaveLlmSettingsResult>;
    };

    listener: {
      startSession: () => Promise<void>;
      stopSession: () => Promise<void>;
      onSessionsUpdate: (callback: () => void) => () => void;
    };
  }
}

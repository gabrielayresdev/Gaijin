export {};

type SaveLlmSettingsResult =
  | { ok: true }
  | {
      ok: false;
      reason: "invalid-format" | "unauthorized" | "unreachable" | "unexpected";
    };

type EvaluateSessionResult =
  | { ok: true; count: number }
  | {
      ok: false;
      reason:
        | "already-running"
        | "not-transcribed"
        | "no-english"
        | "not-configured"
        | "key-unavailable"
        | "unauthorized"
        | "rate-limited"
        | "unreachable"
        | "invalid-response"
        | "unexpected";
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
            evaluatedAt: Date | null;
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
      getLlmSettings: () => Promise<{
        activeProvider: string | null;
        settings: {
          provider: string | null;
          model: string | null;
          apiKeyLast4: string | null;
        }[];
      }>;
      saveLlmSettings: (
        provider: string,
        model: string,
        key: string,
      ) => Promise<SaveLlmSettingsResult>;
      getEvaluationsBySession: (sessionId: number) => Promise<
        {
          id: number;
          transcriptionId: number;
          correctedSentence: string;
          feedback: string | null;
          errorType: "unnatural" | "grammar";
          createdAt: Date;
        }[]
      >;
      evaluateSession: (sessionId: number) => Promise<EvaluateSessionResult>;
    };

    listener: {
      startSession: () => Promise<void>;
      stopSession: () => Promise<void>;
      onSessionsUpdate: (callback: () => void) => () => void;
    };
  }
}

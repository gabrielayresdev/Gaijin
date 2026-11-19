export {};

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
          id: number;
          startedAt: Date;
          endedAt: Date | null;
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
    };

    listener: {
      startSession: () => Promise<void>;
      stopSession: () => Promise<void>;
    };
  }
}

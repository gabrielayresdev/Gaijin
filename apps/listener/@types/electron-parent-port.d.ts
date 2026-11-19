// The listener runs as an Electron utilityProcess (forked by apps/desktop), which
// exposes `process.parentPort`. Electron's typings aren't a dependency here, so this
// declares just the part of the API we use (mirrors Electron.ParentPort).

type ListenerMessage = { type: "listener:start" } | { type: "listener:stop" };

interface ParentPortMessageEvent {
  data: ListenerMessage;
  ports: unknown[];
}

interface ParentPort {
  on(event: "message", listener: (messageEvent: ParentPortMessageEvent) => void): this;
  once(event: "message", listener: (messageEvent: ParentPortMessageEvent) => void): this;
  off(event: "message", listener: (messageEvent: ParentPortMessageEvent) => void): this;
  postMessage(message: unknown): void;
}

declare namespace NodeJS {
  interface Process {
    parentPort: ParentPort;
  }
}

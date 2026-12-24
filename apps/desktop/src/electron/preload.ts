import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("versions", {
  node: () => process.versions.node,
  chrome: () => process.versions.chrome,
  electron: () => process.versions.electron,
});

contextBridge.exposeInMainWorld("services", {
  getSessions: () => ipcRenderer.invoke("sessions:list"),
  getSegmentsBySession: (sessionId: number) =>
    ipcRenderer.invoke("segments:bySession", sessionId),
  getLlmSettings: () => ipcRenderer.invoke("settings:llm:get"),
  saveLlmSettings: (provider: string, model: string, key: string) =>
    ipcRenderer.invoke("settings:llm:save", { provider, model, key }),
  getEvaluationsBySession: (sessionId: number) =>
    ipcRenderer.invoke("evaluations:bySession", sessionId),
  evaluateSession: (sessionId: number) =>
    ipcRenderer.invoke("session:evaluate", sessionId),
});

contextBridge.exposeInMainWorld("listener", {
  startSession: () => ipcRenderer.invoke("session:start"),
  stopSession: () => ipcRenderer.invoke("session:stop"),
  onSessionsUpdate: (callback: () => void) => {
    const handler = () => callback();
    ipcRenderer.on("listener:update-sessions", handler);
    return () =>
      ipcRenderer.removeListener("listener:update-sessions", handler);
  },
});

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
});

contextBridge.exposeInMainWorld("listener", {
  startSession: () => ipcRenderer.invoke("session:start"),
  stopSession: () => ipcRenderer.invoke("session:stop"),
  onSegmentSaved: (callback: () => void) => {
    const handler = () => callback();
    ipcRenderer.on("listener:segment-saved", handler);
    return () => ipcRenderer.removeListener("listener:segment-saved", callback);
  },
});

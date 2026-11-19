import { utilityProcess } from "electron";
import path from "node:path";

const listenerPath = path.join(process.cwd(), "../listener/dist/index.js");

function createListener() {
  const listenerProcess = utilityProcess.fork(listenerPath, [], {
    stdio: "pipe",
    serviceName: "listener",
  });

  listenerProcess.on("spawn", () => {
    console.log("Listener process spawned");
  });
  listenerProcess.stdout?.on("data", (data: Object) => {
    console.log(`[listenerProcess stdout] ${data.toString()}`);
  });

  listenerProcess.stderr?.on("data", (data: Object) => {
    console.error(`[listenerProcess stderr] ${data.toString()}`);
  });

  listenerProcess.on("exit", (code: number) => {
    console.log("listenerProcess exited with code:", code);
  });

  return listenerProcess;
}

export { createListener };

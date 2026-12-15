import sherpa_onnx from "sherpa-onnx-node";
import { PvRecorder } from "@picovoice/pvrecorder-node";

import path from "node:path";
import fs from "node:fs";

import {
  openDatabase,
  sessionsTable,
  segmentsTable,
  eq,
} from "@gaijin/database";

const dbPath = process.env.GAIJIN_DB_PATH;
if (!dbPath) {
  throw new Error("GAIJIN_DB_PATH environment variable is not set");
}
const db = openDatabase(dbPath);

// Sempre que o listener iniciar, não pode haver ninguém gravando
db.update(sessionsTable)
  .set({ status: "ended" })
  .where(eq(sessionsTable.status, "recording"))
  .run();

const RECOREDS_DIR = path.join(__dirname, "../records");
fs.mkdirSync(RECOREDS_DIR, { recursive: true });

// Config for silero VAD hardecoded
const SAMPLE_RATE = 16000;
const WINDOW_SIZE = 512;

const vad = new sherpa_onnx.Vad(
  {
    sileroVad: {
      // model: '',
      model: path.join(__dirname, "../models/silero_vad.onnx"),
      threshold: 0.5,
      minSpeechDuration: 0.25,
      minSilenceDuration: 2.0,
      windowSize: WINDOW_SIZE,
    },
    sampleRate: SAMPLE_RATE,
    debug: true,
    numThreads: 1,
  },
  60,
);

let running = false;
let speaking = false;
let index = 0;
// Resolves once the current session has released the microphone.
let sessionDone: Promise<void> = Promise.resolve();

function saveSpeechSegment(sessionId: number, recordingStartedAt: number) {
  while (!vad.isEmpty()) {
    // Electron's V8 memory cage forbids external ArrayBuffers, so ask the addon to copy the samples.
    const segment = vad.front(false);
    vad.pop();
    const filename = `${index}-${new Date().toISOString().replace(/[:.]/g, "-")}.wav`;
    // 3-2026-11-13T02-36-12-345Z.wav
    const ok = sherpa_onnx.writeWave(path.join(RECOREDS_DIR, filename), {
      samples: segment.samples,
      sampleRate: SAMPLE_RATE,
    });

    if (!ok) {
      console.error(`Failed to save ${filename}`);
      continue;
    }
    const duration = Math.round((segment.samples.length / SAMPLE_RATE) * 1000); // in milliseconds

    const startedAt = new Date(
      recordingStartedAt + (segment.start / SAMPLE_RATE) * 1000,
    );

    db.insert(segmentsTable)
      .values({
        sessionId,
        path: filename,
        duration,
        startedAt,
      })
      .run();
    process.parentPort.postMessage({ type: "listener:update-sessions" }); // New segment

    console.log(`${index} End of speech. Duration: ${duration} ms`);
    console.log(`Saved to ${filename}`);
    index += 1;
  }
}

/** frame is int16array and acceptWaveform expects float32array. Resample is not necessary since the frame is already 16kHz. **/
function castInt16ToFloat32(frame: Int16Array): Float32Array {
  return Float32Array.from(frame, (x) => x / 32768);
}

async function startSession() {
  let session = null;
  // A released PvRecorder cannot be started again (its native handle is freed), so each session gets its own.
  let recorder: PvRecorder | null = null;
  vad.reset();
  speaking = false;

  try {
    recorder = new PvRecorder(WINDOW_SIZE);
    recorder.start();
    const recordingStartedAt = Date.now();

    session = db
      .insert(sessionsTable)
      .values({})
      .returning({ id: sessionsTable.id })
      .get();
    process.parentPort.postMessage({ type: "listener:update-sessions" }); // Session started

    console.log("Listening... Press Ctrl+C to stop.");

    while (running) {
      const frame = await recorder.read();
      vad.acceptWaveform(castInt16ToFloat32(frame));

      const detected = vad.isDetected();
      if (detected && !speaking) console.log(`${index}: Start of speech`);
      speaking = detected;

      saveSpeechSegment(session.id, recordingStartedAt);
    }

    vad.flush();
    saveSpeechSegment(session.id, recordingStartedAt); // In case there is any remaining speech segment in the buffer
  } catch (err) {
    console.log("Error:", err);
  } finally {
    running = false;

    if (session) {
      try {
        db.update(sessionsTable)
          .set({ endedAt: new Date(), status: "ended" })
          .where(eq(sessionsTable.id, session.id))
          .run();
        process.parentPort.postMessage({ type: "listener:update-sessions" }); // Session ended
      } catch (err) {
        console.error("Failed to end session: ", err);
      }
    }
    if (recorder) {
      try {
        if (recorder.isRecording) recorder.stop();
        recorder.release();
        console.log("Free resources");
      } catch (err) {
        console.error("Failed to release recorder: ", err);
      }
    }
  }
}

async function main() {
  process.parentPort.on("message", async (e) => {
    const msg = e.data;
    switch (msg.type) {
      case "listener:start":
        // A quick stop -> start can arrive while the previous loop is still awaiting a frame.
        if (running) break; // without this, a start could be queued, resulting in two sessions started one after another
        await sessionDone;
        if (running) break;
        running = true;
        sessionDone = startSession();
        break;
      case "listener:stop":
        running = false;
        break;
    }
  });
}

process.on("SIGINT", () => {
  running = false;
});

main();

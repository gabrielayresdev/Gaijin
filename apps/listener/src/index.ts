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
      minSilenceDuration: 0.5,
      windowSize: WINDOW_SIZE,
    },
    sampleRate: SAMPLE_RATE,
    debug: true,
    numThreads: 1,
  },
  60,
);

const recorder = new PvRecorder(WINDOW_SIZE);
let running = true;
let speaking = false;
let index = 0;

function saveSpeechSegment(sessionId: number) {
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
    const duration = segment.samples.length / SAMPLE_RATE; // in seconds

    db.insert(segmentsTable)
      .values({
        sessionId,
        path: path.join(RECOREDS_DIR, filename),
        duration: Math.round(duration),
      })
      .run();

    console.log(`${index} End of speech. Duration: ${duration} seconds`);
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

  try {
    recorder.start();

    session = db
      .insert(sessionsTable)
      .values({})
      .returning({ id: sessionsTable.id })
      .get();

    console.log("Listening... Press Ctrl+C to stop.");

    while (running) {
      const frame = await recorder.read();
      vad.acceptWaveform(castInt16ToFloat32(frame));

      const detected = vad.isDetected();
      if (detected && !speaking) console.log(`${index}: Start of speech`);
      speaking = detected;

      saveSpeechSegment(session.id);
    }

    vad.flush();
    saveSpeechSegment(session.id); // In case there is any remaining speech segment in the buffer

    db.update(sessionsTable)
      .set({ endedAt: new Date() })
      .where(eq(sessionsTable.id, session.id))
      .run();
    recorder.stop();
    recorder.release();
    console.log("Free resources");
  } catch (err) {
    console.log("Error:", err);
    recorder.release();
    process.exit(1);
  } finally {
    if (session) {
      db.update(sessionsTable)
        .set({ endedAt: new Date() })
        .where(eq(sessionsTable.id, session.id))
        .run();
    }
  }
}

async function main() {
  process.parentPort.on("message", async (e) => {
    const msg = e.data;
    switch (msg.type) {
      case "listener:start":
        await startSession();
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

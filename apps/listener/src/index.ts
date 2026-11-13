import sherpa_onnx from "sherpa-onnx-node";
import { PvRecorder } from "@picovoice/pvrecorder-node";

import cpal from "node-cpal";

function createVad() {
  const config = {
    sileroVad: {
      // model: '',
      model: "./models/silero_vad.onnx",
      threshold: 0.5,
      minSpeechDuration: 0.25,
      minSilenceDuration: 0.5,
      windowSize: 512,
    },
    tenVad: {
      model: "",
      // model: './ten-vad.onnx',
      threshold: 0.5,
      minSpeechDuration: 0.25,
      minSilenceDuration: 0.5,
      windowSize: 256,
    },
    sampleRate: 16000,
    debug: true,
    numThreads: 1,
  };

  const bufferSizeInSeconds = 60;

  return new sherpa_onnx.Vad(config, bufferSizeInSeconds);
}

const vad = createVad();

const bufferSizeInSeconds = 30;
const buffer = new sherpa_onnx.CircularBuffer(
  bufferSizeInSeconds * vad.config.sampleRate,
);

const host = cpal.defaultHost();
const device = host.defaultInputDevice();
if (!device) throw new Error("No default input device found");

const supported = device.defaultInputConfig();
const format = supported.sampleFormat();
if (format.value !== "f32") {
  throw new Error("Format not supported. Only f32 is supported.");
}
const config = supported.config();

const targetSampleRate = vad.config.sampleRate;
const resampler = new sherpa_onnx.LinearResampler(
  config.sampleRate,
  targetSampleRate,
);

console.log(
  `Device: ${device.toString()}, native sample rate: ${config.sampleRate} Hz`,
);
console.log(`Resampling from ${config.sampleRate} to ${targetSampleRate} Hz`);

const channels = config.channels;
console.log(`Input channels: ${channels} (downmixing to mono)`);

function toMono(data: Float32Array, channels: number): Float32Array {
  if (channels === 1) return data;
  const out = new Float32Array(data.length / channels);
  for (let i = 0; i < out.length; i++) {
    let sum = 0;
    for (let c = 0; c < channels; c++) sum += data[i * channels + c];
    out[i] = sum / channels;
  }
  return out;
}

let printed = false;
let index = 0;

// const stream = device.buildInputStream(
//   config,
//   "f32",
//   (data) => {
//     const windowSize =
//       vad.config.sileroVad.model != ""
//         ? vad.config.sileroVad.windowSize
//         : vad.config.tenVad.windowSize;

//     const resampled = resampler.resample(toMono(data, channels));
//     buffer.push(resampled);
//     while (buffer.size() >= windowSize) {
//       const samples = buffer.get(buffer.head(), windowSize);
//       buffer.pop(windowSize);
//       vad.acceptWaveform(samples);
//       if (vad.isDetected() && !printed) {
//         console.log(`${index}: Detected speech`);
//         printed = true;
//       }

//       if (!vad.isDetected()) {
//         printed = false;
//       }

//       while (!vad.isEmpty()) {
//         const segment = vad.front();
//         vad.pop();
//         const filename = `${index}-${
//           new Date()
//             .toLocaleTimeString("en-US", { hour12: false })
//             .split(" ")[0]
//         }.wav`.replace(/:/g, "-");
//         sherpa_onnx.writeWave(filename, {
//           samples: segment.samples,
//           sampleRate: vad.config.sampleRate,
//         });
//         const duration = segment.samples.length / vad.config.sampleRate;
//         console.log(`${index} End of speech. Duration: ${duration} seconds`);
//         console.log(`Saved to ${filename}`);
//         index += 1;
//       }
//     }
//   },
//   (error) => console.error("Error in input stream:", error),
//   null,
// );

// stream.play();
// console.log("Started! Please speak");

// process.on("SIGINT", () => {
//   stream.close();
//   device.close();
//   host.close();
//   console.log("Free resources");
//   process.exit(0);
// });

const frameLength = 512;
const recorder = new PvRecorder(frameLength);
recorder.start();

const rec = async () => {
  while (true) {
    const frame = await recorder.read();

    const windowSize =
      vad.config.sileroVad!.model != ""
        ? vad.config.sileroVad!.windowSize
        : vad.config.tenVad!.windowSize;

    if (!windowSize)
      throw new Error("Window size is not defined in the VAD configuration.");

    // frame is int16array and acceptWaveform expects float32array. Resample is not necessary since the frame is already 16kHz.
    const samples = Float32Array.from(frame, (x) => x / 32768);

    buffer.push(samples);

    while (buffer.size() >= windowSize) {
      const frames = buffer.get(buffer.head(), windowSize);
      buffer.pop(windowSize);
      vad.acceptWaveform(frames);

      // Just for debugging, print when speech is detected and when it ends.
      if (vad.isDetected() && !printed) {
        console.log(`${index}: Detected speech`);
        printed = true;
      }

      if (!vad.isDetected()) {
        printed = false;
      }

      while (!vad.isEmpty()) {
        const segment = vad.front();
        vad.pop();
        const filename = `${index}-${
          new Date()
            .toLocaleTimeString("en-US", { hour12: false })
            .split(" ")[0]
        }.wav`.replace(/:/g, "-");
        sherpa_onnx.writeWave(filename, {
          samples: segment.samples,
          sampleRate: vad.config.sampleRate,
        });
        const duration = segment.samples.length / vad.config.sampleRate;
        console.log(`${index} End of speech. Duration: ${duration} seconds`);
        console.log(`Saved to ${filename}`);
        index += 1;
      }
    }
  }
};

rec().catch((err) => {
  console.error("Error in recorder:", err);
  recorder.stop();
});

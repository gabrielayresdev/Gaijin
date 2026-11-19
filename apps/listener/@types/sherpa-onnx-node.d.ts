declare module "sherpa-onnx-node" {
  interface VadModelOptions {
    model: string;
    threshold?: number;
    minSpeechDuration?: number;
    minSilenceDuration?: number;
    windowSize?: number;
  }

  export interface VadConfig {
    sileroVad?: VadModelOptions;
    tenVad?: VadModelOptions;
    sampleRate: number;
    debug?: boolean;
    numThreads?: number;
  }

  export interface SpeechSegment {
    start: number;
    samples: Float32Array;
  }

  export class Vad {
    constructor(config: VadConfig, bufferSizeInSeconds: number);
    config: VadConfig;
    acceptWaveform(samples: Float32Array): void;
    isEmpty(): boolean;
    isDetected(): boolean;
    front(enableExternalBuffer?: boolean): SpeechSegment;
    pop(): void;
    flush(): void;
    reset(): void;
  }

  export class CircularBuffer {
    constructor(capacity: number);
    push(samples: Float32Array): void;
    get(startIndex: number, n: number): Float32Array;
    pop(n: number): void;
    size(): number;
    head(): number;
    reset(): void;
  }

  type LinearResamplerHandle = unknown;

  export class LinearResampler {
    constructor(inputSampleRate: number, outputSampleRate: number);
    readonly handle: LinearResamplerHandle;
    readonly inputSampleRate: number;
    readonly outputSampleRate: number;
    resample(samples: Float32Array): Float32Array;
    flush(samples: Float32Array): Float32Array;
    reset(): void;
    getInputSampleRate(): number;
    getOutputSampleRate(): number;
  }

  export interface Wave {
    samples: Float32Array;
    sampleRate: number;
  }

  export function writeWave(filename: string, wave: Wave): boolean;

  const sherpa_onnx: {
    Vad: typeof Vad;
    CircularBuffer: typeof CircularBuffer;
    LinearResampler: typeof LinearResampler;
    writeWave: typeof writeWave;
  };
  export default sherpa_onnx;
}

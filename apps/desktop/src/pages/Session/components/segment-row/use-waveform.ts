import React from "react";

let audioContext: AudioContext | null = null;

function getAudioContext() {
  audioContext ??= new AudioContext();
  return audioContext;
}

export function mediaUrl(path: string) {
  return `media://${encodeURI(path)}`;
}

// Decodifica o áudio e reduz para `buckets` valores de RMS normalizados (0..1)
export function useWaveform(path: string, buckets = 80) {
  const [peaks, setPeaks] = React.useState<number[]>([]);
  const [duration, setDuration] = React.useState(0);

  React.useEffect(() => {
    let cancelled = false;

    (async () => {
      const response = await fetch(mediaUrl(path));
      const buffer = await response.arrayBuffer();
      const audio = await getAudioContext().decodeAudioData(buffer);
      if (cancelled) return;

      const channel = audio.getChannelData(0);
      const size = Math.max(1, Math.floor(channel.length / buckets));
      const values: number[] = [];
      for (let b = 0; b < buckets; b++) {
        let sum = 0;
        const end = Math.min((b + 1) * size, channel.length);
        for (let i = b * size; i < end; i++) sum += channel[i] * channel[i];
        values.push(Math.sqrt(sum / size));
      }
      const max = Math.max(...values) || 1;

      setPeaks(values.map((v) => v / max));
      setDuration(audio.duration);
    })().catch((error) => {
      if (!cancelled)
        console.error(`Falha ao gerar waveform de ${path}`, error);
    });

    return () => {
      cancelled = true;
    };
  }, [path, buckets]);

  return { peaks, duration };
}

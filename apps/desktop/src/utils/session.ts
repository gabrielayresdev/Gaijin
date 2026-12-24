import { format, isThisYear, isToday, isYesterday } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { Session } from "../types/session";

// Fator de tempo real (segundos de processamento por segundo de áudio) do
// faster-whisper large-v3, CPU, int8, beam_size=5 — config usada em
// apps/whisper/src/whisper/modules/classification/services.py.
// Valor aproximado
const WHISPER_REAL_TIME_FACTOR = 1.0;
// Tempo fixo para carregar o modelo antes de começar a transcrever.
const WHISPER_MODEL_LOAD_SECONDS = 10;

export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);

  if (h === 0) return `${m}min ${s}s`;
  return `${h}h ${m}min ${s}s`;
}

export function formatDate(date: Date): string {
  if (isToday(date)) return "hoje";
  if (isYesterday(date)) return "ontem";

  if (isThisYear(date)) {
    return format(date, "d 'de' MMMM", { locale: ptBR });
  }

  return format(date, "d 'de' MMMM de yyyy", { locale: ptBR });
}

// Return '00:00:00' (or '00:00:00:00' when it spans days)
export function formatElapsed(start: Date, end: Date): string {
  const totalSeconds = Math.max(
    0,
    Math.floor((end.getTime() - start.getTime()) / 1000),
  );
  const pad = (n: number) => String(n).padStart(2, "0");

  const seconds = pad(totalSeconds % 60);
  const minutes = pad(Math.floor(totalSeconds / 60) % 60);
  const hours = pad(Math.floor(totalSeconds / 3600) % 24);
  const days = Math.floor(totalSeconds / 86400);

  return `${days > 0 ? `${pad(days)}:` : ""}${hours}:${minutes}:${seconds}`;
}

// Todos os segmentos já têm texto transcrito
export function isFullyTranscribed(session: Session): boolean {
  return (
    session.segments.length > 0 &&
    session.segments.every((s) => s.transcription?.transcription)
  );
}

export function getSessionStatus(session: Session) {
  if (session.status === "recording") {
    return {
      label: "● Gravando",
      type: "recording" as const,
      buttonLabel: "Abrir",
    };
  }

  if (session.evaluatedAt) {
    return {
      label: "Analisado",
      type: "processed" as const,
      buttonLabel: "Revisar",
    };
  }

  if (isFullyTranscribed(session)) {
    return {
      label: "Transcrito",
      type: "transcribed" as const,
      buttonLabel: "Analisar",
    };
  }

  return {
    label: "Aguardando",
    type: "waiting" as const,
    buttonLabel: "Transcrever",
  };
}

// Soma das durações dos segmentos, em segundos
export function getTotalDuration(session: Session): number {
  return session.segments.reduce(
    (acc, segment) => acc + (segment.duration ?? 0) / 1000,
    0,
  );
}

// Todos os segmentos já têm idioma detectado
export function isFullyClassified(session: Session): boolean {
  return session.segments.every((s) => s.transcription?.language);
}

export function estimateTranscriptionTime(audioSeconds: number): string {
  if (audioSeconds <= 0) return "";
  const estimated =
    WHISPER_MODEL_LOAD_SECONDS + audioSeconds * WHISPER_REAL_TIME_FACTOR;
  switch (true) {
    case estimated > 60 * 60:
      return "Algumas horas";
    case estimated > 60:
      return "Alguns minutos";
    default:
      return "Alguns segundos";
  }
}

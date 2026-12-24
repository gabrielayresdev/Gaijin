import type { Evaluation, Segment } from "../types/session";

export type EvaluationType = Evaluation["errorType"];
export type EvaluationFilter = "all" | EvaluationType;

type Range = { start: number; end: number };

const MIN_SIMILARITY = 0.3;

const normalize = (word: string) =>
  word.toLowerCase().replace(/[^\p{L}\p{N}']/gu, "");

const wordsOf = (text: string) =>
  [...text.matchAll(/\S+/g)]
    .map((match) => ({
      value: normalize(match[0]),
      start: match.index,
      end: match.index + match[0].replace(/[.,!?;:]+$/, "").length,
    }))
    .filter((word) => word.value);

function similarity(a: string, b: string) {
  const wordsA = wordsOf(a).map((w) => w.value);
  const wordsB = wordsOf(b).map((w) => w.value);
  if (wordsA.length + wordsB.length === 0) return 0;

  const remaining = [...wordsB];
  let shared = 0;
  for (const word of wordsA) {
    const index = remaining.indexOf(word);
    if (index === -1) continue;
    remaining.splice(index, 1);
    shared++;
  }
  return (2 * shared) / (wordsA.length + wordsB.length);
}

/**
 * O modelo devolve só a frase corrigida. A original é a frase da transcrição
 * mais parecida com ela; null quando nenhuma é parecida o suficiente.
 */
export function findOriginalSentence(
  transcription: string,
  corrected: string,
): Range | null {
  const sentences = [...transcription.matchAll(/[^\s.!?][^.!?]*[.!?]*/g)].map(
    (match) => ({
      start: match.index,
      end: match.index + match[0].trimEnd().length,
    }),
  );
  const candidates = [...sentences, { start: 0, end: transcription.length }];

  let best: Range | null = null;
  let bestScore = MIN_SIMILARITY;
  for (const range of candidates) {
    const score = similarity(
      transcription.slice(range.start, range.end),
      corrected,
    );
    if (score > bestScore) {
      best = range;
      bestScore = score;
    }
  }
  return best;
}

/** Trecho da frase original que mudou na correção. */
export function findChangedRange(original: string, corrected: string): Range {
  const before = wordsOf(original);
  const after = wordsOf(corrected).map((w) => w.value);
  const shortest = Math.min(before.length, after.length);

  let first = 0;
  while (first < shortest && before[first].value === after[first]) first++;

  let common = 0;
  while (
    common < shortest - first &&
    before[before.length - 1 - common].value ===
      after[after.length - 1 - common]
  ) {
    common++;
  }
  let last = before.length - 1 - common;

  // Só faltava uma palavra: marca as vizinhas de onde ela entraria
  if (last < first) {
    [first, last] = [
      Math.max(0, last),
      Math.min(before.length - 1, Math.max(first, 0)),
    ];
  }

  if (before.length === 0) return { start: 0, end: original.length };
  return { start: before[first].start, end: before[last].end };
}

export function wasEvaluated(segment: Segment): boolean {
  return (
    segment.transcription?.language === "en" &&
    Boolean(segment.transcription.transcription?.trim())
  );
}

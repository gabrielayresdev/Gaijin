import React from "react";
import { useWaveform } from "../../../../hooks/use-waveform";
import type { Evaluation, Segment } from "../../../../types/session";
import {
  findChangedRange,
  findOriginalSentence,
  wasEvaluated,
} from "../../../../utils/evaluation";
import { EvaluationCard } from "../evaluation-card";
import { SegmentAudio } from "../segment-audio";
import {
  Audio,
  Clean,
  CleanLabel,
  Content,
  Highlight,
  Row,
  Time,
  Transcription,
} from "./styles";

type Props = {
  segment: Segment;
  evaluations: Evaluation[];
  startingTime: string;
  playing: boolean;
  currentTime: number;
  onPlay: () => void;
  onSeek: (time: number) => void;
};

const seconds = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

function locate(text: string, evaluation: Evaluation) {
  const sentence = findOriginalSentence(text, evaluation.correctedSentence);
  if (!sentence) return { evaluation, original: null, highlight: null };

  const original = text.slice(sentence.start, sentence.end);
  const changed = findChangedRange(original, evaluation.correctedSentence);
  return {
    evaluation,
    original,
    highlight: {
      start: sentence.start + changed.start,
      end: sentence.start + changed.end,
    },
  };
}

function highlightText(text: string, located: ReturnType<typeof locate>[]) {
  const parts: React.ReactNode[] = [];
  let position = 0;

  const highlights = located
    .flatMap(({ evaluation, highlight }) =>
      highlight ? [{ ...highlight, evaluation }] : [],
    )
    .sort((a, b) => a.start - b.start);

  for (const { start, end, evaluation } of highlights) {
    if (start < position) continue;
    parts.push(
      text.slice(position, start),
      <Highlight key={evaluation.id} $type={evaluation.errorType}>
        {text.slice(start, end)}
      </Highlight>,
    );
    position = end;
  }
  parts.push(text.slice(position));
  return parts;
}

function EvaluationRow({
  segment,
  evaluations,
  startingTime,
  playing,
  currentTime,
  onPlay,
  onSeek,
}: Props) {
  const { peaks, duration: decodedDuration } = useWaveform(segment.path);
  const duration = segment.duration ? segment.duration / 1000 : decodedDuration;
  const text = segment.transcription?.transcription ?? "";
  const located = evaluations.map((evaluation) => locate(text, evaluation));

  return (
    <Row>
      <Audio>
        <Time>
          {startingTime} <span>· {seconds.format(duration)} s</span>
        </Time>
        <SegmentAudio
          peaks={peaks}
          duration={duration}
          playing={playing}
          currentTime={currentTime}
          onPlay={onPlay}
          onSeek={onSeek}
        />
      </Audio>

      {located.length > 0 ? (
        <Content>
          <Transcription>{highlightText(text, located)}</Transcription>
          {located.map(({ evaluation, original }) => (
            <EvaluationCard
              key={evaluation.id}
              evaluation={evaluation}
              original={original}
            />
          ))}
        </Content>
      ) : (
        <Clean>
          {wasEvaluated(segment) ? (
            <CleanLabel $evaluated>✓ Sem problemas</CleanLabel>
          ) : (
            <CleanLabel>— Não analisada</CleanLabel>
          )}
          <p>{text}</p>
        </Clean>
      )}
    </Row>
  );
}

export { EvaluationRow };

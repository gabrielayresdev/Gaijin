import { SegmentAudio } from "../segment-audio";
import type { Segment } from "../../../../types/session";
import { Row, TableItem } from "../segment-list-transcribed/styles";
import { useWaveform } from "../../../../hooks/use-waveform";

type Props = {
  segment: Segment;
  startingTime: string;
  playing: boolean;
  currentTime: number;
  onPlay: () => void;
  onSeek: (time: number) => void;
};

function SegmentRowTranscribed({
  segment,
  startingTime,
  playing,
  currentTime,
  onPlay,
  onSeek,
}: Props) {
  const { peaks, duration: decodedDuration } = useWaveform(segment.path);
  const duration = segment.duration ? segment.duration / 1000 : decodedDuration;

  return (
    <Row>
      <TableItem>{startingTime}</TableItem>
      <TableItem>{segment.transcription?.transcription}</TableItem>
      <SegmentAudio
        peaks={peaks}
        duration={duration}
        playing={playing}
        currentTime={currentTime}
        onPlay={onPlay}
        onSeek={onSeek}
      />
    </Row>
  );
}

export { SegmentRowTranscribed };

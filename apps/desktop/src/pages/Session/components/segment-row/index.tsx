import { useTheme } from "styled-components";
import { Checkbox } from "../../../../components/checkbox";
import { DeleteButton } from "../../../../components/delete-button";
import { PlayButton } from "../../../../components/play-button";
import { AudioScrubber } from "../../../../components/waveform";
import type { Segment } from "../../../../types/session";
import { Row, TableItem } from "../segment-list/styles";
import { useWaveform } from "../../../../hooks/use-waveform";

type Props = {
  segment: Segment;
  startingTime: string;
  checked: boolean;
  playing: boolean;
  currentTime: number;
  onToggle: () => void;
  onPlay: () => void;
  onSeek: (time: number) => void;
};

function SegmentRow({
  segment,
  startingTime,
  checked,
  playing,
  currentTime,
  onToggle,
  onPlay,
  onSeek,
}: Props) {
  const theme = useTheme();
  const { peaks, duration: decodedDuration } = useWaveform(segment.path);
  const duration = segment.duration
    ? segment.duration / 1000
    : decodedDuration;

  return (
    <Row>
      <Checkbox checked={checked} onChange={onToggle} />
      <TableItem>{startingTime}</TableItem>
      <PlayButton playing={playing} onClick={onPlay} />
      <AudioScrubber
        data={peaks}
        currentTime={currentTime}
        duration={duration}
        onSeek={onSeek}
        height={32}
        barWidth={3}
        barGap={3}
        barRadius={0}
        barColor={theme.colors.fg.disabled}
        barOpacity={0.75}
        progressColor={theme.colors.accent.base}
        showHandle={false}
      />
      <TableItem>{duration.toFixed(1)}</TableItem>
      <TableItem>{null}</TableItem>
      <DeleteButton />
    </Row>
  );
}

export { SegmentRow };

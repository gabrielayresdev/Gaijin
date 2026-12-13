import { useTheme } from "styled-components";
import { Checkbox } from "../../../../components/checkbox";
import { DeleteButton } from "../../../../components/delete-button";
import { PlayButton } from "../../../../components/play-button";
import { AudioScrubber } from "../../../../components/waveform";
import type { Segment } from "../../../../types/session";
import { LanguageItem, Row, TableItem } from "../segment-list/styles";
import { useWaveform } from "../../../../hooks/use-waveform";
import { LevelBars } from "../../../../components/level-bars";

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
  const duration = segment.duration ? segment.duration / 1000 : decodedDuration;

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
      <LanguageItem>
        {segment.transcription?.reliability != null && (
          <LevelBars
            value={segment.transcription.reliability}
            label="Confiança do idioma"
            color={
              segment.transcription.reliability > 0.8
                ? theme.palette.spirit[400]
                : undefined
            }
          />
        )}
        <span>{segment.transcription?.language}</span>
        {segment.transcription?.reliability
          ? `${Math.trunc(segment.transcription.reliability * 100)}%`
          : ""}
      </LanguageItem>
      <DeleteButton />
    </Row>
  );
}

export { SegmentRow };

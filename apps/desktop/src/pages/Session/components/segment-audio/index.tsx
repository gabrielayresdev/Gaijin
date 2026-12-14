import { useTheme } from "styled-components";
import { PlayButton } from "../../../../components/play-button";
import { AudioScrubber } from "../../../../components/waveform";

type Props = {
  peaks: number[];
  duration: number;
  playing: boolean;
  currentTime: number;
  onPlay: () => void;
  onSeek: (time: number) => void;
};

// Botão de play + waveform. Renderiza duas células do grid da linha.
function SegmentAudio({
  peaks,
  duration,
  playing,
  currentTime,
  onPlay,
  onSeek,
}: Props) {
  const theme = useTheme();

  return (
    <>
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
    </>
  );
}

export { SegmentAudio };

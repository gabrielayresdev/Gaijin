import type { Session } from "../../../../types/session";
import { Container, Row, TableHead } from "./styles";
import { formatElapsed } from "../../../../utils/session";
import { useAudioPlayer } from "../../hooks/use-audio-player";
import { SegmentRowTranscribed } from "../segment-row-transcribed";

type Props = {
  session: Session;
};

function SegmentListTranscribed({ session }: Props) {
  const player = useAudioPlayer(session.segments);

  return (
    <Container>
      <audio {...player.audioProps} />
      <Row>
        <TableHead>Horário</TableHead>
        <TableHead>Transcrição</TableHead>
        <span />
      </Row>
      {session.segments.map((segment) => (
        <SegmentRowTranscribed
          key={segment.id}
          segment={segment}
          startingTime={formatElapsed(session.startedAt, segment.startedAt)}
          playing={player.isPlaying(segment.id)}
          currentTime={player.timeOf(segment.id)}
          onPlay={() => player.toggle(segment.id)}
          onSeek={(time) => player.seek(segment.id, time)}
        />
      ))}
    </Container>
  );
}

export { SegmentListTranscribed };

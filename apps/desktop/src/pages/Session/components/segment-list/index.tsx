import type { Session } from "../../../../types/session";
import { Container, Row, TableHead } from "./styles";
import { SegmentRow } from "../segment-row";
import { Spinner } from "../../../../components/spinner";
import { formatElapsed } from "../../../../utils/session";
import { useAudioPlayer } from "../../hooks/use-audio-player";
import { useSegmentSelection } from "../../hooks/use-segment-selection";
import { useLanguageDetection } from "../../hooks/use-language-detection";

type Props = {
  session: Session;
};

function SegmentList({ session }: Props) {
  const player = useAudioPlayer(session.segments);
  const selection = useSegmentSelection();
  const { detecting } = useLanguageDetection(session);

  return (
    <Container>
      <audio {...player.audioProps} />
      <Row>
        <span />
        <TableHead>Horário</TableHead>
        <span />
        <span />
        <TableHead>Duração</TableHead>
        <TableHead>
          Idioma Confiança
          {detecting && <Spinner label="Detectando idioma" />}
        </TableHead>
        <span />
      </Row>
      {session.segments.map((segment) => (
        <SegmentRow
          key={segment.id}
          segment={segment}
          startingTime={formatElapsed(session.startedAt, segment.startedAt)}
          checked={selection.isSelected(segment.id)}
          playing={player.isPlaying(segment.id)}
          currentTime={player.timeOf(segment.id)}
          onToggle={() => selection.toggle(segment.id)}
          onPlay={() => player.toggle(segment.id)}
          onSeek={(time) => player.seek(segment.id, time)}
        />
      ))}
    </Container>
  );
}

export { SegmentList };

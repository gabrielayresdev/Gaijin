import type { Evaluation, Session } from "../../../../types/session";
import type { EvaluationFilter } from "../../../../utils/evaluation";
import { formatElapsed } from "../../../../utils/session";
import { useAudioPlayer } from "../../hooks/use-audio-player";
import { EvaluationRow } from "../evaluation-row";
import { Message } from "./styles";

type Props = {
  session: Session;
  evaluations: Evaluation[];
  filter: EvaluationFilter;
  hideClean: boolean;
};

function EvaluationList({ session, evaluations, filter, hideClean }: Props) {
  const player = useAudioPlayer(session.segments);

  const rows = session.segments
    .map((segment) => ({
      segment,
      evaluations: evaluations.filter(
        (e) =>
          e.transcriptionId === segment.transcription?.id &&
          (filter === "all" || e.errorType === filter),
      ),
    }))
    .filter(
      (row) =>
        row.evaluations.length > 0 || (filter === "all" && !hideClean),
    );

  return (
    <div>
      <audio {...player.audioProps} />
      {rows.length === 0 && <Message>Nenhuma fala para mostrar</Message>}
      {rows.map(({ segment, evaluations }) => (
        <EvaluationRow
          key={segment.id}
          segment={segment}
          evaluations={evaluations}
          startingTime={formatElapsed(session.startedAt, segment.startedAt)}
          playing={player.isPlaying(segment.id)}
          currentTime={player.timeOf(segment.id)}
          onPlay={() => player.toggle(segment.id)}
          onSeek={(time) => player.seek(segment.id, time)}
        />
      ))}
    </div>
  );
}

export { EvaluationList };

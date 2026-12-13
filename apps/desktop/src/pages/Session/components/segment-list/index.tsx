import React from "react";
import { useSessions } from "../../../../contexts/sessions-context";
import type { Session } from "../../../../types/session";
import { detectLanguage } from "../../../../services/whisper";
import { Container, Row, TableHead } from "./styles";
import { SegmentRow } from "../segment-row";
import { mediaUrl } from "../../../../utils/media";
import { Spinner } from "../../../../components/spinner";
import { useToast } from "../../../../contexts/toast-context";
import {
  formatElapsed,
  getSessionStatus,
  isFullyClassified,
} from "../../../../utils/session";

type Props = {
  session: Session;
};

function SegmentList({ session }: Props) {
  const { loadSessions } = useSessions();
  const toast = useToast();
  const [selected, setSelected] = React.useState<number[]>([]);
  const [activeId, setActiveId] = React.useState<number | null>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const pendingSeekRef = React.useRef<number | null>(null);
  const recording = getSessionStatus(session).type == "recording";
  const [detectingLanguage, setDetectingLanguage] = React.useState(false);

  const activeSegment = session.segments.find((s) => s.id === activeId);

  React.useEffect(() => {
    if (!isFullyClassified(session) && !recording) {
      setDetectingLanguage(true);
      detectLanguage(session.id)
        .then((data) => {
          if (data.length > 0) {
            loadSessions();
          }
        })
        .catch((error) => {
          console.error(error);
          toast.error("Não foi possível detectar o idioma");
        })
        .finally(() => setDetectingLanguage(false));
    }
  }, [recording]);

  React.useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) audio.play().catch(() => setIsPlaying(false));
    else audio.pause();
  }, [isPlaying, activeId]);

  const activate = (id: number, startAt = 0) => {
    pendingSeekRef.current = startAt;
    setCurrentTime(startAt);
    setActiveId(id);
    setIsPlaying(true);
  };

  const handlePlay = (id: number) => {
    if (id === activeId) setIsPlaying((p) => !p);
    else activate(id);
  };

  const handleSeek = (id: number, time: number) => {
    if (id !== activeId) return activate(id, time);
    if (audioRef.current) audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const toggleSelected = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
  };

  return (
    <Container>
      <audio
        ref={audioRef}
        src={activeSegment ? mediaUrl(activeSegment.path) : undefined}
        onLoadedMetadata={(e) => {
          if (pendingSeekRef.current !== null) {
            e.currentTarget.currentTime = pendingSeekRef.current;
            pendingSeekRef.current = null;
          }
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => setIsPlaying(false)}
      />
      <Row>
        <span />
        <TableHead>Horário</TableHead>
        <span />
        <span />
        <TableHead>Duração</TableHead>
        <TableHead>
          Idioma Confiança
          {detectingLanguage && <Spinner label="Detectando idioma" />}
        </TableHead>
        <span />
      </Row>
      {session.segments.map((segment) => {
        const active = segment.id === activeId;
        return (
          <SegmentRow
            key={segment.id}
            segment={segment}
            startingTime={formatElapsed(session.startedAt, segment.startedAt)}
            checked={selected.includes(segment.id)}
            playing={active && isPlaying}
            currentTime={active ? currentTime : 0}
            onToggle={() => toggleSelected(segment.id)}
            onPlay={() => handlePlay(segment.id)}
            onSeek={(time) => handleSeek(segment.id, time)}
          />
        );
      })}
    </Container>
  );
}
export { SegmentList };

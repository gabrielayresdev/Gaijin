import React from "react";
import type { Session } from "../../../../contexts/sessions-context";
import { Container, Row, TableHead } from "./styles";
import { SegmentRow } from "../segment-row";
import { mediaUrl } from "../segment-row/use-waveform";

type Props = {
  session: Session;
};

// Return '00:00:00'
function getDiff(start: Date, end: Date) {
  const diffInMs = end.getTime() - start.getTime();
  const diffInSeconds = String(Math.floor(diffInMs / 1000)).padStart(2, "0");
  const diffInMinutes = String(Math.floor(diffInMs / (1000 * 60))).padStart(
    2,
    "0",
  );
  const diffInHours = String(Math.floor(diffInMs / (1000 * 60 * 60))).padStart(
    2,
    "0",
  );
  const diffInDays = String(
    Math.floor(diffInMs / (1000 * 60 * 60 * 24)),
  ).padStart(2, "0");

  return `${diffInDays === "00" ? "" : `${diffInDays}:`}${diffInHours}:${diffInMinutes}:${diffInSeconds}`;
}

function SegmentList({ session }: Props) {
  const [selected, setSelected] = React.useState<number[]>([]);
  // Segmento carregado no <audio> (continua carregado quando pausado)
  const [activeId, setActiveId] = React.useState<number | null>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const pendingSeekRef = React.useRef<number | null>(null);

  const activeSegment = session.segments.find((s) => s.id === activeId);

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
        <TableHead>Idioma Confiança</TableHead>
        <span />
      </Row>
      {session.segments.map((segment) => {
        const active = segment.id === activeId;
        return (
          <SegmentRow
            key={segment.id}
            segment={segment}
            startingTime={getDiff(session.startedAt, segment.startedAt)}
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

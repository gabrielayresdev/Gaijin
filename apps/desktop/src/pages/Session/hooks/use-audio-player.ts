import React from "react";
import type { Segment } from "../../../types/session";
import { mediaUrl } from "../../../utils/media";

export function useAudioPlayer(segments: Segment[]) {
  const [activeId, setActiveId] = React.useState<number | null>(null);
  const [playing, setPlaying] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const pendingSeekRef = React.useRef<number | null>(null);

  const activeSegment = segments.find((s) => s.id === activeId);

  React.useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) audio.play().catch(() => setPlaying(false));
    else audio.pause();
  }, [playing, activeId]);

  const activate = (id: number, startAt = 0) => {
    pendingSeekRef.current = startAt;
    setCurrentTime(startAt);
    setActiveId(id);
    setPlaying(true);
  };

  const toggle = (id: number) => {
    if (id === activeId) setPlaying((p) => !p);
    else activate(id);
  };

  const seek = (id: number, time: number) => {
    if (id !== activeId) return activate(id, time);
    if (audioRef.current) audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const audioProps: React.ComponentProps<"audio"> = {
    ref: audioRef,
    src: activeSegment ? mediaUrl(activeSegment.path) : undefined,
    onLoadedMetadata: (e) => {
      if (pendingSeekRef.current !== null) {
        e.currentTarget.currentTime = pendingSeekRef.current;
        pendingSeekRef.current = null;
      }
    },
    onTimeUpdate: (e) => setCurrentTime(e.currentTarget.currentTime),
    onEnded: () => setPlaying(false),
  };

  return {
    audioProps,
    isPlaying: (id: number) => id === activeId && playing,
    timeOf: (id: number) => (id === activeId ? currentTime : 0),
    toggle,
    seek,
  };
}

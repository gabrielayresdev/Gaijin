import React from "react";
import { Checkbox } from "../../../../components/checkbox";
import type { Session } from "../../../../contexts/sessions-context";
import { Container, Row, TableHead, TableItem } from "./styles";
import { DeleteButton } from "../../../../components/delete-button";
import { PlayButton } from "../../../../components/play-button";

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
  const [playing, setPlaying] = React.useState<number | null>(null);
  return (
    <Container>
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
        const startingTime = getDiff(session.startedAt, segment.startedAt);
        const duration = (
          segment.duration ? segment.duration / 1000 : 0
        )?.toFixed(1);
        const checked = selected.includes(segment.id);
        return (
          <Row>
            <Checkbox
              checked={checked}
              onChange={() => {
                if (checked) {
                  setSelected(selected.filter((id) => id != segment.id));
                } else {
                  setSelected([...selected, segment.id]);
                }
              }}
            />
            <TableItem>{startingTime}</TableItem>
            <PlayButton playing={playing === segment.id} onClick={() => {}} />
            <span />
            <TableItem>{duration}</TableItem>
            <TableItem>{null}</TableItem>
            <DeleteButton />
          </Row>
        );
      })}
    </Container>
  );
}
export { SegmentList };

import StopWatch from "../stopwatch";
import { Container, Segments, Separator, Status } from "./styles";

type Props = {
  number_of_segments: number;
};

function Recording({ number_of_segments }: Props) {
  return (
    <Container>
      <Status>Gravando</Status>
      <StopWatch />
      <Separator />
      <Segments>
        <strong>{number_of_segments}</strong> trechos
      </Segments>
      {/* TODO: Implementar detector de áudio */}
    </Container>
  );
}

export { Recording };

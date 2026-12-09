import type { ComponentPropsWithRef } from "react";
import { Container } from "./styles";

type Props = Omit<ComponentPropsWithRef<"button">, "children"> & {
  playing?: boolean;
};

function PlayButton({ playing = false, ...props }: Props) {
  return (
    <Container type="button" {...props}>
      <svg viewBox="0 0 24 24" aria-hidden>
        {playing ? (
          <path className="pause" d="M10 9.5v5M14 9.5v5" />
        ) : (
          <polygon className="play" points="9.5 7.5 17 12 9.5 16.5" />
        )}
      </svg>
    </Container>
  );
}

export { PlayButton };

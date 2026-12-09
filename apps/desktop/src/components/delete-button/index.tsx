import type { ComponentPropsWithRef } from "react";
import { Container } from "./styles";

function DeleteButton(props: ComponentPropsWithRef<"button">) {
  return (
    <Container type="button" {...props}>
      ×
    </Container>
  );
}

export { DeleteButton };

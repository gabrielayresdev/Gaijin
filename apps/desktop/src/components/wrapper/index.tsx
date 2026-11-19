import React from "react";
import { Container } from "./styles";

function Wrapper({ children }: React.PropsWithChildren) {
  return <Container>{children}</Container>;
}

export { Wrapper };

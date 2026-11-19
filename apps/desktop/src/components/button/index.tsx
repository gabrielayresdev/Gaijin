import React from "react";
import { Container } from "./styles";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.PropsWithChildren;

function Button({ children, ...rest }: Props) {
  return <Container {...rest}>{children}</Container>;
}

export { Button };

import React from "react";
import { Container, Label, InputBox, Input, Hint } from "./styles";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
};

function TextField({ label, hint, ...rest }: Props) {
  return (
    <Container>
      <Label>{label}</Label>
      <InputBox>
        <Input {...rest} />
      </InputBox>
      {hint && <Hint>{hint}</Hint>}
    </Container>
  );
}

export { TextField };

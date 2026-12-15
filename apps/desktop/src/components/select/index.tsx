import React from "react";
import { Label } from "../text-field/styles";
import { Container, SelectBox, StyledSelect, Chevron } from "./styles";

type Option = { value: string; label: string };

type Props = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: Option[];
};

function Select({ label, options, ...rest }: Props) {
  return (
    <Container>
      <Label>{label}</Label>
      <SelectBox>
        <StyledSelect {...rest}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </StyledSelect>
        <Chevron />
      </SelectBox>
    </Container>
  );
}

export { Select };

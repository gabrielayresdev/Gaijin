import type { ComponentPropsWithRef } from "react";
import { Wrapper, HiddenInput, Box, Label } from "./styles";

type Props = Omit<ComponentPropsWithRef<"input">, "type" | "size"> & {
  label?: string;
  size?: number;
};
function Checkbox({ label, size = 24, className, ref, ...props }: Props) {
  return (
    <Wrapper className={className} $disabled={props.disabled}>
      <HiddenInput ref={ref} type="checkbox" {...props} />
      <Box $size={size} aria-hidden>
        <svg viewBox="0 0 24 24">
          <polyline points="5 12.5 10 17.5 19 7" />
        </svg>
      </Box>
      {label && <Label>{label}</Label>}
    </Wrapper>
  );
}

export { Checkbox };

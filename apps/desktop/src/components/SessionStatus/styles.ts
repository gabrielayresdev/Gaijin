import styled, { css } from "styled-components";
import type { Status } from "../../types/session";

export const SessionStatus = styled.div<{
  type: Status;
}>`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.mono};
    font-weight: ${theme.typography.weight.heading};
    letter-spacing: ${theme.typography.letterSpacing.caps};
    font-size: ${theme.typography.size.micro};
    padding: 0 7px;

    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;

    text-transform: uppercase;
  `}
  ${({ type, theme }) => {
    switch (type) {
      case "recording":
        return css`
          background-color: ${theme.palette.hanko[500]};
          color: ${theme.palette.bone[50]};
        `;
      case "waiting":
        return css`
          background-color: transparent;
          color: ${theme.colors.fg[1]};

          border: 1px solid ${theme.colors.border.strong};
        `;
      case "transcribed":
        return css`
          background-color: ${theme.palette.brass[400]};
          color: ${theme.palette.night[950]};
        `;
      case "processed":
        return css`
          background-color: ${theme.palette.spirit[400]};
          color: ${theme.palette.night[950]};
        `;
    }
  }}
`;

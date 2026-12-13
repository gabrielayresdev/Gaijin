import styled, { css } from "styled-components";

export const Container = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 0px 30px;

  height: 56px;

  cursor: pointer;

  ${({ theme }) => css`
    font-family: ${theme.typography.family.mono};
    font-weight: ${theme.typography.weight.heading};
    font-size: ${theme.typography.size.label};
    letter-spacing: ${theme.typography.letterSpacing.label};
    text-transform: uppercase;

    color: ${theme.palette.night[950]};
    background-color: ${theme.palette.brass[400]};
    border-radius: ${theme.radius.sm};
    border: 1px solid ${theme.palette.brass[400]};

    &:hover:not(:disabled) {
      background-color: ${theme.palette.brass[300]};
      box-shadow:
        0 0 0 1px var(--brass-400),
        0 0 24px rgba(201, 163, 90, 0.28);
    }

    &:active:not(:disabled) {
      background-color: ${theme.palette.brass[500]};
      transform: translateY(1px);
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  `}

  transition: all 0.2s ease-in-out;
`;

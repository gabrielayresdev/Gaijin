import styled, { css } from "styled-components";
import type { EvaluationType } from "../../../../utils/evaluation";

export const Row = styled.div`
  display: grid;
  grid-template-columns: 184px minmax(0, 1fr);
  align-items: center;
  gap: 24px;
  padding: 16px 32px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.hair};
`;

export const Audio = styled.div`
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr);
  align-items: center;
  gap: 4px 10px;

  > button {
    grid-area: 1 / 1 / 3 / 2;
  }
`;

export const Time = styled.p`
  ${({ theme }) => css`
    grid-area: 1 / 2;
    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.label};
    color: ${theme.colors.fg[1]};
    white-space: nowrap;

    span {
      color: ${theme.colors.fg[3]};
    }
  `}
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const Transcription = styled.p`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.body};
    font-size: ${theme.typography.size.h4};
    line-height: 1.5;
    color: ${theme.colors.fg[1]};
  `}
`;

export const Highlight = styled.mark<{ $type: EvaluationType }>`
  ${({ theme, $type }) => {
    const color =
      $type === "grammar"
        ? theme.palette.hanko[300]
        : theme.palette.sodium[300];
    return css`
      padding: 2px;
      color: inherit;
      background: ${color}2e;
      border-bottom: 2px solid ${color};
    `;
  }}
`;

export const Clean = styled.div`
  ${({ theme }) => css`
    display: flex;
    align-items: baseline;
    gap: 18px;
    font-family: ${theme.typography.family.body};
    font-size: ${theme.typography.size.body};
    line-height: 1.5;
    color: ${theme.colors.fg[2]};
  `}
`;

export const CleanLabel = styled.span<{ $evaluated?: boolean }>`
  ${({ theme, $evaluated }) => css`
    flex-shrink: 0;
    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.micro};
    letter-spacing: ${theme.typography.letterSpacing.caps};
    text-transform: uppercase;
    color: ${$evaluated ? theme.palette.spirit[300] : theme.colors.fg[3]};
  `}
`;

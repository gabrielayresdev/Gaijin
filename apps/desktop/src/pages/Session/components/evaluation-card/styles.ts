import styled, { css } from "styled-components";
import type { EvaluationType } from "../../../../utils/evaluation";

export const Container = styled.article`
  ${({ theme }) => css`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    max-width: 560px;
    padding: 16px;
    background: ${theme.colors.surface[1]};
    border: 1px solid ${theme.colors.border.hair};
    font-family: ${theme.typography.family.body};
    line-height: 1.5;
  `}
`;

export const TypeLabel = styled.p<{ $type: EvaluationType }>`
  ${({ theme, $type }) => css`
    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.micro};
    font-weight: ${theme.typography.weight.heading};
    letter-spacing: ${theme.typography.letterSpacing.caps};
    text-transform: uppercase;
    color: ${$type === "grammar"
      ? theme.palette.hanko[300]
      : theme.palette.sodium[300]};
  `}
`;

export const Correction = styled.div`
  display: flex;
  align-items: baseline;
  gap: 12px;
  font-size: ${({ theme }) => theme.typography.size.body};
`;

export const Original = styled.del`
  color: ${({ theme }) => theme.colors.fg[3]};
  text-decoration: line-through;
`;

export const Arrow = styled.span`
  color: ${({ theme }) => theme.colors.fg[2]};
`;

export const Corrected = styled.p`
  ${({ theme }) => css`
    font-weight: ${theme.typography.weight.strong};
    color: ${theme.colors.fg[1]};
  `}
`;

export const Feedback = styled.p`
  ${({ theme }) => css`
    font-size: ${theme.typography.size.bodySm};
    font-style: italic;
    color: ${theme.colors.fg[2]};
  `}
`;

export const Action = styled.button`
  ${({ theme }) => css`
    padding: 0;
    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.micro};
    font-weight: ${theme.typography.weight.heading};
    letter-spacing: ${theme.typography.letterSpacing.caps};
    text-transform: uppercase;
    color: ${theme.colors.fg[2]};
    background: none;
    border: none;
    cursor: pointer;

    &:hover {
      color: ${theme.colors.accent.hover};
    }

    &:focus-visible {
      outline: 2px solid ${theme.colors.border.focus};
      outline-offset: 4px;
    }
  `}
`;

import styled, { css } from "styled-components";
import type { EvaluationType } from "../../../../utils/evaluation";

export const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 28px 32px 22px;
  overflow: hidden;

  border-bottom: 1px solid ${({ theme }) => theme.colors.border.hair};
`;

export const TitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  position: relative;

  h1 {
    text-transform: uppercase;
  }
`;

export const TitleBackground = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.kanji};
    font-size: 96px;
    font-weight: ${theme.typography.weight.display};
    line-height: 1;
    color: ${theme.colors.fg[1]};
    opacity: 0.06;
    white-space: nowrap;
    pointer-events: none;

    position: absolute;
    top: -8px;
    right: -88px;

    &::before {
      content: "復習";
    }
  `}
`;

export const WhiteOverline = styled.span`
  color: ${({ theme }) => theme.colors.fg[3]};
`;

export const Subtitle = styled.p`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.body};
    font-size: ${theme.typography.size.bodySm};
    font-style: italic;
    color: ${theme.colors.fg[2]};
  `}
`;

export const Stats = styled.dl`
  ${({ theme }) => css`
    display: flex;
    flex-shrink: 0;
    position: relative;
    background: ${theme.colors.surface[1]};
    border: 1px solid ${theme.colors.border[1]};
  `}
`;

export const Stat = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 18px;

  & + & {
    border-left: 1px solid ${({ theme }) => theme.colors.border.hair};
  }
`;

export const StatLabel = styled.dt`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.micro};
    letter-spacing: ${theme.typography.letterSpacing.caps};
    text-transform: uppercase;
    color: ${theme.colors.fg[3]};
  `}
`;

export const StatValue = styled.dd<{ $tone?: "success" | EvaluationType }>`
  ${({ theme, $tone }) => css`
    font-family: ${theme.typography.family.display};
    font-size: 34px;
    font-weight: ${theme.typography.weight.display};
    line-height: ${theme.typography.lineHeight.tight};
    color: ${$tone
      ? {
          success: theme.palette.spirit[300],
          grammar: theme.palette.hanko[300],
          unnatural: theme.palette.sodium[300],
        }[$tone]
      : theme.colors.fg[1]};
  `}
`;

export const Progress = styled.div<{ $value: number }>`
  ${({ theme, $value }) => css`
    height: 2px;
    background: linear-gradient(
      to right,
      ${theme.palette.spirit[300]} ${$value}%,
      ${theme.colors.border[1]} ${$value}%
    );
  `}
`;

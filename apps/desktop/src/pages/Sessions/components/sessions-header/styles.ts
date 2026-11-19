import styled, { css } from "styled-components";

export const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 28px 32px 22px;

  border-bottom: 1px solid ${({ theme }) => theme.colors.border.hair};
`;

export const TitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  position: relative;
`;

export const TitleBackground = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.kanji};
    font-size: 84px;
    font-weight: ${theme.typography.weight.display};
    line-height: 1;

    color: ${theme.colors.fg[1]};
    opacity: 0.04;
    text-wrap: nowrap;

    position: absolute;
    top: -22px;
    left: -6px;
    z-index: 0;

    &::before {
      content: "記録";
    }
  `}
`;

export const TitleOverline = styled.p`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.micro};
    letter-spacing: ${theme.typography.letterSpacing.label};
    text-transform: uppercase;
    color: ${theme.colors.accent.base};
  `}
`;

export const Title = styled.h1`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.display};
    font-size: 44px;
    font-weight: ${theme.typography.weight.display};
    line-height: ${theme.typography.lineHeight.tight};
    color: ${theme.colors.fg[1]};
  `}
`;

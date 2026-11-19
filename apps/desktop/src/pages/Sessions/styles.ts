import styled, { css } from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  background-color: ${({ theme }) => theme.colors.bg.page};
`;

export const NoContentBackground = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.kanji};
    font-size: 360px;
    font-weight: ${theme.typography.weight.display};
    line-height: 1;

    color: ${theme.colors.fg[1]};
    opacity: 0.04;

    position: absolute;
    z-index: 0;

    &::before {
      content: "静";
      display: block;
    }
  `}
`;

export const NoContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;

  text-align: center;

  z-index: 10;
`;

export const NoContentOverline = styled.p`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.micro};
    letter-spacing: ${theme.typography.letterSpacing.label};

    text-transform: uppercase;
    color: ${theme.colors.fg[3]};
  `}
`;

export const NoContentTitle = styled.h2`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.display};
    font-size: ${theme.typography.size.h2};
    font-weight: ${theme.typography.weight.display};
    line-height: 0.95;

    color: ${theme.colors.fg[1]};
  `}
`;

export const NoContentDescription = styled.p`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.body};
    font-size: ${theme.typography.size.body};
    line-height: ${theme.typography.lineHeight.body};

    color: ${theme.colors.fg[2]};
  `}
`;

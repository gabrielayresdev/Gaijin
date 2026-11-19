import styled, { css } from "styled-components";

export const Container = styled.h1`
  ${({ theme }) => css`
    color: ${theme.colors.fg[1]};
    font-family: ${theme.typography.family.display};
    font-size: 22px;
    font-weight: ${theme.typography.weight.display};
    letter-spacing: 0.12em;
    text-transform: uppercase;

    padding: 24px 20px 28px;
  `}
`;

export const LogoKanji = styled.span`
  ${({ theme }) => css`
    color: ${theme.colors.danger};
    font-size: 17.6px;
    font-family: ${theme.typography.family.kanji};
  `}
`;

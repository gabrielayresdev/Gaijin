import styled, { css } from "styled-components";

export const TitleOverline = styled.p`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.micro};
    letter-spacing: ${theme.typography.letterSpacing.label};
    text-transform: uppercase;
    color: ${theme.colors.accent.base};
  `}
`;

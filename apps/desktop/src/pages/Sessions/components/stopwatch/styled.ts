import styled, { css } from "styled-components";

export const Container = styled.div`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.mono};
    font-size: 22px;
    color: ${theme.colors.fg[1]};
    letter-spacing: ${theme.typography.letterSpacing.label};
  `}
`;

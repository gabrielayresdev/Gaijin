import styled, { css } from "styled-components";

export const PageTitle = styled.h1`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.display};
    font-size: 44px;
    font-weight: ${theme.typography.weight.display};
    line-height: ${theme.typography.lineHeight.tight};
    color: ${theme.colors.fg[1]};
  `}
`;

import styled, { css } from "styled-components";

export const Message = styled.p`
  ${({ theme }) => css`
    padding: 32px;
    font-family: ${theme.typography.family.body};
    font-size: ${theme.typography.size.body};
    font-style: italic;
    color: ${theme.colors.fg[3]};
  `}
`;

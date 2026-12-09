import styled, { css } from "styled-components";

export const Container = styled.button`
  ${({ theme }) => css`
    width: 32px;
    height: 32px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border-radius: ${theme.radius.sm};
    cursor: pointer;
    color: ${theme.colors.fg[1]};
    background: transparent;
    border: 1px solid ${theme.colors.border[1]};
    transition: all 0.15s ease-out;

    &:hover {
      color: ${theme.colors.accent.base};
      border-color: ${theme.colors.accent.base};
    }
  `}
`;

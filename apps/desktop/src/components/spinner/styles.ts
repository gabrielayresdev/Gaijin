import styled, { css, keyframes } from "styled-components";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const Container = styled.span<{ $size: number }>`
  ${({ theme, $size }) => css`
    display: inline-block;
    flex-shrink: 0;
    width: ${$size}px;
    height: ${$size}px;
    border: 2px solid ${theme.colors.border.hair};
    border-top-color: ${theme.colors.accent.base};
    border-radius: ${theme.radius.pill};
    animation: ${spin} 0.8s linear infinite;
  `}
`;

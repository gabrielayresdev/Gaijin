import styled, { css } from "styled-components";

export const Wrapper = styled.label<{ $disabled?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  cursor: ${({ $disabled }) => ($disabled ? "not-allowed" : "pointer")};
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};
  user-select: none;
`;

export const HiddenInput = styled.input`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`;

export const Box = styled.span<{ $size: number }>`
  ${({ theme, $size }) => css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: ${$size}px;
    height: ${$size}px;
    border: 2px solid ${theme.colors.border.strong};
    border-radius: ${theme.radius.md};
    background: transparent;
    transition:
      background 0.15s ease,
      border-color 0.15s ease;

    svg {
      width: 75%;
      height: 75%;
      fill: none;
      stroke: ${theme.colors.fg.onAccent};
      stroke-width: 3;
      stroke-linecap: round;
      stroke-linejoin: round;
      opacity: 0;
      transform: scale(0.6);
      transition:
        opacity 0.15s ease,
        transform 0.15s ease;
    }

    ${Wrapper}:hover & {
      border-color: ${theme.colors.fg[3]};
    }

    ${HiddenInput}:checked + & {
      background: ${theme.colors.accent.base};
      border-color: ${theme.colors.accent.base};
    }

    ${Wrapper}:hover ${HiddenInput}:checked + & {
      background: ${theme.colors.accent.hover};
      border-color: ${theme.colors.accent.hover};
    }

    ${HiddenInput}:checked + & svg {
      opacity: 1;
      transform: scale(1);
    }

    ${HiddenInput}:focus-visible + & {
      outline: 2px solid ${theme.colors.border.focus};
      outline-offset: 2px;
    }
  `}
`;

export const Label = styled.span`
  ${({ theme }) => css`
    color: ${theme.colors.fg[1]};
    font-family: ${theme.typography.family.body};
    font-size: ${theme.typography.size.bodySm};
    line-height: ${theme.typography.lineHeight.label};
  `}
`;

import styled, { css } from "styled-components";

export const Container = styled.label`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const SelectBox = styled.span`
  position: relative;
  display: flex;
`;

export const StyledSelect = styled.select`
  ${({ theme }) => css`
    appearance: none;
    width: 100%;
    height: 44px;
    padding: 0 40px 0 14px;

    background-color: ${theme.colors.bg.sunken};
    color: ${theme.colors.fg[1]};
    border: 1px solid transparent;
    border-bottom-color: ${theme.colors.border[1]};
    border-radius: 0;
    outline: 0;

    font-family: ${theme.typography.family.body};
    font-size: ${theme.typography.size.body};
    cursor: pointer;

    &:focus {
      border-bottom-color: ${theme.colors.border.focus};
    }

    option {
      background-color: ${theme.colors.surface[2]};
    }
  `}
`;

export const Chevron = styled.span`
  ${({ theme }) => css`
    position: absolute;
    right: 14px;
    top: 50%;
    width: 7px;
    height: 7px;
    margin-top: -6px;

    border-right: 1px solid ${theme.colors.accent.base};
    border-bottom: 1px solid ${theme.colors.accent.base};
    transform: rotate(45deg);
    pointer-events: none;
  `}
`;

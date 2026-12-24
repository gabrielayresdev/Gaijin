import styled, { css } from "styled-components";
import { HiddenInput } from "../../../../components/checkbox/styles";

export const Container = styled.div`
  ${({ theme }) => css`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px 24px;
    padding: 18px 32px;
    background: ${theme.colors.bg.sunken};
    border-bottom: 1px solid ${theme.colors.border.hair};
  `}
`;

export const FilterLabel = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.micro};
    letter-spacing: ${theme.typography.letterSpacing.label};
    text-transform: uppercase;
    color: ${theme.colors.fg[3]};
  `}
`;

export const Chips = styled.div`
  display: flex;
  gap: 10px;
`;

export const Chip = styled.button`
  ${({ theme }) => css`
    padding: 6px 12px;
    font-family: ${theme.typography.family.body};
    font-size: ${theme.typography.size.bodySm};
    font-style: italic;
    color: ${theme.colors.fg[2]};
    background: transparent;
    border: 1px solid ${theme.colors.border[1]};
    border-radius: ${theme.radius.pill};
    cursor: pointer;
    transition: all 0.15s ease-out;

    &:hover {
      border-color: ${theme.colors.border.strong};
    }

    &:focus-visible {
      outline: 2px solid ${theme.colors.border.focus};
      outline-offset: 2px;
    }

    &[aria-pressed="true"] {
      color: ${theme.colors.fg.onPaper};
      background: ${theme.colors.surface.paper};
      border-color: ${theme.colors.surface.paper};
    }
  `}
`;

export const SwitchLabel = styled.label`
  ${({ theme }) => css`
    display: inline-flex;
    align-items: center;
    gap: 12px;
    margin-left: auto;
    position: relative;
    font-family: ${theme.typography.family.body};
    font-size: ${theme.typography.size.body};
    color: ${theme.colors.fg[1]};
    cursor: pointer;
    user-select: none;
  `}
`;

export const SwitchInput = styled(HiddenInput)``;

export const Switch = styled.span`
  ${({ theme }) => css`
    width: 44px;
    height: 22px;
    box-sizing: border-box;
    padding: 3px;
    border: 1px solid ${theme.colors.border.strong};

    &::before {
      content: "";
      display: block;
      width: 14px;
      height: 14px;
      background: ${theme.colors.fg[3]};
      transition: all 0.15s ease-out;
    }

    ${SwitchInput}:checked + & {
      border-color: ${theme.colors.accent.base};
    }

    ${SwitchInput}:checked + &::before {
      background: ${theme.colors.accent.base};
      transform: translateX(22px);
    }

    ${SwitchInput}:focus-visible + & {
      outline: 2px solid ${theme.colors.border.focus};
      outline-offset: 2px;
    }
  `}
`;

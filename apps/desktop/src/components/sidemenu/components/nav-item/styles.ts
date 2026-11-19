import styled, { css } from "styled-components";
import { NavLink } from "react-router";

export const Container = styled(NavLink)`
  ${({ theme }) => css`
    all: unset;
    font-size: 0.75rem;
    letter-spacing: ${theme.typography.letterSpacing.caps};
    text-transform: uppercase;
    font-family: ${theme.typography.family.mono};
    padding: 11px 20px;

    color: ${theme.colors.fg[2]};

    border-left: 2px solid transparent;

    cursor: pointer;
    transition: all 0.2s ease-in-out;

    &.active {
      border-left: 2px solid ${theme.colors.border.brass};
    }

    &.active,
    &:hover {
      color: ${theme.colors.fg[1]};
      background-color: ${theme.colors.surface[1]};
    }
  `}
`;

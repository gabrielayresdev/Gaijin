import styled, { css } from "styled-components";
import { NavLink } from "react-router";

export const Container = styled.nav`
  display: flex;
  flex-direction: column;
  padding: 28px 0;
  border-right: 1px solid ${({ theme }) => theme.colors.border.hair};
`;

export const Heading = styled.span`
  ${({ theme }) => css`
    padding: 0 16px 14px;
    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.micro};
    letter-spacing: ${theme.typography.letterSpacing.label};
    text-transform: uppercase;
    color: ${theme.colors.fg[3]};
  `}
`;

export const Index = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.micro};
    color: ${theme.colors.fg[3]};
  `}
`;

const itemBase = css`
  ${({ theme }) => css`
    display: flex;
    gap: 12px;
    align-items: baseline;
    padding: 9px 16px;

    border-left: 2px solid transparent;
    font-family: ${theme.typography.family.body};
    font-size: ${theme.typography.size.bodySm};
  `}
`;

export const MenuLink = styled(NavLink)`
  ${itemBase}

  ${({ theme }) => css`
    color: ${theme.colors.fg[2]};
    text-decoration: none;
    cursor: pointer;
    transition: all 0.2s ease-in-out;

    &.active {
      border-left-color: ${theme.colors.border.brass};
    }

    &.active,
    &:hover {
      color: ${theme.colors.fg[1]};
      background-color: ${theme.colors.surface[1]};
    }
  `}
`;

export const MenuItemDisabled = styled.div`
  ${itemBase}

  ${({ theme }) => css`
    color: ${theme.colors.fg.disabled};
    cursor: not-allowed;

    ${Index} {
      color: ${theme.colors.fg.disabled};
    }
  `}
`;

import styled, { css } from "styled-components";

export const Container = styled.label`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Label = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.micro};
    letter-spacing: ${theme.typography.letterSpacing.label};
    text-transform: uppercase;
    color: ${theme.colors.fg[3]};
  `}
`;

export const InputBox = styled.span`
  ${({ theme }) => css`
    display: flex;
    align-items: center;
    gap: 10px;
    height: 44px;
    padding: 0 14px;

    background-color: ${theme.colors.bg.sunken};
    border: 1px solid transparent;
    border-bottom-color: ${theme.colors.border[1]};

    transition: all 0.2s ease-in-out;

    &:focus-within {
      border-bottom-color: ${theme.colors.border.focus};
    }

    &:has(input:disabled) {
      opacity: 0.5;
    }
  `}
`;

export const Input = styled.input`
  ${({ theme }) => css`
    flex: 1;
    min-width: 0;

    background: transparent;
    border: 0;
    outline: 0;

    color: ${theme.colors.fg[1]};
    font-family: ${theme.typography.family.body};
    font-size: ${theme.typography.size.body};

    &::placeholder {
      color: ${theme.colors.fg.disabled};
    }
  `}
`;

export const Hint = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.body};
    font-style: italic;
    font-size: ${theme.typography.size.bodySm};
    color: ${theme.colors.fg[3]};
  `}
`;

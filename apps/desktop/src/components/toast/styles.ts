import styled, { css, keyframes } from "styled-components";
import * as RadixToast from "@radix-ui/react-toast";

const slideIn = keyframes`
  from { transform: translateX(calc(100% + 24px)); }
  to { transform: translateX(0); }
`;

const fadeOut = keyframes`
  from { opacity: 1; }
  to { opacity: 0; }
`;

const swipeOut = keyframes`
  from { transform: translateX(var(--radix-toast-swipe-end-x)); }
  to { transform: translateX(calc(100% + 24px)); }
`;

export const Viewport = styled(RadixToast.Viewport)`
  ${({ theme }) => css`
    position: fixed;
    bottom: 0;
    right: 0;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    gap: ${theme.space[3]};
    width: 420px;
    max-width: 100vw;
    margin: 0;
    padding: ${theme.space[5]};
    list-style: none;
    outline: none;
  `}
`;

export const Root = styled(RadixToast.Root)`
  ${({ theme }) => css`
    display: flex;
    align-items: flex-start;
    gap: ${theme.space[3]};
    padding: ${theme.space[4]};
    background: ${theme.colors.surface[1]};
    border: 1px solid ${theme.colors.border[1]};
    border-radius: ${theme.radius.sm};

    &[data-state="open"] {
      animation: ${slideIn} 150ms ease-out;
    }
    &[data-state="closed"] {
      animation: ${fadeOut} 100ms ease-in;
    }
    &[data-swipe="move"] {
      transform: translateX(var(--radix-toast-swipe-move-x));
    }
    &[data-swipe="cancel"] {
      transform: translateX(0);
      transition: transform 200ms ease-out;
    }
    &[data-swipe="end"] {
      animation: ${swipeOut} 100ms ease-out;
    }
  `}
`;

export const Icon = styled.span<{ $variant: "error" | "success" }>`
  ${({ theme, $variant }) => css`
    flex-shrink: 0;
    width: 8px;
    height: 8px;
    /* alinha o ponto com a primeira linha do título */
    margin-top: 5px;
    border-radius: ${theme.radius.pill};
    background: ${$variant === "error"
      ? theme.colors.danger
      : theme.colors.success};
  `}
`;

export const Content = styled.div`
  ${({ theme }) => css`
    display: flex;
    flex-direction: column;
    gap: ${theme.space[2]};
    min-width: 0;
  `}
`;

export const Title = styled(RadixToast.Title)`
  ${({ theme }) => css`
    color: ${theme.colors.fg[1]};
    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.label};
    font-weight: ${theme.typography.weight.heading};
    line-height: ${theme.typography.lineHeight.label};
    letter-spacing: ${theme.typography.letterSpacing.label};
    text-transform: uppercase;
  `}
`;

export const Description = styled(RadixToast.Description)`
  ${({ theme }) => css`
    color: ${theme.colors.fg[2]};
    font-family: ${theme.typography.family.body};
    font-size: ${theme.typography.size.bodySm};
    line-height: ${theme.typography.lineHeight.label};
  `}
`;

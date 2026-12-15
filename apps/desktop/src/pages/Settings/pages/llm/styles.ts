import styled, { css } from "styled-components";

export const Container = styled.section`
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 780px;
`;

export const Title = styled.h2`
  ${({ theme }) => css`
    margin-top: 6px;
    font-family: ${theme.typography.family.display};
    font-weight: ${theme.typography.weight.display};
    font-size: 32px;
    line-height: 1;
    text-transform: uppercase;
    color: ${theme.colors.fg[1]};
  `}
`;

export const ProviderGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
`;

export const ProviderDescription = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.body};
    font-size: 12px;
    color: ${theme.colors.fg[3]};
  `}
`;

export const ProviderCard = styled.button<{ $active: boolean }>`
  ${({ theme, $active }) => css`
    all: unset;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 12px 14px;
    cursor: pointer;

    color: ${theme.colors.fg[1]};
    border: 1px solid ${$active ? theme.colors.accent.base : theme.colors.border[1]};
    background-color: ${$active ? theme.colors.surface[2] : "transparent"};
    box-shadow: ${$active
      ? `0 0 0 1px ${theme.colors.accent.base}, 0 0 24px rgba(201, 163, 90, 0.28)`
      : "none"};

    transition: all 0.2s ease-in-out;

    &:hover:not(:disabled) {
      border-color: ${$active ? theme.colors.accent.base : theme.colors.border.strong};
    }

    &:disabled {
      cursor: not-allowed;
      color: ${theme.colors.fg.disabled};
      border-color: ${theme.colors.border.hair};

      ${ProviderDescription} {
        color: ${theme.colors.fg.disabled};
      }
    }

    &:focus-visible {
      outline: 1px solid ${theme.colors.border.focus};
      outline-offset: 2px;
    }
  `}
`;

export const ProviderName = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.body};
    font-weight: ${theme.typography.weight.strong};
    font-size: ${theme.typography.size.bodySm};
  `}
`;

export const Fields = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 240px;
  gap: 16px;
  align-items: start;
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const OutlineButton = styled.button`
  ${({ theme }) => css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    height: 44px;
    padding: 0 22px;

    font-family: ${theme.typography.family.mono};
    font-weight: ${theme.typography.weight.heading};
    font-size: 12px;
    letter-spacing: ${theme.typography.letterSpacing.label};
    text-transform: uppercase;
    line-height: 1;

    color: ${theme.colors.fg[1]};
    background: transparent;
    border: 1px solid ${theme.colors.border.strong};
    border-radius: ${theme.radius.sm};
    cursor: pointer;

    transition: all 0.2s ease-in-out;

    &:hover:not(:disabled) {
      background-color: ${theme.colors.surface[1]};
      border-color: ${theme.colors.accent.base};
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  `}
`;

export const InfoGrid = styled.div`
  ${({ theme }) => css`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1px;
    background-color: ${theme.colors.border.hair};
    border: 1px solid ${theme.colors.border.hair};
  `}
`;

export const InfoCell = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 18px;
  background-color: ${({ theme }) => theme.colors.surface[1]};
`;

export const InfoLabel = styled.span<{ $tone?: "ok" }>`
  ${({ theme, $tone }) => css`
    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.micro};
    letter-spacing: ${theme.typography.letterSpacing.label};
    text-transform: uppercase;
    color: ${$tone === "ok" ? theme.colors.success : theme.colors.fg[3]};
  `}
`;

export const InfoText = styled.span<{ $muted?: boolean }>`
  ${({ theme, $muted }) => css`
    font-family: ${theme.typography.family.body};
    font-size: ${$muted ? "14px" : theme.typography.size.bodySm};
    line-height: 1.5;
    color: ${$muted ? theme.colors.fg[3] : theme.colors.fg[2]};
  `}
`;

export const CostValue = styled.span`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.display};
    font-weight: ${theme.typography.weight.display};
    font-size: 28px;
    line-height: 1;
    color: ${theme.colors.fg[1]};
  `}
`;

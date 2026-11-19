import styled, { css } from "styled-components";

export const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;

  height: 56px;
  padding: 0 18px;
  background-color: ${({ theme }) => theme.colors.surface[1]};
  border: 1px solid
    color-mix(
      in oklab,
      ${({ theme }) => theme.palette.hanko[400]} 55%,
      transparent
    );

  line-height: 1.6;
`;

export const Status = styled.span`
  ${({ theme }) => css`
    position: relative;
    padding-left: 16px;

    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.micro};
    color: ${theme.palette.hanko[300]};
    letter-spacing: ${theme.typography.letterSpacing.label};
    text-transform: uppercase;

    /* Resolve alinhamento do símbolo de gravando com o texto */
    text-box: trim-both cap alphabetic;

    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 50%;
      translate: 0 -50%;
      width: 8px;
      aspect-ratio: 1;
      border-radius: 50%;
      background-color: ${theme.palette.hanko[300]};
    }
  `}
`;

export const Separator = styled.div`
  width: 1px;
  height: 24px;
  background-color: ${({ theme }) => theme.colors.border[1]};
`;

export const Segments = styled.div`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.body};
    font-size: ${theme.typography.size.bodySm};
    color: ${theme.colors.fg[2]};
  `}
`;

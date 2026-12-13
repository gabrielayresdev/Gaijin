import styled, { css } from "styled-components";

export const Container = styled.span`
  display: inline-flex;
  align-items: flex-end;
  gap: 2px;
  height: 14px;
`;

export const Bar = styled.span<{
  $active: boolean;
  $height: number;
  $color?: string;
}>`
  ${({ theme, $active, $height, $color }) => css`
    width: 5px;
    height: ${$height}%;
    background-color: ${
      $active ? ($color ?? theme.colors.accent.base) : theme.colors.fg.disabled
    };
  `}
`;

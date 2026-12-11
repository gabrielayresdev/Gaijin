// Estilos do componente adaptado da ElevenLabs UI (https://github.com/elevenlabs/ui).
import styled, { css } from "styled-components";

export const Container = styled.div<{ $centered?: boolean; $interactive?: boolean }>`
  position: relative;
  color: ${({ theme }) => theme.colors.fg[1]};

  ${({ $centered }) =>
    $centered &&
    css`
      display: flex;
      align-items: center;
    `}

  ${({ $interactive }) =>
    $interactive &&
    css`
      cursor: pointer;
    `}
`;

export const ScrubberContainer = styled(Container)`
  cursor: pointer;
  user-select: none;
`;

export const Canvas = styled.canvas`
  display: block;
  width: 100%;
  height: 100%;
`;

export const Handle = styled.div`
  position: absolute;
  top: 50%;
  width: 16px;
  height: 16px;
  transform: translate(-50%, -50%);
  border-radius: 9999px;
  border: 2px solid ${({ theme }) => theme.colors.bg.page};
  background: ${({ theme }) => theme.colors.accent.base};
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
  pointer-events: none;
`;

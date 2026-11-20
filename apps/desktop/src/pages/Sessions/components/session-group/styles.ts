import styled, { css } from "styled-components";
type Status = "recording" | "waiting" | "processed" | "failed" | "processing";

export const SessionDate = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 16px 32px 8px;

  ${({ theme }) => css`
    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.micro};
    letter-spacing: ${theme.typography.letterSpacing.label};
    color: ${theme.colors.fg[3]};

    text-transform: uppercase;
  `}

  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background-color: ${({ theme }) => theme.colors.border.hair};
  }
`;

export const SessionRow = styled.div`
  display: grid;
  //grid-template-columns: 20px minmax(0, 0.65fr) minmax(0, 3fr) minmax(0, 1.7fr) minmax(0, 2.3fr) minmax(0, 1.4fr) 32px;
  grid-template-columns:
    minmax(0, 0.65fr) 240px minmax(0, 1.7fr)
    minmax(0, 2.3fr) minmax(0, 1.4fr);
  align-items: center;
  gap: 16px;

  padding: 12px 32px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.hair};

  ${({ theme }) => css`
    color: ${theme.colors.fg[1]};
    font-family: ${theme.typography.family.body};
  `}
`;

export const SessionHour = styled.div`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.mono};
    font-size: 16px;
  `}
`;

export const SessionInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;

  ${({ theme }) => css`
    font-size: ${theme.typography.size.bodySm};

    span {
      font-size: ${theme.typography.size.label};
      font-style: italic;
      color: ${theme.palette.sodium[300]};
    }
  `}
`;

export const SessionStatus = styled.div<{
  type: Status;
}>`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.mono};
    font-weight: ${theme.typography.weight.heading};
    letter-spacing: ${theme.typography.letterSpacing.caps};
    font-size: ${theme.typography.size.micro};
    padding: 0 7px;

    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;

    text-transform: uppercase;
  `}
  ${({ type, theme }) => {
    switch (type) {
      case "recording":
        return css`
          background-color: ${theme.palette.hanko[500]};
          color: ${theme.palette.bone[50]};
        `;
      case "waiting":
        return css`
          background-color: transparent;
          color: ${theme.colors.fg[1]};

          border: 1px solid ${theme.colors.border.strong};
        `;
    }
  }}
`;

export const SessionRecordingData = styled.div`
  ${({ theme }) => css`
    font-size: ${theme.typography.size.micro};
    color: ${theme.colors.fg[3]};
    font-style: italic;
  `}
`;

export const SessionButton = styled.button<{ type: Status }>`
  ${({ theme }) => css`
    all: unset;
    font-family: ${theme.typography.family.mono};
    font-weight: ${theme.typography.weight.heading};
    letter-spacing: ${theme.typography.letterSpacing.label};
    font-size: ${theme.typography.size.micro};
    padding: 0 14px;

    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;

    height: 32px;

    text-transform: uppercase;
    cursor: pointer;

    transition: all 0.2s ease-in-out;
  `}
  ${({ type, theme }) => {
    switch (type) {
      case "recording":
      case "processing":
      case "failed":
        return css`
          background-color: transparent;
          color: ${theme.colors.fg[1]};

          border: 1px solid ${theme.colors.border.strong};

          &:hover {
            background-color: #e8e2c90f;
            border-color: ${theme.palette.bone[100]};
          }

          &:active {
            background-color: #e8e2c91a;
            border-color: ${theme.palette.bone[100]};
            transform: translateY(1px);
          }
        `;
      case "waiting":
      case "processed":
        return css`
          background-color: ${theme.palette.brass[400]};
          color: ${theme.palette.night[950]};

          &:hover {
            background-color: ${theme.palette.brass[300]};
            box-shadow:
              0 0 0 1px var(--brass-400),
              0 0 24px rgba(201, 163, 90, 0.28);
          }

          &:active {
            background-color: ${theme.palette.brass[500]};
            transform: translateY(1px);
          }
        `;
    }
  }}
`;

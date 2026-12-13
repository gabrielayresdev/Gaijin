import styled, { css } from "styled-components";
import { Spinner } from "../../../../components/spinner";

export const Container = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding: 28px 32px 22px;

  border-bottom: 1px solid ${({ theme }) => theme.colors.border.hair};
`;

export const Side = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const WhiteOverline = styled.span`
  color: ${({ theme }) => theme.colors.fg[3]};
`;

export const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;

  ${({ theme }) => css`
    font-size: ${theme.typography.size.bodySm};
    color: ${theme.colors.fg[2]};
    font-family: ${theme.typography.family.body};
  `}
`;

export const Estimation = styled.p`
  ${({ theme }) => css`
    font-family: ${theme.typography.family.mono};
    font-size: ${theme.typography.size.micro};
    color: ${theme.colors.fg[2]};
    text-align: end;
    text-transform: uppercase;
  `}
`;

export const ButtonSpinner = styled(Spinner)`
  ${({ theme }) => css`
    border-color: rgba(0, 0, 0, 0.2);
    border-top-color: ${theme.palette.night[950]};
  `}
`;

import styled, { css } from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;

  border: 1px solid ${({ theme }) => theme.colors.border.hair};
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: 28px 90px 34px minmax(0px, 1fr) 60px 170px 32px;
  padding: 10px 32px;
  gap: 16px;
  align-items: center;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border.hair};
`;

export const TableHead = styled.div`
  ${({ theme }) => css`
    display: flex;
    align-items: center;
    gap: ${theme.space[2]};
    font-size: ${theme.typography.size.micro};
    font-family: ${theme.typography.family.mono};
    letter-spacing: ${theme.typography.letterSpacing.caps};
    color: ${theme.colors.fg[3]};
    text-transform: uppercase;
  `}
`;

export const TableItem = styled.p`
  ${({ theme }) => css`
    font-size: ${theme.typography.size.bodySm};
    font-family: ${theme.typography.family.mono};
    color: ${theme.colors.fg[1]};
  `}
`;

export const LanguageItem = styled(TableItem)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.space[2]};
  text-transform: uppercase;
`;

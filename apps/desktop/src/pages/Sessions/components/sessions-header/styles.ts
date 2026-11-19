import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 28px 32px 22px;

  border-bottom: 1px solid ${({ theme }) => theme.colors.border.hair};
`;

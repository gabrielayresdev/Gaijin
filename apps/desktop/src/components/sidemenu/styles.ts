import { styled } from "styled-components";

export const Container = styled.aside`
  background-color: ${({ theme }) => theme.colors.bg.sunken};
  border-right: 1px solid ${({ theme }) => theme.colors.border.hair};

  display: flex;
  flex-direction: column;
`;

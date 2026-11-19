import { styled } from "styled-components";

export const Container = styled.aside`
  background-color: ${({ theme }) => theme.colors.bg.page};

  display: flex;
  flex-direction: column;
`;

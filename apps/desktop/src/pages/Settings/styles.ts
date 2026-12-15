import styled from "styled-components";

export const Container = styled.main`
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  min-height: 0;
`;

export const Content = styled.div`
  padding: 32px 40px;
  overflow-y: auto;
  min-height: 0;
`;

import { Container } from "./styles";
import { SideMenu } from "../sidemenu";
import { Outlet } from "react-router";

function DefaultLayout() {
  return (
    <Container>
      <SideMenu />

      <Outlet />
    </Container>
  );
}

export { DefaultLayout };

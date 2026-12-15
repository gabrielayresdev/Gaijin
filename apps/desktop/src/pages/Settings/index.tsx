import { Outlet } from "react-router";
import { SettingsMenu } from "./components/settings-menu";
import { Container, Content } from "./styles";

function Settings() {
  return (
    <Container>
      <SettingsMenu />
      <Content>
        <Outlet />
      </Content>
    </Container>
  );
}

export { Settings };

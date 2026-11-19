import { Container } from "./styles";
import { Logo } from "../logo";
import { NavItem } from "./components/nav-item";

function SideMenu() {
  return (
    <Container>
      <Logo />
      <NavItem path="/sessions">Sessões</NavItem>
      <NavItem path="/settings">Configurações</NavItem>
    </Container>
  );
}

export { SideMenu };

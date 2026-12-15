import { Container, Heading, MenuLink, MenuItemDisabled, Index } from "./styles";

type Section = {
  index: string;
  label: string;
  path?: string;
};

const sections: Section[] = [
  { index: "01", label: "Geral" },
  { index: "02", label: "Idiomas" },
  { index: "03", label: "Áudio e gravação" },
  { index: "04", label: "Armazenamento" },
  { index: "05", label: "Transcrição" },
  { index: "06", label: "Análise (LLM)", path: "/settings/llm" },
  { index: "07", label: "Sobre" },
];

function SettingsMenu() {
  return (
    <Container>
      <Heading>Configurações</Heading>
      {sections.map(({ index, label, path }) =>
        path ? (
          <MenuLink key={index} to={path}>
            <Index>{index}</Index>
            <span>{label}</span>
          </MenuLink>
        ) : (
          <MenuItemDisabled key={index} aria-disabled title="Em breve">
            <Index>{index}</Index>
            <span>{label}</span>
          </MenuItemDisabled>
        ),
      )}
    </Container>
  );
}

export { SettingsMenu };

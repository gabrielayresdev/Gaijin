import React from "react";
import { Container } from "./styles";

type Props = {
  path: string;
  work_in_progress?: boolean;
} & React.PropsWithChildren;

function NavItem({ path, children, work_in_progress = false }: Props) {
  return <Container to={path}>{children}</Container>;
}

export { NavItem };

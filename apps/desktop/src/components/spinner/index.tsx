import { Container } from "./styles";

type Props = {
  size?: number;
  label?: string;
  className?: string;
};

function Spinner({ size = 12, label = "Carregando", className }: Props) {
  return (
    <Container
      role="status"
      aria-label={label}
      $size={size}
      className={className}
    />
  );
}

export { Spinner };

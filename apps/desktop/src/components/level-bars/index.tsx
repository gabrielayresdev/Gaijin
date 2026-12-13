import { Bar, Container } from "./styles";

type Props = {
  value: number;
  max?: number;
  bars?: number;
  label?: string;
  color?: string;
};

function LevelBars({ value, max = 1, bars = 5, label, color }: Props) {
  const clamped = Math.min(Math.max(value, 0), max);
  const active = Math.round((clamped / max) * bars);

  return (
    <Container
      role="meter"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      {Array.from({ length: bars }, (_, i) => (
        <Bar
          key={i}
          $active={i < active}
          $height={((i + 1) / bars) * 100}
          $color={color}
        />
      ))}
    </Container>
  );
}

export { LevelBars };

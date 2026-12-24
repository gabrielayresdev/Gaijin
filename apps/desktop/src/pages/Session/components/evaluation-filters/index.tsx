import type { EvaluationFilter } from "../../../../utils/evaluation";
import {
  Chip,
  Chips,
  Container,
  FilterLabel,
  Switch,
  SwitchInput,
  SwitchLabel,
} from "./styles";

const options: { value: EvaluationFilter; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "grammar", label: "Erros" },
  { value: "unnatural", label: "Mais natural" },
];

type Props = {
  filter: EvaluationFilter;
  hideClean: boolean;
  onFilterChange: (filter: EvaluationFilter) => void;
  onHideCleanChange: (hide: boolean) => void;
};

function EvaluationFilters({
  filter,
  hideClean,
  onFilterChange,
  onHideCleanChange,
}: Props) {
  return (
    <Container>
      <FilterLabel id="evaluation-type">Tipo</FilterLabel>
      <Chips role="group" aria-labelledby="evaluation-type">
        {options.map((option) => (
          <Chip
            key={option.value}
            type="button"
            aria-pressed={filter === option.value}
            onClick={() => onFilterChange(option.value)}
          >
            {option.label}
          </Chip>
        ))}
      </Chips>
      <SwitchLabel>
        <SwitchInput
          type="checkbox"
          role="switch"
          checked={hideClean}
          onChange={(e) => onHideCleanChange(e.target.checked)}
        />
        <Switch aria-hidden />
        Ocultar falas sem problemas
      </SwitchLabel>
    </Container>
  );
}

export { EvaluationFilters };

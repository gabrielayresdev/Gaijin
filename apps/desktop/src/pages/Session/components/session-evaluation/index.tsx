import React from "react";
import type { Session } from "../../../../types/session";
import type { EvaluationFilter } from "../../../../utils/evaluation";
import { useEvaluations } from "../../hooks/use-evaluations";
import { EvaluationFilters } from "../evaluation-filters";
import { EvaluationHeader } from "../evaluation-header";
import { EvaluationList } from "../evaluation-list";
import { Message } from "../evaluation-list/styles";

type Props = {
  session: Session;
};

function SessionEvaluation({ session }: Props) {
  const { evaluations, failed } = useEvaluations(session);
  const [filter, setFilter] = React.useState<EvaluationFilter>("all");
  const [hideClean, setHideClean] = React.useState(false);

  return (
    <>
      <EvaluationHeader session={session} evaluations={evaluations} />
      <EvaluationFilters
        filter={filter}
        hideClean={hideClean}
        onFilterChange={setFilter}
        onHideCleanChange={setHideClean}
      />
      {failed && <Message>Não foi possível carregar as correções</Message>}
      {evaluations && (
        <EvaluationList
          session={session}
          evaluations={evaluations}
          filter={filter}
          hideClean={hideClean}
        />
      )}
    </>
  );
}

export { SessionEvaluation };

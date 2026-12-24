import React from "react";
import type { Evaluation, Session } from "../../../types/session";

export function useEvaluations(session: Session) {
  const [evaluations, setEvaluations] = React.useState<Evaluation[] | null>(
    null,
  );
  const [failed, setFailed] = React.useState(false);
  const evaluatedAt = session.evaluatedAt?.getTime();

  React.useEffect(() => {
    let cancelled = false;

    window.services
      .getEvaluationsBySession(session.id)
      .then((data) => {
        if (cancelled) return;
        setEvaluations(data);
        setFailed(false);
      })
      .catch((error) => {
        console.error(error);
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [session.id, evaluatedAt]);

  return { evaluations, failed };
}

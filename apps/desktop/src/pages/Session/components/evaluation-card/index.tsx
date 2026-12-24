import React from "react";
import type { Evaluation } from "../../../../types/session";
import {
  Action,
  Arrow,
  Container,
  Corrected,
  Correction,
  Feedback,
  Original,
  TypeLabel,
} from "./styles";

type Props = {
  evaluation: Evaluation;
  original: string | null;
};

function EvaluationCard({ evaluation, original }: Props) {
  const { errorType, correctedSentence, feedback } = evaluation;
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = () => {
    navigator.clipboard
      .writeText(correctedSentence)
      .then(() => setCopied(true))
      .catch(console.error);
  };

  return (
    <Container>
      <TypeLabel $type={errorType}>
        ◆ {errorType === "grammar" ? "Erro" : "Mais natural"}
      </TypeLabel>
      <Correction>
        {original && (
          <>
            <Original>{original}</Original>
            <Arrow aria-hidden>→</Arrow>
          </>
        )}
        <Corrected>{correctedSentence}</Corrected>
      </Correction>
      {feedback && <Feedback>{feedback}</Feedback>}
      <Action type="button" onClick={copy}>
        {copied ? "Copiado" : "Copiar"}
      </Action>
    </Container>
  );
}

export { EvaluationCard };

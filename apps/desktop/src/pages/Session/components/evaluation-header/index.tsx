import { format, formatDistanceToNowStrict } from "date-fns";
import { ptBR } from "date-fns/locale";
import { PageTitle } from "../../../../components/PageTitle/styles";
import { TitleOverline } from "../../../../components/TitleOverline/styles";
import type { Evaluation, Session } from "../../../../types/session";
import { wasEvaluated } from "../../../../utils/evaluation";
import {
  formatDate,
  formatDuration,
  getTotalDuration,
} from "../../../../utils/session";
import {
  Container,
  Progress,
  Stat,
  StatLabel,
  Stats,
  StatValue,
  Subtitle,
  TitleBackground,
  TitleWrapper,
  WhiteOverline,
} from "./styles";

type Props = {
  session: Session;
  evaluations: Evaluation[] | null;
};

function getStats(session: Session, evaluations: Evaluation[]) {
  const evaluated = session.segments.filter(wasEvaluated);
  const withProblems = new Set(evaluations.map((e) => e.transcriptionId));
  const clean = evaluated.filter(
    (s) => s.transcription && !withProblems.has(s.transcription.id),
  );

  return {
    total: evaluated.length,
    cleanPercentage:
      evaluated.length > 0
        ? Math.round((clean.length / evaluated.length) * 100)
        : 0,
    grammar: evaluations.filter((e) => e.errorType === "grammar").length,
    unnatural: evaluations.filter((e) => e.errorType === "unnatural").length,
  };
}

function EvaluationHeader({ session, evaluations }: Props) {
  const date = formatDate(session.startedAt);
  const duration = formatDuration(getTotalDuration(session));
  const stats = evaluations && getStats(session, evaluations);

  return (
    <Container>
      <TitleWrapper>
        <TitleBackground aria-hidden />
        <TitleOverline>
          Sessões
          <WhiteOverline> / {date}</WhiteOverline>
        </TitleOverline>
        <PageTitle>
          {date}, {format(session.startedAt, "HH:mm")}
        </PageTitle>
        <Subtitle>
          {duration}
          {session.evaluatedAt &&
            ` · analisada ${formatDistanceToNowStrict(session.evaluatedAt, {
              addSuffix: true,
              locale: ptBR,
            })}`}
        </Subtitle>
      </TitleWrapper>

      {stats && (
        <Stats>
          <Stat>
            <StatLabel>Falas</StatLabel>
            <StatValue>{stats.total}</StatValue>
          </Stat>
          <Stat>
            <StatLabel>Sem problemas</StatLabel>
            <StatValue $tone="success">{stats.cleanPercentage}%</StatValue>
            <Progress $value={stats.cleanPercentage} />
          </Stat>
          <Stat>
            <StatLabel>Erros</StatLabel>
            <StatValue $tone="grammar">{stats.grammar}</StatValue>
          </Stat>
          <Stat>
            <StatLabel>Mais natural</StatLabel>
            <StatValue $tone="unnatural">{stats.unnatural}</StatValue>
          </Stat>
        </Stats>
      )}
    </Container>
  );
}

export { EvaluationHeader };

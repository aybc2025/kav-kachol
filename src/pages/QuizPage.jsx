import { useQuiz } from "../hooks/useQuiz.js";
import { useContent } from "../hooks/useContent.js";
import { useI18n } from "../hooks/useI18n.js";
import { ROUTES } from "../config/routes.js";
import { href } from "../hooks/useHashRoute.js";
import { TopBar } from "../components/layout/TopBar.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { Button } from "../components/ui/Button.jsx";
import { ProgressBar } from "../components/ui/ProgressBar.jsx";
import { QuestionCard } from "../components/quiz/QuestionCard.jsx";
import { AnswerFeedback } from "../components/quiz/AnswerFeedback.jsx";
import { QuizResult } from "../components/quiz/QuizResult.jsx";
import { EmptyQuiz } from "../components/quiz/EmptyQuiz.jsx";
import styles from "./FocusPage.module.css";
import q from "./QuizPage.module.css";

function describe(mode, { t, getUnit, nextUnit }) {
  if (mode === "mixed") return { title: t("quiz.mixed"), primary: { label: t("quiz.another"), href: href(ROUTES.quizHub) } };
  if (mode === "missed") return { title: t("quiz.missed"), primary: { label: t("quiz.list"), href: href(ROUTES.quizHub) } };
  const unit = getUnit(mode);
  const next = nextUnit(mode);
  return {
    title: unit ? t("quiz.unitTitle", { title: unit.title }) : t("quiz.title"),
    primary: next
      ? { label: t("quiz.toNext", { n: next.num }), href: href(ROUTES.lesson(next.id)) }
      : { label: t("quiz.toHome"), href: href(ROUTES.home) },
  };
}

export function QuizPage({ mode }) {
  const quiz = useQuiz(mode);
  const { getUnit, nextUnit } = useContent();
  const { t, tx } = useI18n();
  const { title, primary } = describe(mode, { t, getUnit, nextUnit });
  const close = <IconButton icon="close" label={t("common.close")} href={href(ROUTES.quizHub)} />;

  if (quiz.total === 0) {
    return (
      <div className={styles.page}>
        <TopBar start={close} title={title} />
        <EmptyQuiz />
      </div>
    );
  }

  if (quiz.finished) {
    const wrong = new Set(quiz.results.filter((r) => !r.correct).map((r) => r.id));
    return (
      <div className={styles.page}>
        <TopBar start={close} title={title} />
        <QuizResult
          title={title}
          correct={quiz.correctCount}
          total={quiz.total}
          missedQuestions={quiz.questions.filter((x) => wrong.has(x.id))}
          onRetry={quiz.retryMissed}
          primary={primary}
        />
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <TopBar start={close} title={title} />
      <main className={styles.content}>
        <div className={q.head}>
          <span>{tx("quiz.question", { a: quiz.index + 1, b: quiz.total })}</span>
          <span>{tx("quiz.correctN", { n: quiz.correctCount })}</span>
        </div>
        <ProgressBar value={quiz.index + (quiz.answered ? 1 : 0)} max={quiz.total} label={t("quiz.progress")} />
        <div className={q.body}>
          <QuestionCard question={quiz.question} selected={quiz.selected} onChoose={quiz.choose} />
          {quiz.answered ? <AnswerFeedback correct={quiz.isCorrect} explain={quiz.question.explain} /> : null}
        </div>
      </main>
      {quiz.answered ? (
        <footer className={`${styles.actions} ${styles.single}`}>
          <Button onClick={quiz.next}>{quiz.index === quiz.total - 1 ? t("quiz.toResult") : t("quiz.nextQuestion")}</Button>
        </footer>
      ) : null}
    </div>
  );
}

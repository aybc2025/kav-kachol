import { useProgress } from "../hooks/useProgress.jsx";
import { useContent } from "../hooks/useContent.js";
import { useI18n } from "../hooks/useI18n.js";
import { ROUTES } from "../config/routes.js";
import { MIXED_QUIZ_LENGTH } from "../config/constants.js";
import { href } from "../hooks/useHashRoute.js";
import { TopBar } from "../components/layout/TopBar.jsx";
import { QuizModeRow } from "../components/quiz/QuizModeRow.jsx";
import styles from "./TabPage.module.css";

export function QuizHubPage() {
  const { progress } = useProgress();
  const { units, getQuiz } = useContent();
  const { t } = useI18n();
  const missedCount = progress.missed.length;

  return (
    <div className={styles.page}>
      <TopBar large title={t("quiz.title")} />
      <main className={styles.stack}>
        <ul className={styles.list}>
          <QuizModeRow title={t("quiz.mixed")} sub={t("quiz.mixedSub", { n: MIXED_QUIZ_LENGTH })} href={href(ROUTES.quiz("mixed"))} />
          <QuizModeRow
            title={t("quiz.missed")}
            sub={missedCount ? t("quiz.missedSub", { n: missedCount }) : t("quiz.noMissed")}
            href={href(ROUTES.quiz("missed"))}
            disabled={missedCount === 0}
          />
        </ul>
        <h2 className={styles.sectionTitle}>{t("quiz.byUnit")}</h2>
        <ul className={styles.list}>
          {units.map((u) => {
            const best = progress.quiz[u.id];
            return (
              <QuizModeRow
                key={u.id}
                title={u.title}
                sub={t("quiz.count", { n: getQuiz(u.id)?.length ?? 0 })}
                score={best ? `${best.best}/${best.total}` : null}
                href={href(ROUTES.quiz(u.id))}
              />
            );
          })}
        </ul>
      </main>
    </div>
  );
}

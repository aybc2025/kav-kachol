import { ROUTES } from "../../config/routes.js";
import { href } from "../../hooks/useHashRoute.js";
import { useI18n } from "../../hooks/useI18n.js";
import { Button } from "../ui/Button.jsx";
import styles from "./EmptyQuiz.module.css";

// Reached when there are no saved mistakes to practise, or the quiz name is unknown.
export function EmptyQuiz() {
  const { t } = useI18n();
  return (
    <main className={styles.wrap}>
      <h1 className={styles.title}>{t("quiz.empty")}</h1>
      <p className={styles.text}>{t("quiz.emptyText")}</p>
      <Button href={href(ROUTES.quiz("mixed"))}>{t("quiz.toMixed")}</Button>
    </main>
  );
}

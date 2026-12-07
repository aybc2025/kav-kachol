import { useI18n } from "../../hooks/useI18n.js";
import styles from "./AnswerFeedback.module.css";

export function AnswerFeedback({ correct, explain }) {
  const { t } = useI18n();
  return (
    <div className={styles.box} role="status">
      <strong className={correct ? styles.right : styles.wrong}>{correct ? t("quiz.right") : t("quiz.wrong")}</strong>
      <p className={styles.text}>{explain}</p>
    </div>
  );
}

import { useI18n } from "../../hooks/useI18n.js";
import styles from "./StepDots.module.css";

// Step segments fill in reading order (right-to-left in Hebrew, left-to-right in English), via normal flex flow.
export function StepDots({ current, total }) {
  const { t } = useI18n();
  return (
    <div className={styles.dots} aria-label={t("lesson.stepOf", { a: current + 1, b: total })} role="img">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i <= current ? styles.done : styles.todo} />
      ))}
    </div>
  );
}

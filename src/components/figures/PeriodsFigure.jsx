import { useI18n } from "../../hooks/useI18n.js";
import styles from "./Figures.module.css";

// Three 20-minute periods; with `overtime`, open-ended 20-minute playoff OT periods follow.
export function PeriodsFigure({ overtime = false }) {
  const { t } = useI18n();
  const regular = [1, 2, 3].map((n) => t("periods.n", { n }));
  return (
    <div className={styles.board}>
      <ol className={styles.periods}>
        {regular.map((name) => (
          <li key={name} className={styles.period}>
            <span className={styles.periodName}>{name}</span>
            <span className={`${styles.periodTime} ltr`}>20:00</span>
          </li>
        ))}
        {overtime ? (
          <li className={`${styles.period} ${styles.ot}`}>
            <span className={styles.periodName}>{t("periods.ot")}</span>
            <span className={`${styles.periodTime} ltr`}>20:00</span>
          </li>
        ) : null}
      </ol>
      <span className={styles.boardLabel}>{overtime ? t("periods.untilGoal") : t("periods.clockStops")}</span>
    </div>
  );
}

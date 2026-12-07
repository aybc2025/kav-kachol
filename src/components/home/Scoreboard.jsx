import { useContent } from "../../hooks/useContent.js";
import { useI18n } from "../../hooks/useI18n.js";
import styles from "./Scoreboard.module.css";

// Progress shown as an arena scoreboard: one lamp per unit.
export function Scoreboard({ doneCount, accuracy, isDone }) {
  const { units } = useContent();
  const { t } = useI18n();
  return (
    <section className={styles.board} aria-label={t("scoreboard.aria")}>
      <div>
        <span className={styles.label}>{t("scoreboard.units")}</span>
        <span className={styles.big}>
          <span className="ltr">
            {doneCount} / {units.length}
          </span>
        </span>
        <div className={styles.lamps} aria-hidden="true">
          {units.map((u) => (
            <i key={u.id} className={isDone(u.id) ? styles.on : undefined} />
          ))}
        </div>
      </div>
      <div className={styles.side}>
        <span className={styles.label}>{t("scoreboard.accuracy")}</span>
        <span className={styles.mid}>
          <span className="ltr">{accuracy === null ? "–" : `${accuracy}%`}</span>
        </span>
      </div>
    </section>
  );
}

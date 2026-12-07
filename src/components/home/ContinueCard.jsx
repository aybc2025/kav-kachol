import { useContent } from "../../hooks/useContent.js";
import { useI18n } from "../../hooks/useI18n.js";
import { ROUTES } from "../../config/routes.js";
import { href } from "../../hooks/useHashRoute.js";
import { Button } from "../ui/Button.jsx";
import styles from "./ContinueCard.module.css";

export function ContinueCard({ unitId, savedStep }) {
  const { getUnit, getLesson } = useContent();
  const { t, tx } = useI18n();
  if (!unitId) {
    return (
      <section className={styles.card}>
        <div className={styles.text}>
          <h2 className={styles.title}>{t("continue.done")}</h2>
          <span className={styles.sub}>{t("continue.doneSub")}</span>
        </div>
        <Button href={href(ROUTES.quiz("mixed"))}>{t("continue.mixed")}</Button>
      </section>
    );
  }

  const unit = getUnit(unitId);
  const total = getLesson(unitId)?.steps.length ?? 0;
  const started = savedStep > 0;
  return (
    <section className={styles.card}>
      <div className={styles.text}>
        <h2 className={styles.title}>{unit.title}</h2>
        <span className={styles.sub}>
          {started ? (
            tx("continue.step", { a: savedStep + 1, b: total })
          ) : (
            t("unit.n", { n: unit.num })
          )}
        </span>
      </div>
      <Button href={href(ROUTES.lesson(unitId))}>{started ? t("continue.resume") : t("continue.start")}</Button>
    </section>
  );
}

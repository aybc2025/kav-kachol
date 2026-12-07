import { useContent } from "../../hooks/useContent.js";
import { useI18n } from "../../hooks/useI18n.js";
import { UnitRow } from "./UnitRow.jsx";
import styles from "./UnitList.module.css";

export function UnitList({ isDone, currentId }) {
  const { units } = useContent();
  const { t } = useI18n();
  return (
    <section aria-labelledby="units-title">
      <h2 id="units-title" className="visually-hidden">
        {t("units.title")}
      </h2>
      <ol className={styles.list}>
        {units.map((unit) => {
          let state = "new";
          if (isDone(unit.id)) state = "done";
          else if (unit.id === currentId) state = "current";
          return <UnitRow key={unit.id} unit={unit} state={state} />;
        })}
      </ol>
    </section>
  );
}

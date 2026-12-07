import { ROUTES } from "../../config/routes.js";
import { href } from "../../hooks/useHashRoute.js";
import { useI18n } from "../../hooks/useI18n.js";
import { Chevron } from "../ui/Chevron.jsx";
import styles from "./UnitList.module.css";

// state: "done" | "current" | "new". Units are never locked: any one can be opened.
const STATE_KEY = { done: "unit.done", current: "unit.current" };

export function UnitRow({ unit, state }) {
  const { t } = useI18n();
  return (
    <li>
      <a className={`${styles.row} ${styles[state]}`} href={href(ROUTES.lesson(unit.id))}>
        <span className={`${styles.num} ltr`} aria-hidden="true">
          {unit.num}
        </span>
        <span className={styles.text}>
          <span className={styles.title}>{unit.title}</span>
          <span className={styles.sub}>{unit.sub}</span>
        </span>
        {STATE_KEY[state] ? <span className="visually-hidden">{t(STATE_KEY[state])}</span> : null}
        <Chevron />
      </a>
    </li>
  );
}

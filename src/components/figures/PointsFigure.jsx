import { useI18n } from "../../hooks/useI18n.js";
import styles from "./Figures.module.css";

const ROWS = [
  { key: "points.win", points: 2 },
  { key: "points.otLoss", points: 1 },
  { key: "points.regLoss", points: 0 },
];

export function PointsFigure() {
  const { t } = useI18n();
  return (
    <div className={styles.board}>
      <table className={styles.points}>
        <caption className="visually-hidden">{t("points.caption")}</caption>
        <tbody>
          {ROWS.map((row) => (
            <tr key={row.key}>
              <th scope="row">{t(row.key)}</th>
              <td className="ltr">{row.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

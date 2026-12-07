import { useContent } from "../../hooks/useContent.js";
import { useI18n } from "../../hooks/useI18n.js";
import styles from "./CategoryChips.module.css";

export function CategoryChips({ value, onChange }) {
  const { categories } = useContent();
  const { t } = useI18n();
  return (
    <div className={styles.chips} role="group" aria-label={t("glossary.filter")}>
      {categories.map((c) => (
        <button
          key={c.id}
          type="button"
          className={styles.chip}
          aria-pressed={value === c.id}
          onClick={() => onChange(c.id)}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}

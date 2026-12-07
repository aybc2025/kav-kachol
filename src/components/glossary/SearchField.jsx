import { Icon } from "../ui/Icon.jsx";
import { useI18n } from "../../hooks/useI18n.js";
import styles from "./SearchField.module.css";

export function SearchField({ value, onChange }) {
  const { t } = useI18n();
  return (
    <label className={styles.field}>
      <Icon name="search" size={18} />
      <span className="visually-hidden">{t("glossary.search")}</span>
      <input
        className={styles.input}
        type="search"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        maxLength={40}
        placeholder={t("glossary.placeholder")}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

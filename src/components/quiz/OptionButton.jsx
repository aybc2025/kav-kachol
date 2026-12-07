import { useI18n } from "../../hooks/useI18n.js";
import styles from "./OptionButton.module.css";

// state: "idle" | "right" | "wrong" | "dim"
const SR_SUFFIX = { right: "quiz.srRight", wrong: "quiz.srPicked" };

export function OptionButton({ text, state, disabled, onClick }) {
  const { t } = useI18n();
  return (
    <button type="button" className={`${styles.opt} ${styles[state]}`} disabled={disabled} onClick={onClick}>
      {text}
      {SR_SUFFIX[state] ? <span className="visually-hidden">{t(SR_SUFFIX[state])}</span> : null}
    </button>
  );
}

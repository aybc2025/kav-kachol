import { CALLS } from "../rink/calls.js";
import { useI18n } from "../../hooks/useI18n.js";
import styles from "./CallTag.module.css";

export function CallTag({ call }) {
  const { t } = useI18n();
  const info = CALLS[call];
  if (!info) return null;
  return (
    <p className={`${styles.tag} ${styles[info.tone]}`} role="status">
      {t(`call.${call}`)}
    </p>
  );
}

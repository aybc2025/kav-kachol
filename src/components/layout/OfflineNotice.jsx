import { useOnlineStatus } from "../../hooks/useOnlineStatus.js";
import { useI18n } from "../../hooks/useI18n.js";
import { Icon } from "../ui/Icon.jsx";
import styles from "./OfflineNotice.module.css";

export function OfflineNotice() {
  const online = useOnlineStatus();
  const { t } = useI18n();
  if (online) return null;
  return (
    <div className={styles.bar} role="status">
      <Icon name="offline" size={18} />
      <span>{t("offline")}</span>
    </div>
  );
}

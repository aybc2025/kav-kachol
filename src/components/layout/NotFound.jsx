import { ROUTES } from "../../config/routes.js";
import { href } from "../../hooks/useHashRoute.js";
import { useI18n } from "../../hooks/useI18n.js";
import { Button } from "../ui/Button.jsx";
import styles from "./NotFound.module.css";

export function NotFound() {
  const { t } = useI18n();
  return (
    <main className={styles.wrap}>
      <h1 className={styles.title}>{t("notfound.title")}</h1>
      <Button href={href(ROUTES.home)}>{t("notfound.home")}</Button>
    </main>
  );
}

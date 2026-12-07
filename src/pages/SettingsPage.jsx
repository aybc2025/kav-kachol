import { useState } from "react";
import { useProgress } from "../hooks/useProgress.jsx";
import { useI18n } from "../hooks/useI18n.js";
import { LANGS, LANG_NAMES } from "../i18n/index.js";
import { ROUTES } from "../config/routes.js";
import { APP_VERSION } from "../config/constants.js";
import { href } from "../hooks/useHashRoute.js";
import { TopBar } from "../components/layout/TopBar.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { Button } from "../components/ui/Button.jsx";
import { ConfirmSheet } from "../components/ui/ConfirmSheet.jsx";
import styles from "./TabPage.module.css";
import s from "./SettingsPage.module.css";

const SIZES = ["md", "lg"];

export function SettingsPage() {
  const { progress, setTextSize, reset } = useProgress();
  const { lang, setLang, t, tx } = useI18n();
  const [confirming, setConfirming] = useState(false);
  const [cleared, setCleared] = useState(false);

  const doReset = () => {
    reset();
    setConfirming(false);
    setCleared(true);
  };

  return (
    <div className={styles.page}>
      <TopBar start={<IconButton icon="close" label={t("common.close")} href={href(ROUTES.home)} />} title={t("settings.title")} />
      <main className={styles.stack}>
        <section className={s.group} aria-labelledby="size-title">
          <h2 id="size-title" className={s.title}>
            {t("settings.textSize")}
          </h2>
          <div className={s.segment} role="group" aria-labelledby="size-title">
            {SIZES.map((size) => (
              <button
                key={size}
                type="button"
                className={s.seg}
                aria-pressed={progress.settings.textSize === size}
                onClick={() => setTextSize(size)}
              >
                {t(`settings.size.${size}`)}
              </button>
            ))}
          </div>
        </section>

        <section className={s.group} aria-labelledby="lang-title">
          <h2 id="lang-title" className={s.title}>
            {t("settings.language")}
          </h2>
          <div className={s.segment} role="group" aria-labelledby="lang-title">
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                className={s.seg}
                lang={code}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
              >
                {LANG_NAMES[code]}
              </button>
            ))}
          </div>
        </section>

        <section className={s.group} aria-labelledby="reset-title">
          <h2 id="reset-title" className={s.title}>
            {t("settings.progress")}
          </h2>
          <p className={s.text}>{t("settings.progressNote")}</p>
          <Button variant="ghost" onClick={() => setConfirming(true)}>
            {t("settings.reset")}
          </Button>
          {cleared ? (
            <p className={s.text} role="status">
              {t("settings.cleared")}
            </p>
          ) : null}
        </section>

        <section className={s.group}>
          <h2 className={s.title}>{t("settings.about")}</h2>
          <p className={s.text}>{tx("settings.aboutText", { a: "2025-26", b: "2026-27" })}</p>
          <p className={s.text}>{tx("settings.version", { v: APP_VERSION })}</p>
        </section>
      </main>
      <ConfirmSheet
        open={confirming}
        title={t("settings.confirmTitle")}
        text={t("settings.confirmText")}
        confirmLabel={t("settings.confirmLabel")}
        onConfirm={doReset}
        onCancel={() => setConfirming(false)}
      />
    </div>
  );
}

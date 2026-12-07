import { useContent } from "../../hooks/useContent.js";
import { useI18n } from "../../hooks/useI18n.js";
import { Sheet } from "../ui/Sheet.jsx";
import { Button } from "../ui/Button.jsx";
import { SignalFigure } from "./SignalFigure.jsx";
import styles from "./SignalSheet.module.css";

export function SignalSheet({ signalId, onClose }) {
  const { getSignal } = useContent();
  const { t } = useI18n();
  const signal = signalId ? getSignal(signalId) : null;
  return (
    <Sheet open={Boolean(signal)} onClose={onClose} labelledBy="signal-title">
      {signal ? (
        <div className={styles.body}>
          <SignalFigure id={signal.id} />
          <h2 id="signal-title" className={styles.title}>
            {signal.title}
          </h2>
          {signal.alt ? (
            <p className={styles.en} lang="en">
              {signal.alt}
            </p>
          ) : null}
          <dl className={styles.facts}>
            <dt>{t("signals.how")}</dt>
            <dd>{signal.how}</dd>
            <dt>{t("signals.means")}</dt>
            <dd>{signal.meaning}</dd>
          </dl>
          <Button variant="ghost" block onClick={onClose}>
            {t("common.close")}
          </Button>
        </div>
      ) : null}
    </Sheet>
  );
}

import { useState } from "react";
import { useContent } from "../hooks/useContent.js";
import { useI18n } from "../hooks/useI18n.js";
import { TopBar } from "../components/layout/TopBar.jsx";
import { SignalCard } from "../components/signals/SignalCard.jsx";
import { SignalSheet } from "../components/signals/SignalSheet.jsx";
import styles from "./TabPage.module.css";
import grid from "./SignalsPage.module.css";

export function SignalsPage() {
  const [open, setOpen] = useState(null);
  const { signals } = useContent();
  const { t } = useI18n();
  return (
    <div className={styles.page}>
      <TopBar large title={t("signals.title")} />
      <main className={styles.stack}>
        <ul className={grid.grid}>
          {signals.map((s) => (
            <SignalCard key={s.id} signal={s} onOpen={setOpen} />
          ))}
        </ul>
      </main>
      <SignalSheet signalId={open} onClose={() => setOpen(null)} />
    </div>
  );
}

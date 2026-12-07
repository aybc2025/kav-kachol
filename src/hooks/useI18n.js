import { useCallback, useMemo } from "react";
import { useProgress } from "./useProgress.jsx";
import { DIRS } from "../i18n/index.js";
import { format, formatNodes } from "../i18n/format.jsx";
import en from "../i18n/messages.en.js";
import he from "../i18n/messages.he.js";

const MESSAGES = { en, he };

// Language state lives in the saved progress settings. t() returns text, tx() returns
// elements with numbers isolated as LTR. A missing key falls back to English, then the key.
export function useI18n() {
  const { progress, setLang } = useProgress();
  const lang = progress.settings.lang;
  const messages = MESSAGES[lang];

  const lookup = useCallback((key) => messages[key] ?? en[key] ?? key, [messages]);
  const t = useCallback((key, values) => format(lookup(key), values), [lookup]);
  const tx = useCallback((key, values) => formatNodes(lookup(key), values), [lookup]);

  return useMemo(() => ({ lang, dir: DIRS[lang], t, tx, setLang }), [lang, t, tx, setLang]);
}

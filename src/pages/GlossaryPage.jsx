import { useGlossarySearch } from "../hooks/useGlossarySearch.js";
import { useTermSheet } from "../hooks/useTermSheet.jsx";
import { useI18n } from "../hooks/useI18n.js";
import { TopBar } from "../components/layout/TopBar.jsx";
import { SearchField } from "../components/glossary/SearchField.jsx";
import { CategoryChips } from "../components/glossary/CategoryChips.jsx";
import { GlossaryList } from "../components/glossary/GlossaryList.jsx";
import styles from "./TabPage.module.css";

export function GlossaryPage() {
  const { query, setQuery, category, setCategory, results } = useGlossarySearch();
  const { openTerm } = useTermSheet();
  const { t } = useI18n();

  return (
    <div className={styles.page}>
      <TopBar large title={t("glossary.title")} />
      <main className={styles.stack}>
        <SearchField value={query} onChange={setQuery} />
        <CategoryChips value={category} onChange={setCategory} />
        {results.length > 0 ? (
          <GlossaryList terms={results} onOpen={openTerm} />
        ) : (
          <p className={styles.intro} role="status">
            {t("glossary.none")}
          </p>
        )}
      </main>
    </div>
  );
}

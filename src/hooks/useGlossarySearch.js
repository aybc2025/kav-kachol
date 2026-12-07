import { useMemo, useState } from "react";
import { useContent } from "./useContent.js";
import { normalize } from "../lib/normalize.js";

// Search matches both languages in the title, so "offside" finds "נבדל" and the reverse.
export function useGlossarySearch() {
  const { terms } = useContent();
  const index = useMemo(
    () =>
      terms.map((term) => ({
        term,
        haystack: normalize(`${term.searchText} ${term.short}`),
        title: normalize(term.searchText),
      })),
    [terms]
  );
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const results = useMemo(() => {
    const q = normalize(query);
    const inCategory = index.filter((e) => category === "all" || e.term.category === category);
    if (!q) return inCategory.map((e) => e.term);
    // Title matches first, then matches in the explanation.
    const titleHits = inCategory.filter((e) => e.title.includes(q));
    const bodyHits = inCategory.filter((e) => !e.title.includes(q) && e.haystack.includes(q));
    return [...titleHits, ...bodyHits].map((e) => e.term);
  }, [index, query, category]);

  return { query, setQuery, category, setCategory, results };
}

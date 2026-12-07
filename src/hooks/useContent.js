import { getContent } from "../content/localize.js";
import { useProgress } from "./useProgress.jsx";

// All teaching content, in the language chosen in settings. The object is cached per language,
// so its identity is stable between renders.
export function useContent() {
  const { progress } = useProgress();
  return getContent(progress.settings.lang);
}

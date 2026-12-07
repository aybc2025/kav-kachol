// Supported languages. English is the default; Hebrew is the original version of the app.
export const LANGS = ["en", "he"];
export const DEFAULT_LANG = "en";
export const DIRS = { en: "ltr", he: "rtl" };

// Shown in the language picker. Always in the language itself, so it stays findable.
export const LANG_NAMES = { en: "English", he: "עברית" };

export const isLang = (v) => LANGS.includes(v);

// Checks that the English content matches the Hebrew source structurally:
// same UI keys, same lesson steps and scene labels, same quiz ids/options, glossary and signal coverage,
// and that every [[term:id|…]] link points at a real glossary id. Run: node scripts/check-i18n.mjs
import en from "../src/i18n/messages.en.js";
import he from "../src/i18n/messages.he.js";
import { getContent } from "../src/content/localize.js";
import { UNITS } from "../src/content/units.js";
import { TERMS } from "../src/content/glossary.js";
import { getLesson } from "../src/content/lessons/index.js";
import { ALL_QUESTIONS } from "../src/content/quizzes/index.js";
import { SIGNALS } from "../src/content/signals.js";
import LESSONS_EN from "../src/content/en/lessons.js";
import { QUIZ_EN } from "../src/content/en/quizzes.js";
import { SHORT_EN } from "../src/content/en/glossary.js";
import { SIGNALS_EN } from "../src/content/en/signals.js";

const problems = [];
const bad = (m) => problems.push(m);
const same = (a, b) => a.length === b.length && a.every((x) => b.includes(x));

if (!same(Object.keys(en), Object.keys(he))) {
  bad(`UI keys differ: ${Object.keys(en).filter((k) => !(k in he))} | ${Object.keys(he).filter((k) => !(k in en))}`);
}
const slots = (v) => [...(typeof v === "string" ? v : v.other).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join();
for (const k of Object.keys(en)) if (k in he && slots(en[k]) !== slots(he[k])) bad(`UI slots differ for ${k}`);

const termIds = new Set(TERMS.map((t) => t.id));
const checkLinks = (text, where) => {
  for (const m of text.matchAll(/\[\[term:([a-z0-9-]+)\|([^\]]+)\]\]/g)) if (!termIds.has(m[1])) bad(`${where}: unknown term ${m[1]}`);
};

for (const u of UNITS) {
  const src = getLesson(u.id);
  const tr = LESSONS_EN[u.id];
  if (!tr) { bad(`no English lesson for ${u.id}`); continue; }
  if (tr.steps.length !== src.steps.length) bad(`${u.id}: ${tr.steps.length} English steps vs ${src.steps.length}`);
  if (Boolean(tr.iihfNote) !== Boolean(src.iihfNote)) bad(`${u.id}: iihfNote presence differs`);
  src.steps.forEach((s, i) => {
    const t = tr.steps[i];
    if (!t?.heading || !t?.body) return bad(`${u.id}#${i}: missing heading/body`);
    checkLinks(t.body, `${u.id}#${i}`);
    const srcLinks = [...s.body.matchAll(/\[\[term:([a-z0-9-]+)\|/g)].map((m) => m[1]).sort().join();
    const trLinks = [...t.body.matchAll(/\[\[term:([a-z0-9-]+)\|/g)].map((m) => m[1]).sort().join();
    if (srcLinks !== trLinks) bad(`${u.id}#${i}: term links differ (${srcLinks} vs ${trLinks})`);
    const n = s.scene?.labels?.length ?? 0;
    if ((t.labels?.length ?? 0) !== n) bad(`${u.id}#${i}: ${t.labels?.length ?? 0} labels vs ${n}`);
    if (Boolean(s.figure?.label) !== Boolean(t.figureLabel)) bad(`${u.id}#${i}: figure label mismatch`);
  });
}

for (const q of ALL_QUESTIONS) {
  const t = QUIZ_EN[q.id];
  if (!t) { bad(`no English quiz ${q.id}`); continue; }
  if (t.options.length !== q.options.length) bad(`${q.id}: option count differs`);
  if (!t.prompt || !t.explain) bad(`${q.id}: empty text`);
  if (new Set(t.options).size !== t.options.length) bad(`${q.id}: duplicate English options`);
  if (!(q.answer in q.options)) bad(`${q.id}: answer out of range`);
}
for (const id of Object.keys(QUIZ_EN)) if (!ALL_QUESTIONS.some((q) => q.id === id)) bad(`English quiz ${id} has no source`);

for (const t of TERMS) if (!SHORT_EN[t.id]) bad(`no English short for term ${t.id}`);
for (const s of SIGNALS) if (!SIGNALS_EN[s.id]) bad(`no English text for signal ${s.id}`);
for (const u of UNITS) if (!u.titleEn || !u.subEn) bad(`unit ${u.id}: missing English title/sub`);

// Everything must still build for both languages, and no Hebrew may leak into English output.
const HEB = /[֐-׿]/;
const walk = (v, where) => {
  if (typeof v === "string") { if (HEB.test(v)) bad(`Hebrew in English content at ${where}: ${v.slice(0, 40)}`); }
  else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${where}[${i}]`));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, `${where}.${k}`);
};
const enc = getContent("en");
getContent("he");
walk(enc.units, "units"); walk(enc.terms.map(({ searchText, ...r }) => r), "terms"); walk(enc.categories, "categories");
walk(enc.signals, "signals"); walk(enc.allQuestions.map(({ scene, ...r }) => r), "questions");
for (const u of enc.units) walk(enc.getLesson(u.id), `lesson ${u.id}`);
walk(en, "ui.en");

if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`i18n OK: ${Object.keys(en).length} UI keys, ${UNITS.length} lessons, ${ALL_QUESTIONS.length} questions, ${TERMS.length} terms, ${SIGNALS.length} signals`);

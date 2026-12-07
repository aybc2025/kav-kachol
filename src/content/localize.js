// Turns the Hebrew source content into the shape the UI renders, for one language.
// Hebrew is the source of truth for structure (scene geometry, answers, arm polylines);
// English text comes from content/en/* and is merged in by id or step index.
import { UNITS } from "./units.js";
import { TERMS, CATEGORIES } from "./glossary.js";
import { SIGNALS } from "./signals.js";
import { getLesson } from "./lessons/index.js";
import { ALL_QUESTIONS, unitOfQuestion } from "./quizzes/index.js";
import LESSONS_EN from "./en/lessons.js";
import { SHORT_EN, CATEGORY_LABELS_EN } from "./en/glossary.js";
import { SIGNALS_EN } from "./en/signals.js";
import { QUIZ_EN } from "./en/quizzes.js";

const cache = new Map();

function build(lang) {
  const en = lang === "en";

  const units = UNITS.map((u) => ({ id: u.id, num: u.num, title: en ? u.titleEn : u.title, sub: en ? u.subEn : u.sub }));
  const unitById = new Map(units.map((u) => [u.id, u]));

  // Hebrew UI shows the Hebrew term with the English one as a secondary line; English UI shows English only.
  const terms = TERMS.map((t) => ({
    id: t.id,
    title: en ? t.en : t.he,
    alt: en ? null : t.en,
    short: en ? SHORT_EN[t.id] : t.short,
    category: t.category,
    unit: t.unit,
    searchText: `${t.he} ${t.en}`,
  }));
  const termById = new Map(terms.map((t) => [t.id, t]));

  const categories = CATEGORIES.map((c) => ({ id: c.id, label: en ? CATEGORY_LABELS_EN[c.id] : c.label }));

  const signals = SIGNALS.map((s) => ({
    id: s.id,
    title: en ? s.en : s.he,
    alt: en ? null : s.en,
    how: en ? SIGNALS_EN[s.id].how : s.how,
    meaning: en ? SIGNALS_EN[s.id].meaning : s.meaning,
    arms: s.arms,
    motion: s.motion,
  }));
  const signalById = new Map(signals.map((s) => [s.id, s]));

  const lessonCache = new Map();
  const lesson = (unitId) => {
    if (lessonCache.has(unitId)) return lessonCache.get(unitId);
    const src = getLesson(unitId);
    let out = src;
    if (src && en) {
      const tr = LESSONS_EN[unitId];
      out = {
        ...src,
        iihfNote: tr.iihfNote ?? null,
        steps: src.steps.map((step, i) => {
          const s = tr.steps[i];
          const next = { ...step, heading: s.heading, body: s.body };
          if (step.scene?.labels) {
            next.scene = { ...step.scene, labels: step.scene.labels.map((l, j) => ({ ...l, text: s.labels[j] })) };
          }
          if (step.figure?.label) next.figure = { ...step.figure, label: s.figureLabel };
          return next;
        }),
      };
    }
    lessonCache.set(unitId, out);
    return out;
  };

  const questions = ALL_QUESTIONS.map((q) => {
    if (!en) return q;
    const tr = QUIZ_EN[q.id];
    return { ...q, prompt: tr.prompt, options: tr.options, explain: tr.explain };
  });
  const quizByUnit = new Map();
  for (const q of questions) {
    const unitId = unitOfQuestion(q.id);
    if (!quizByUnit.has(unitId)) quizByUnit.set(unitId, []);
    quizByUnit.get(unitId).push(q);
  }

  return {
    units,
    getUnit: (id) => unitById.get(id) ?? null,
    nextUnit: (id) => {
      const i = units.findIndex((u) => u.id === id);
      return i >= 0 && i < units.length - 1 ? units[i + 1] : null;
    },
    getLesson: lesson,
    allQuestions: questions,
    getQuiz: (unitId) => quizByUnit.get(unitId) ?? null,
    getQuestionsByIds: (ids) => {
      const wanted = new Set(ids);
      return questions.filter((q) => wanted.has(q.id));
    },
    terms,
    getTerm: (id) => termById.get(id) ?? null,
    categories,
    signals,
    getSignal: (id) => signalById.get(id) ?? null,
  };
}

export function getContent(lang) {
  if (!cache.has(lang)) cache.set(lang, build(lang));
  return cache.get(lang);
}

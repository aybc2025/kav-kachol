import { Fragment } from "react";

const SLOT = /\{(\w+)\}/g;

// Picks the message template: a plain string, or { one, other } by values.n.
function template(msg, values) {
  if (msg !== null && typeof msg === "object") return values.n === 1 ? msg.one : msg.other;
  return msg;
}

// Plain-string formatting, for attributes, titles and anything that must be text.
export function format(msg, values = {}) {
  return template(msg, values).replace(SLOT, (_, k) => String(values[k] ?? ""));
}

// Element formatting: every filled-in value (numbers, years, times) is isolated as LTR,
// so Hebrew text can't flip "3 / 9" or "2025-26". Harmless in English.
export function formatNodes(msg, values = {}) {
  const parts = template(msg, values).split(SLOT);
  // split with one capture group alternates: text, key, text, key, ...
  return parts.map((part, i) => (
    <Fragment key={i}>
      {i % 2 === 0 ? (
        part
      ) : (
        <span className="ltr">{String(values[part] ?? "")}</span>
      )}
    </Fragment>
  ));
}

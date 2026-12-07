// The tone of each scene `call` (the label itself comes from the i18n keys "call.<name>").
// tone: "bad" (whistle / violation, red), "ok" (play on, green), "info" (neutral).
export const CALLS = {
  offside: { tone: "bad" },
  onside: { tone: "ok" },
  icing: { tone: "bad" },
  noicing: { tone: "ok" },
  goal: { tone: "ok" },
  nogoal: { tone: "bad" },
  delayed: { tone: "info" },
  penalty: { tone: "bad" },
};

export function isViolation(call) {
  return CALLS[call]?.tone === "bad";
}

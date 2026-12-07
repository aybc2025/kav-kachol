// The order here is the learning order shown on the home screen.
export const UNITS = [
  { id: "basics", num: 1, title: "המשחק בקצרה", titleEn: "The basics", sub: "6 שחקנים, 3 שלישים", subEn: "6 players, 3 periods" },
  { id: "rink", num: 2, title: "המגרש", titleEn: "The rink", sub: "אזורים וקווים", subEn: "Zones and lines" },
  { id: "faceoff", num: 3, title: "פייס-אוף", titleEn: "Faceoffs", sub: "תשע נקודות על הקרח", subEn: "Nine dots on the ice" },
  { id: "offside", num: 4, title: "נבדל", titleEn: "Offside", sub: "Offside", subEn: "Entering before the puck" },
  { id: "icing", num: 5, title: "איסינג", titleEn: "Icing", sub: "Icing", subEn: "Shooting it down the ice" },
  { id: "penalties", num: 6, title: "עונשים", titleEn: "Penalties", sub: "Penalties", subEn: "Minors, majors, power plays" },
  { id: "goals", num: 7, title: "שער או לא שער", titleEn: "Goals & reviews", sub: "בעיטה, מקל גבוה, וידאו", subEn: "Kicks, high sticks, video" },
  { id: "overtime", num: 8, title: "הארכה ופנדלים", titleEn: "Overtime & shootout", sub: "3 נגד 3, שוטאאוט, פלייאוף", subEn: "3-on-3, shootout, playoffs" },
  { id: "signals", num: 9, title: "סימני השופטים", titleEn: "Referee signals", sub: "מה רואים בשידור", subEn: "What you see on TV" },
];

export function getUnit(id) {
  return UNITS.find((u) => u.id === id) ?? null;
}

export function nextUnit(id) {
  const i = UNITS.findIndex((u) => u.id === id);
  return i >= 0 && i < UNITS.length - 1 ? UNITS[i + 1] : null;
}

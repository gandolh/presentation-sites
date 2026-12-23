export type Intent = "stop" | "start" | "services" | "prices" | "booking" | "location" | "greeting" | "unknown";

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[ăâ]/g, "a")
    .replace(/[î]/g, "i")
    .replace(/[șş]/g, "s")
    .replace(/[țţ]/g, "t")
    .trim();
}

// These leave wherever they stand: missing somebody who wants out is worse than one opt-out too many.
const STOP_WORDS = ["stop", "dezabonare", "renunt", "renunta"];
// These sign up alone or as the first word of a message.
const START_FIRST_WORDS = ["start", "abonare"];
// "nu", "da" and "revin" open many ordinary sentences, so these count only as the whole message.
const REFUSALS = ["nu", "nu multumesc", "nu mersi", "nu vreau", "nu mai vreau"];
const STOP_ANSWERS = REFUSALS.flatMap((refusal) => [refusal, `${refusal} va rog`, `${refusal} te rog`]);
const START_ANSWERS = ["da", "da multumesc", "da va rog", "revin"];

export function detectIntent(rawText: string): Intent {
  const t = normalize(rawText);
  if (t.length === 0) return "greeting";

  const words = t.split(/[^a-z0-9]+/).filter(Boolean);
  const [first = ""] = words;
  const answer = words.join(" ");

  if (words.some((w) => STOP_WORDS.includes(w)) || STOP_ANSWERS.includes(answer)) return "stop";
  if (START_FIRST_WORDS.includes(first) || START_ANSWERS.includes(answer)) return "start";

  if (t === "1" || /\bservic/.test(t)) return "services";
  if (t === "2" || /\bpret/.test(t) || /\btarif/.test(t) || /\bcost/.test(t)) return "prices";
  if (t === "3" || /\bprogram(are|area|ari|arile|arii)?\b/.test(t) || /\brezerv/.test(t)) return "booking";
  if (t === "4" || /\blocat/.test(t) || /\badres/.test(t) || /\bunde\b/.test(t) || /\bharta/.test(t)) return "location";

  if (/\bbun[aă]?\b/.test(t) || /\bsalut\b/.test(t) || /\bbuna ziua\b/.test(t)) return "greeting";

  return "unknown";
}

export function isStop(text: string): boolean {
  return detectIntent(text) === "stop";
}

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

const STOP_WORDS = ["stop", "nu", "dezabonare", "renunt", "renunta"];
const START_WORDS = ["start", "da", "abonare", "revin"];

export function detectIntent(rawText: string): Intent {
  const t = normalize(rawText);
  if (t.length === 0) return "greeting";

  const words = t.split(/[^a-z0-9]+/).filter(Boolean);
  const hasWord = (list: string[]) => words.some((w) => list.includes(w));

  if (hasWord(STOP_WORDS)) return "stop";
  if (hasWord(START_WORDS)) return "start";

  if (t === "1" || /\bservic/.test(t)) return "services";
  if (t === "2" || /\bpret/.test(t) || /\btarif/.test(t) || /\bcost/.test(t)) return "prices";
  if (t === "3" || /\bprogram(are|ari)?\b/.test(t) || /\brezerv/.test(t)) return "booking";
  if (t === "4" || /\blocat/.test(t) || /\badres/.test(t) || /\bunde\b/.test(t) || /\bharta/.test(t)) return "location";

  if (/\bbun[aă]?\b/.test(t) || /\bsalut\b/.test(t) || /\bbuna ziua\b/.test(t)) return "greeting";

  return "unknown";
}

export function isStop(text: string): boolean {
  return detectIntent(text) === "stop";
}

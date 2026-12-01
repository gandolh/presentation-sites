export const WHATSAPP_E164 =
  (typeof process !== "undefined" ? process.env.SALON_WHATSAPP_E164 : undefined) ?? "40700000000";

export const WHATSAPP_BOOKING_URL = `https://wa.me/${WHATSAPP_E164}`;

export type ReplyIntent =
  "greeting" | "servicii" | "preturi" | "programare" | "locatie" | "program" | "stop" | "fallback";

interface DayHours {
  open: number;
  close: number;
}
const hm = (h: number, m = 0) => h * 60 + m;
const HOURS: Record<number, DayHours | null> = {
  0: null,
  1: { open: hm(9), close: hm(19) },
  2: { open: hm(9), close: hm(19) },
  3: { open: hm(9), close: hm(19) },
  4: { open: hm(9), close: hm(19) },
  5: { open: hm(9), close: hm(19) },
  6: { open: hm(10), close: hm(16) },
};

const WEEKDAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export function isWithinBusinessHours(timestampMs: number): boolean {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Bucharest",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date(timestampMs));

  const get = (t: string) => parts.find((p) => p.type === t)?.value;
  const weekdayName = get("weekday") ?? "";
  const hour = Number(get("hour") ?? "0");
  const minute = Number(get("minute") ?? "0");

  const day = WEEKDAY_INDEX[weekdayName];
  if (day === undefined) return false;

  const window = HOURS[day];
  if (!window) return false;
  const mins = hm(hour, minute);
  return mins >= window.open && mins < window.close;
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[ăâ]/g, "a")
    .replace(/î/g, "i")
    .replace(/[șş]/g, "s")
    .replace(/[țţ]/g, "t")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .trim();
}

const STOP_WORDS = ["stop", "dezabonare", "renunt", "renunta", "nu ma mai contacta"];
export function isStopKeyword(text: string): boolean {
  const n = normalize(text);
  return STOP_WORDS.some((w) => n === w || new RegExp(`\\b${w}\\b`).test(n));
}

const INTENT_KEYWORDS: { intent: ReplyIntent; words: string[] }[] = [
  {
    intent: "programare",
    words: ["programare", "programari", "rezervare", "rezerva", "booking", "vreau o programare"],
  },
  { intent: "preturi", words: ["pret", "preturi", "tarif", "tarife", "cat costa", "costa"] },
  { intent: "servicii", words: ["servicii", "serviciu", "ce faceti", "ce oferiti", "gel", "manichiura", "nail art"] },
  { intent: "locatie", words: ["locatie", "adresa", "unde sunteti", "unde va aflati", "harta"] },
  { intent: "program", words: ["program", "orar", "ore", "deschis", "inchis", "cand sunteti"] },
];

const GREETINGS = ["salut", "buna", "hello", "hey", "noroc", "buna ziua", "neata"];

export function detectIntent(rawText: string): ReplyIntent {
  const text = rawText.trim();
  if (!text) return "greeting";
  if (isStopKeyword(text)) return "stop";

  const payload = normalize(text);

  const byPayload: Record<string, ReplyIntent> = {
    servicii: "servicii",
    preturi: "preturi",
    programare: "programare",
    locatie: "locatie",
    program: "program",
  };
  const tapped = byPayload[payload];
  if (tapped) return tapped;

  for (const { intent, words } of INTENT_KEYWORDS) {
    if (words.some((w) => payload.includes(normalize(w)))) return intent;
  }

  if (GREETINGS.some((g) => payload.includes(normalize(g)))) return "greeting";

  return "fallback";
}

const HUMAN_HANDOFF = "Dacă vrei să vorbești direct cu Ana, scrie-ne aici și revenim cu drag.";

const REPLIES: Record<Exclude<ReplyIntent, "stop">, string> = {
  greeting:
    "Bună și bine ai venit la Ana Saloon! 💅 Spune-mi cu ce te pot ajuta: " +
    "Servicii, Prețuri, Programare sau Locație. " +
    `Pentru o programare, scrie-mi pe WhatsApp: ${WHATSAPP_BOOKING_URL}`,
  servicii:
    "La Ana Saloon te răsfățăm cu: manichiură semipermanentă, construcție gel " +
    "și nail art — totul îngrijit, cu produse de calitate. " +
    `Vrei o programare? Hai pe WhatsApp: ${WHATSAPP_BOOKING_URL}`,
  preturi:
    "Prețurile diferă în funcție de serviciu și model. Îți pregătesc cu drag o " +
    "ofertă potrivită pentru tine — spune-mi ce îți dorești. " +
    `Pentru detalii și programare: ${WHATSAPP_BOOKING_URL}`,
  programare:
    "Ce bine, abia aștept să te văd! ✨ Programările le facem rapid pe WhatsApp, " +
    `într-un singur loc: ${WHATSAPP_BOOKING_URL} — îți confirm slotul acolo.`,
  locatie:
    "Ne găsești în Târgu-Jiu, Gorj. Îți trimit harta și detaliile exacte pe " +
    `WhatsApp când stabilim programarea: ${WHATSAPP_BOOKING_URL}`,
  program:
    "Program: Luni–Vineri 09:00–19:00, Sâmbătă 10:00–16:00, Duminică închis. " +
    `Pentru un slot liber, scrie-mi pe WhatsApp: ${WHATSAPP_BOOKING_URL}`,
  fallback:
    "Mulțumesc pentru mesaj! Te pot ajuta cu Servicii, Prețuri, Programare sau " +
    `Locație. ${HUMAN_HANDOFF} Pentru programare: ${WHATSAPP_BOOKING_URL}`,
};

export const AWAY_MESSAGE =
  "Mulțumesc pentru mesaj! 🌙 Acum suntem în afara programului " +
  "(Luni–Vineri 09:00–19:00, Sâmbătă 10:00–16:00). Îți răspundem de îndată ce " +
  `deschidem. Între timp, poți lăsa o programare pe WhatsApp: ${WHATSAPP_BOOKING_URL}`;

export const STOP_ACK =
  "Am notat — nu îți mai trimitem mesaje automate. Dacă vrei o programare " +
  `oricând, suntem aici pe WhatsApp: ${WHATSAPP_BOOKING_URL}. O zi frumoasă! 🤍`;

export function replyFor(intent: ReplyIntent): string {
  if (intent === "stop") return STOP_ACK;
  return REPLIES[intent];
}

export const ICE_BREAKERS: { question: string; payload: string }[] = [
  { question: "Ce servicii oferiți?", payload: "SERVICII" },
  { question: "Care sunt prețurile?", payload: "PRETURI" },
  { question: "Vreau o programare", payload: "PROGRAMARE" },
  { question: "Unde vă găsesc?", payload: "LOCATIE" },
];

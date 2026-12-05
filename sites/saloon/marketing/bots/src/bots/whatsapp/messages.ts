import type { ServiceKind } from "../../core/index.ts";

export type TemplateCategory = "utility" | "marketing";

export const TEMPLATES = {
  confirmation: "confirmare_programare",
  reminder: "reminder_programare",
  review: "multumire_recenzie",
} as const;

export type TemplateName = (typeof TEMPLATES)[keyof typeof TEMPLATES];

export const TEMPLATE_CATEGORY: Record<TemplateName, TemplateCategory> = {
  [TEMPLATES.confirmation]: "utility",
  [TEMPLATES.reminder]: "utility",
  [TEMPLATES.review]: "marketing",
};

export const SERVICE_LABELS: Record<ServiceKind, string> = {
  manichiura_semipermanenta: "Manichiură semipermanentă",
  gel_constructie: "Unghii cu gel (construcție)",
  nail_art: "Nail Art",
};

export const TEMPLATE_BODIES: Record<TemplateName, string> = {
  [TEMPLATES.confirmation]:
    "Bună, {{nume}}! 💅 Programarea ta la Ana Saloon pentru {{serviciu}} " +
    "pe {{data}} la ora {{ora}} este confirmată. Te așteptăm cu drag! " +
    "Dacă vrei să schimbi ceva, scrie-ne aici.",
  [TEMPLATES.reminder]:
    "Bună, {{nume}}! Îți reamintim cu drag că mâine te așteptăm la Ana Saloon " +
    "la ora {{ora}}. 💖 Dacă nu mai poți ajunge, anunță-ne aici, te rugăm.",
  [TEMPLATES.review]:
    "Mulțumim că ai trecut pe la Ana Saloon, {{nume}}! 🌸 Sperăm că ți-au " +
    "plăcut unghiile noi. Dacă ai un minut, ne-ai bucura enorm cu o părere: " +
    "{{link}} . Te așteptăm și data viitoare!",
};

export function greeting(): string {
  return [
    "Bună și bine ai venit la Unghii by Ana!",
    "",
    "Sunt Ana și fac manichiură în Târgu-Jiu. Cu ce te pot ajuta?",
    "",
    "1️⃣ Servicii",
    "2️⃣ Prețuri",
    "3️⃣ Programare",
    "4️⃣ Locație & program",
    "",
    "Scrie cuvântul (de ex. „Programare”) sau cifra. Oricând îți pot răspunde și personal.",
  ].join("\n");
}

export function servicesReply(): string {
  return [
    "Serviciile de la Unghii by Ana:",
    "",
    "• Manichiură (clasică & semipermanentă): îngrijită, rezistentă până la 3 săptămâni.",
    "• Unghii cu gel: construcție pe tipsuri sau șablon, aspect impecabil.",
    "• Nail Art: French, babyboomer, ombre, pictură manuală, adaptate stilului tău.",
    "",
    "Vrei să te programezi? Scrie „Programare”.",
  ].join("\n");
}

export function pricesReply(): string {
  return [
    "Prețuri orientative:",
    "",
    "• Manichiură: de la 80 lei",
    "• Unghii cu gel: de la 150 lei",
    "• Nail Art: de la 20 lei / unghie",
    "",
    "Prețul final depinde de design și lungime. Spune-mi ce îți dorești și îți zic exact.",
  ].join("\n");
}

export function bookingReply(): string {
  return [
    "Bine, hai să stabilim programarea.",
    "",
    "Spune-mi:",
    "• ce serviciu îți dorești,",
    "• ziua și ora care ți-ar conveni.",
    "",
    "Verific disponibilitatea și îți confirm imediat aici.",
  ].join("\n");
}

export function locationReply(): string {
  return [
    "Mă găsești în Târgu-Jiu, județul Gorj.",
    "",
    "Program:",
    "• Luni‒Vineri: 09:00‒19:00",
    "• Sâmbătă: 10:00‒16:00",
    "• Duminică: închis",
    "",
    "Pentru adresa exactă și hartă, intră pe site. Te aștept cu drag!",
  ].join("\n");
}

export function awayReply(): string {
  return [
    "Mulțumesc pentru mesaj! Acum sunt în afara programului și îți răspund cât de curând.",
    "",
    "Program: Luni‒Vineri 09:00‒19:00, Sâmbătă 10:00‒16:00.",
    "Lasă-mi aici ziua și ora dorite și îți răspund de îndată ce deschid.",
  ].join("\n");
}

export function handoffReply(): string {
  return "Am notat. Îți răspund eu, Ana, cât de repede pot.";
}

export function fallbackReply(): string {
  return [
    "Nu am înțeles mesajul.",
    "",
    "Poți scrie: Servicii, Prețuri, Programare sau Locație.",
    "Sau, dacă preferi, îți răspund personal. Spune-mi doar cu ce te pot ajuta.",
  ].join("\n");
}

export function optOutReply(): string {
  return [
    "Am înțeles, nu îți mai trimit mesaje.",
    "Dacă te răzgândești, scrie-mi oricând „START”. Toate cele bune de la Unghii by Ana!",
  ].join("\n");
}

import type { SiteOverridesOf } from "@sites/kit";

type Weekday = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
export type OpeningHours = {
  label: string;
  short: string;
  days: Weekday[];
} & ({ opens: string; closes: string; closed?: never } | { closed: true });

const HOURS: OpeningHours[] = [
  {
    label: "Luni‒Vineri",
    short: "L‒V",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "18:00",
  },
  { label: "Sâmbătă", short: "Sâ", days: ["Saturday"], opens: "09:00", closes: "14:00" },
  { label: "Duminică", short: "D", days: ["Sunday"], closed: true },
];

const defaults = {
  name: "BavAuto Gorj",
  tagline: "Specialiști BMW. Atelier de familie în Târgu-Jiu.",
  description:
    "Atelier independent specializat BMW în Târgu-Jiu, afacere de familie. Diagnoză, mecanică, revizii și codări, cu devize clare și termene respectate.",
  city: "Târgu-Jiu",
  county: "Gorj",
  country: "România",

  independence:
    "BavAuto Gorj este un atelier independent. Nu suntem dealer autorizat și nu avem nicio afiliere cu BMW AG. „BMW”, „M” și denumirile de modele sunt mărci înregistrate ale BMW AG, folosite aici doar pentru a descrie mașinile pe care le reparăm.",

  phone: "07XX XXX XXX",
  phoneE164: "40700000000",
  whatsappE164: "40700000000",
  email: "contact@bavauto.ro",
  address: "Str. Exemplu nr. X",
  postalCode: "210000",

  legal: {
    form: "SRL" as "SRL" | "PFA" | "II",
    legalName: "BavAuto Gorj S.R.L.",
    cui: "RO00000000",
    regNumber: "J18/000/2024",
    shareCapital: "200 RON",
    rarAuth: "Autorizație RAR nr. 0000/AAAA",
    dpoEmail: "contact@bavauto.ro",
    documentsUpdated: "24 decembrie 2026",
    dataRetention:
      "pe durata relației de prestare a serviciului + termenele fiscale legale pentru documentele de reparație; 30 de zile pentru solicitările de ofertă care nu se finalizează",
  },

  hours: HOURS,

  social: {
    facebook: "https://facebook.com/bavauto",
    instagram: "https://instagram.com/bavauto",
  },

  stats: {
    years: "5",
    family: "3",
  },

  geo: {
    lat: 45.0357,
    lng: 23.2748,
  },

  wip: {
    show: true,
    text: "Site în lucru. Pentru programări și oferte, sună-ne sau scrie-ne pe WhatsApp.",
  },
};

export function waLink(message?: string): string {
  const text =
    message ?? "Bună ziua! Aș dori o programare / un deviz pentru BMW-ul meu. Model și an: ___. Problema: ___.";
  return `https://wa.me/${site.whatsappE164}?text=${encodeURIComponent(text)}`;
}

export function telLink(): string {
  return `tel:+${site.phoneE164}`;
}

export type SiteOverrides = SiteOverridesOf<typeof defaults>;

const localModules = import.meta.glob<{ siteOverrides: SiteOverrides }>("./site.local.ts", { eager: true });
const overrides: SiteOverrides = Object.values(localModules)[0]?.siteOverrides ?? {};

export const site = {
  ...defaults,
  ...overrides,
  legal: { ...defaults.legal, ...overrides.legal },
  social: { ...defaults.social, ...overrides.social },
  stats: { ...defaults.stats, ...overrides.stats },
  geo: { ...defaults.geo, ...overrides.geo },
  wip: { ...defaults.wip, ...overrides.wip },
} as const;

export const hoursTable = site.hours.map((h) => ({
  day: h.label,
  value: h.closed ? "Închis" : `${h.opens}‒${h.closes}`,
}));

export const hoursReadout = site.hours.flatMap((h) => (h.closed ? [] : [`${h.short} ${h.opens}‒${h.closes}`]));

export const openingHoursSpecification = site.hours.flatMap((h) =>
  h.closed
    ? []
    : [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.days.length === 1 ? h.days[0] : h.days,
          opens: h.opens,
          closes: h.closes,
        },
      ],
);

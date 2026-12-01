import type { SiteOverridesOf } from "@sites/kit";

type Weekday = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
export type OpeningHours = {
  label: string;
  days: Weekday[];
} & ({ opens: string; closes: string; closed?: never } | { closed: true });

const HOURS: OpeningHours[] = [
  {
    label: "Luni - Vineri",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "19:00",
  },
  { label: "Sâmbătă", days: ["Saturday"], opens: "10:00", closes: "16:00" },
  { label: "Duminică", days: ["Sunday"], closed: true },
];

const defaults = {
  name: "Unghii by Ana",
  tagline: "Unghii care vorbesc despre tine",
  description: "Manichiură personalizată lângă Târgu-Jiu, dedicată fiecărei cliente în parte.",
  city: "Târgu-Jiu",
  county: "Gorj",
  country: "România",

  phone: "07XX XXX XXX",
  phoneE164: "40700000000",
  whatsappE164: "40700000000",
  email: "contact@anasaloon.ro",
  address: "Str. Exemplu nr. X",
  postalCode: "210000",

  legal: {
    form: "SRL" as "SRL" | "PFA" | "II",
    legalName: "Ana Saloon S.R.L.",
    cui: "RO00000000",
    regNumber: "J18/000/2024",
    shareCapital: "200 RON",
    dpoEmail: "contact@anasaloon.ro",
    documentsUpdated: "29 mai 2026",
    dataRetention: "12 luni de la ultima programare (30 de zile pentru solicitările care nu se finalizează)",
  },

  hours: HOURS,

  social: {
    instagram: "https://instagram.com/anasaloon",
    facebook: "https://facebook.com/anasaloon",
    tiktok: "https://tiktok.com/@anasaloon",
  },

  stats: {
    years: "3+",
  },

  geo: {
    lat: 45.0357,
    lng: 23.2748,
  },
};

export function waLink(message?: string): string {
  const text = message ?? "Bună, Ana! Aș dori o programare. Când ai un loc liber?";
  return `https://wa.me/${site.whatsappE164}?text=${encodeURIComponent(text)}`;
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
} as const;

export const hoursTable = site.hours.map((h) => ({
  day: h.label,
  value: h.closed ? "Închis" : `${h.opens} - ${h.closes}`,
}));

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

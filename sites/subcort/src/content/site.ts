import type { SiteOverridesOf } from "@sites/kit";

const defaults = {
  name: "Subcort",
  tagline: "Corturi pentru evenimente, montate la tine acasă. Pentru orice ocazie.",
  description:
    "Subcort închiriază și montează corturi pentru evenimente în Gorj și Oltenia. Aducem cortul la tine, îl montăm exact cum vrei și asigurăm încălzire sau răcire, în funcție de sezon.",
  city: "Târgu-Jiu",
  county: "Gorj",
  region: "Oltenia",
  country: "România",

  phone: "07XX XXX XXX",
  phoneE164: "40700000000",
  email: "contact@subcort.ro",
  address: "Str. Exemplu nr. X",
  postalCode: "210000",

  legal: {
    form: "SRL" as "SRL" | "PFA" | "II",
    legalName: "Subcort S.R.L.",
    cui: "RO00000000",
    regNumber: "J18/000/2024",
    shareCapital: "200 RON",
    dpoEmail: "contact@subcort.ro",
    documentsUpdated: "5 iunie 2026",
    dataRetention:
      "pe durata relației de prestare a serviciului + termenele fiscale legale; 30 de zile pentru solicitările care nu se finalizează",
  },

  demo: {
    show: true,
    text: "Site demonstrativ. Datele de contact și firma sunt fictive (concept de prezentare).",
  },

  hours: [
    { day: "Luni‒Vineri", value: "09:00‒18:00" },
    { day: "Sâmbătă", value: "09:00‒14:00" },
    { day: "Duminică", value: "Doar pe bază de programare" },
  ],

  social: {
    facebook: "https://facebook.com/subcort",
    instagram: "https://instagram.com/subcort",
  },

  geo: {
    lat: 45.0357,
    lng: 23.2748,
  },
};

export type SiteOverrides = SiteOverridesOf<typeof defaults>;

const localModules = import.meta.glob<{ siteOverrides: SiteOverrides }>("./site.local.ts", { eager: true });
const overrides: SiteOverrides = Object.values(localModules)[0]?.siteOverrides ?? {};

export const site = {
  ...defaults,
  ...overrides,
  legal: { ...defaults.legal, ...overrides.legal },
  social: { ...defaults.social, ...overrides.social },
  geo: { ...defaults.geo, ...overrides.geo },
  demo: { ...defaults.demo, ...overrides.demo },
} as const;

export function telLink(): string {
  return `tel:+${site.phoneE164}`;
}

import type { SiteOverridesOf } from "@sites/kit";

export type Phone = { label: string; display: string; e164: string };

const defaults = {
  name: "AXA Tractări",
  shortName: "AXA",
  tagline: "Tractări auto pe platformă, non-stop, în toată Oltenia.",
  description:
    "AXA Tractări asigură tractări auto pe platformă omologată, non-stop, în Gorj, Dolj, Vâlcea, Olt și Mehedinți. Intervenție rapidă, prețuri transparente. Sunați 24/7.",
  city: "Târgu-Jiu",
  county: "Gorj",
  region: "Oltenia",
  country: "România",
  counties: ["Gorj", "Dolj", "Vâlcea", "Olt", "Mehedinți"],

  responseMinutes: 30,

  phones: [
    { label: "Ionuț P.", display: "07XX XXX XX1", e164: "40700000001" },
    { label: "Andrei M.", display: "07XX XXX XX2", e164: "40700000002" },
    { label: "Vasile T.", display: "07XX XXX XX3", e164: "40700000003" },
  ] as [Phone, ...Phone[]],

  email: "contact@axatractari.ro",
  address: "Str. Exemplu nr. X",
  postalCode: "210000",

  legal: {
    form: "SRL" as "SRL" | "PFA" | "II",
    legalName: "AXA Tractări S.R.L.",
    cui: "RO00000000",
    regNumber: "J18/000/2026",
    shareCapital: "200 RON",
    dpoEmail: "contact@axatractari.ro",
    documentsUpdated: "14 iunie 2026",
    dataRetention:
      "pe durata relației de prestare a serviciului + termenele fiscale legale; 30 de zile pentru solicitările care nu se finalizează",
  },

  demo: {
    show: true,
    text: "Site demonstrativ. Firma și numerele de telefon sunt fictive (concept de prezentare).",
  },

  social: {
    facebook: "https://facebook.com/axatractari",
    instagram: "https://instagram.com/axatractari",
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

export function telLink(e164: string): string {
  return `tel:+${e164}`;
}

export const phones: Phone[] = site.phones as unknown as Phone[];

export const primaryPhone: Phone = defaults.phones[0];

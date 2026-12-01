import type { CampaignObjective } from "../../core/index.ts";

export const SALON_CITY = "Târgu-Jiu";
export const SALON_GEO_RADIUS_KM = 15;
export const SALON_MIN_AGE = 18;

export interface CampaignPreset {
  key: string;
  platform: "meta" | "tiktok";
  objective: CampaignObjective;
  requestedDailyMinor: number;
  creativeRef: string;
  copyRo: string;
  leadGen: boolean;
}

export const PRESETS: readonly CampaignPreset[] = [
  {
    key: "boost-best-reel",
    platform: "meta",
    objective: "OUTCOME_ENGAGEMENT",
    requestedDailyMinor: 3000,
    creativeRef: "organic:top-reel-this-week",
    copyRo:
      "Cele mai iubite manichiuri de la Ana Saloon, Târgu-Jiu. " +
      "Vezi clipul săptămânii și inspiră-te pentru următoarea ta programare. " +
      "Scrie-ne pe WhatsApp pentru detalii.",
    leadGen: false,
  },
  {
    key: "click-to-whatsapp",
    platform: "meta",
    objective: "OUTCOME_LEADS",
    requestedDailyMinor: 4000,
    creativeRef: "static:booking-card-ro",
    copyRo:
      "Vrei unghii care vorbesc despre tine? La Ana Saloon, în Târgu-Jiu, " +
      "te așteptăm cu drag. Apasă pe buton și scrie-ne pe WhatsApp ca să-ți " +
      "găsim împreună ora potrivită.",
    leadGen: true,
  },
];

export function getPreset(key: string): CampaignPreset | undefined {
  return PRESETS.find((p) => p.key === key);
}

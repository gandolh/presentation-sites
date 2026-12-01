import type { BotName } from "./types.ts";
import type { LogLevel } from "./logger.ts";

export interface RetentionConfig {
  appointmentDays: number;
  enquiryDays: number;
}

export interface BudgetCaps {
  dailyMinor: number;
  lifetimeMinor: number;
}

export interface Config {
  mockMode: boolean;
  logLevel: LogLevel;
  port: number;
  basePath: string;

  enabled: Record<BotName, boolean>;
  adsSpendEnabled: boolean;

  budget: BudgetCaps;
  retention: RetentionConfig;

  dbPath: string;

  salonWhatsAppE164: string;

  publishSpacingMs: number;

  secrets: {
    metaAppSecret: string | undefined;
    metaVerifyToken: string | undefined;
    whatsappToken: string | undefined;
    whatsappPhoneNumberId: string | undefined;
    igPageToken: string | undefined;
    fbPageId: string | undefined;
    adsAccessToken: string | undefined;
    adsAccountId: string | undefined;
    tiktokAccessToken: string | undefined;
    notifyTo: string | undefined;
  };
}

function bool(v: string | undefined, dflt: boolean): boolean {
  if (v === undefined) return dflt;
  return v === "1" || v.toLowerCase() === "true";
}

function int(v: string | undefined, dflt: number): number {
  const n = v === undefined ? NaN : Number(v);
  return Number.isFinite(n) ? n : dflt;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  return {
    mockMode: bool(env.BOTS_MOCK_MODE, true),
    logLevel: (env.LOG_LEVEL as LogLevel) ?? "info",
    port: int(env.PORT, 8787),
    basePath: env.BASE_PATH ?? "/bots",

    enabled: {
      whatsapp: bool(env.BOT_WHATSAPP_ENABLED, false),
      responses: bool(env.BOT_RESPONSES_ENABLED, false),
      scheduler: bool(env.BOT_SCHEDULER_ENABLED, false),
      campaigns: bool(env.BOT_CAMPAIGNS_ENABLED, false),
    },
    adsSpendEnabled: bool(env.ADS_SPEND_ENABLED, false),

    budget: {
      dailyMinor: int(env.ADS_DAILY_CAP_MINOR, 5000),
      lifetimeMinor: int(env.ADS_LIFETIME_CAP_MINOR, 150000),
    },
    retention: {
      appointmentDays: int(env.RETENTION_APPOINTMENT_DAYS, 365),
      enquiryDays: int(env.RETENTION_ENQUIRY_DAYS, 30),
    },

    dbPath: env.DB_PATH ?? "./data/bots.sqlite",

    salonWhatsAppE164: env.SALON_WHATSAPP_E164 ?? "40700000000",

    publishSpacingMs: int(env.PUBLISH_SPACING_MS, bool(env.BOTS_MOCK_MODE, true) ? 0 : 90_000),

    secrets: {
      metaAppSecret: env.META_APP_SECRET,
      metaVerifyToken: env.META_VERIFY_TOKEN,
      whatsappToken: env.WHATSAPP_TOKEN,
      whatsappPhoneNumberId: env.WHATSAPP_PHONE_NUMBER_ID,
      igPageToken: env.IG_PAGE_TOKEN,
      fbPageId: env.FB_PAGE_ID,
      adsAccessToken: env.ADS_ACCESS_TOKEN,
      adsAccountId: env.ADS_ACCOUNT_ID,
      tiktokAccessToken: env.TIKTOK_ACCESS_TOKEN,
      notifyTo: env.NOTIFY_TO,
    },
  };
}

export function assertSecretsForLive(config: Config): void {
  if (config.mockMode) return;
  const required: (keyof Config["secrets"])[] = ["metaAppSecret", "metaVerifyToken"];
  const missing = required.filter((k) => !config.secrets[k]);
  if (missing.length > 0) {
    throw new Error(`Missing required secrets for live mode: ${missing.join(", ")}`);
  }
}

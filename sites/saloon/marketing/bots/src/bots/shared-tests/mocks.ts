import {
  createMockSenders,
  createInMemoryDb,
  type Appointment,
  type Lead,
  type ScheduledPost,
  type CampaignDraft,
  type InboundMessage,
  type OutboundMessage,
  type Platform,
} from "../../core/index.ts";

export { createMockSenders, createInMemoryDb };

export const FIXED_NOW_ISO = "2026-03-15T07:00:00.000Z";
export const FIXED_NOW_MS = Date.parse(FIXED_NOW_ISO);

export const FIXED_LATER_ISO = "2026-03-15T08:00:00.000Z";

export const SAMPLE_PHONE_E164 = "40755123456";

type Overrides<T> = Partial<T>;

export function sampleAppointment(overrides: Overrides<Appointment> = {}): Appointment {
  return {
    id: "appt_0001",
    phoneE164: SAMPLE_PHONE_E164,
    clientName: "Maria Popescu",
    service: "manichiura_semipermanenta",
    startsAt: FIXED_LATER_ISO,
    status: "confirmed",
    createdAt: FIXED_NOW_ISO,
    lastInteractionAt: FIXED_NOW_ISO,
    ...overrides,
  };
}

export function sampleLead(overrides: Overrides<Lead> = {}): Lead {
  return {
    id: "lead_0001",
    platform: "instagram",
    phoneE164: SAMPLE_PHONE_E164,
    clientName: "Ioana Ionescu",
    message: "Bună! Vreau o programare pentru unghii.",
    marketingOptIn: "unknown",
    createdAt: FIXED_NOW_ISO,
    ...overrides,
  };
}

export function sampleScheduledPost(overrides: Overrides<ScheduledPost> = {}): ScheduledPost {
  return {
    id: "post_0001",
    assetRef: "/srv/ana-saloon/assets/reel-001.mp4",
    captionRo: "Manichiură nouă la Ana Saloon, Târgu-Jiu. Programează-te pe WhatsApp!",
    targets: ["instagram", "facebook"],
    publishAt: FIXED_LATER_ISO,
    status: "queued",
    ...overrides,
  };
}

export function sampleCampaignDraft(overrides: Overrides<CampaignDraft> = {}): CampaignDraft {
  return {
    id: "camp_0001",
    platform: "meta",
    presetKey: "local_leads_targu_jiu",
    objective: "OUTCOME_LEADS",
    status: "PAUSED",
    dailyBudgetMinor: 3000,
    currency: "RON",
    audience: { geoRadiusKm: 15, city: "Târgu-Jiu", minAge: 18 },
    creativeRef: "/srv/ana-saloon/assets/ad-creative-001.jpg",
    copyRo: "Unghii impecabile la Ana Saloon. Programează-te azi!",
    createdAt: FIXED_NOW_ISO,
    approvalState: "awaiting_review",
    ...overrides,
  };
}

export function sampleOutboundMessage(overrides: Overrides<OutboundMessage> = {}): OutboundMessage {
  return {
    platform: "whatsapp",
    toId: SAMPLE_PHONE_E164,
    text: "Mulțumim! Te așteptăm la Ana Saloon.",
    kind: "service",
    ...overrides,
  };
}

export function sampleInboundMessage(overrides: Overrides<InboundMessage> = {}): InboundMessage {
  return {
    platform: "whatsapp",
    fromId: SAMPLE_PHONE_E164,
    text: "Programare",
    timestampMs: FIXED_NOW_MS,
    withinServiceWindow: true,
    ...overrides,
  };
}

export const ALL_PLATFORMS: readonly Platform[] = ["whatsapp", "instagram", "facebook", "tiktok"];

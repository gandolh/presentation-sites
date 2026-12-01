export type Platform = "whatsapp" | "instagram" | "facebook" | "tiktok";

export type BotName = "whatsapp" | "responses" | "scheduler" | "campaigns";

export type OptInStatus = "opted_in" | "opted_out" | "unknown";

export type ServiceKind = "manichiura_semipermanenta" | "gel_constructie" | "nail_art";

export interface Appointment {
  id: string;
  phoneE164: string;
  clientName: string;
  service: ServiceKind;
  startsAt: string;
  status: "requested" | "confirmed" | "cancelled" | "completed" | "no_show";
  createdAt: string;
  lastInteractionAt: string;
  reminderSentAt?: string;
  confirmationSentAt?: string;
}

export interface Lead {
  id: string;
  platform: Platform;
  phoneE164?: string;
  clientName?: string;
  message?: string;
  marketingOptIn: OptInStatus;
  createdAt: string;
}

export interface InboundMessage {
  platform: Platform;
  fromId: string;
  text: string;
  timestampMs: number;
  withinServiceWindow: boolean;
  raw?: unknown;
}

export interface OutboundMessage {
  platform: Platform;
  toId: string;
  text: string;
  kind: "service" | "template";
  templateName?: string;
  templateParams?: Record<string, string>;
}

export interface ScheduledPost {
  id: string;
  assetRef: string;
  captionRo: string;
  targets: Platform[];
  publishAt: string;
  status: "queued" | "publishing" | "published" | "failed";
  results?: Partial<Record<Platform, { ok: boolean; externalId?: string; error?: string }>>;
}

export type CampaignObjective = "OUTCOME_ENGAGEMENT" | "OUTCOME_LEADS" | "OUTCOME_TRAFFIC";

export interface CampaignDraft {
  id: string;
  platform: "meta" | "tiktok";
  presetKey: string;
  objective: CampaignObjective;
  status: "PAUSED";
  dailyBudgetMinor: number;
  currency: "RON";
  audience: { geoRadiusKm: number; city: string; minAge: number };
  creativeRef: string;
  copyRo: string;
  createdAt: string;
  approvalState: "awaiting_review" | "approved_by_human" | "rejected";
}

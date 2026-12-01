import type { OutboundMessage, ScheduledPost, CampaignDraft, Platform } from "./types.ts";

export interface WhatsAppSender {
  sendMessage(msg: OutboundMessage): Promise<{ ok: boolean; externalId?: string }>;
  sendTemplate(
    toId: string,
    templateName: string,
    params: Record<string, string>,
  ): Promise<{ ok: boolean; externalId?: string }>;
}

export interface MetaMessagingSender {
  sendReply(msg: OutboundMessage): Promise<{ ok: boolean; externalId?: string }>;
  setIceBreakers(platform: Platform, items: { question: string; payload: string }[]): Promise<void>;
}

export interface ContentPublisher {
  publish(post: ScheduledPost, target: Platform): Promise<{ ok: boolean; externalId?: string; error?: string }>;
}

export interface MarketingClient {
  createPausedCampaign(draft: CampaignDraft): Promise<{ ok: boolean; draftId?: string; error?: string }>;
  pauseCampaign(externalId: string): Promise<{ ok: boolean }>;
  getInsights(externalId: string): Promise<{ spendMinor: number; results: number }>;
}

export interface Notifier {
  notify(subject: string, body: string): Promise<void>;
}

export interface Senders {
  whatsapp: WhatsAppSender;
  meta: MetaMessagingSender;
  publisher: ContentPublisher;
  marketing: MarketingClient;
  notifier: Notifier;
}

export interface SentLog {
  whatsappMessages: OutboundMessage[];
  whatsappTemplates: { toId: string; templateName: string; params: Record<string, string> }[];
  metaReplies: OutboundMessage[];
  iceBreakers: { platform: Platform; items: { question: string; payload: string }[] }[];
  published: { post: ScheduledPost; target: Platform }[];
  campaignDrafts: CampaignDraft[];
  pausedCampaigns: string[];
  notifications: { subject: string; body: string }[];
}

export function createMockSenders(): { senders: Senders; log: SentLog } {
  const log: SentLog = {
    whatsappMessages: [],
    whatsappTemplates: [],
    metaReplies: [],
    iceBreakers: [],
    published: [],
    campaignDrafts: [],
    pausedCampaigns: [],
    notifications: [],
  };

  let counter = 0;
  const nextId = (prefix: string) => `${prefix}_${++counter}`;

  const senders: Senders = {
    whatsapp: {
      async sendMessage(msg) {
        log.whatsappMessages.push(msg);
        return { ok: true, externalId: nextId("wa") };
      },
      async sendTemplate(toId, templateName, params) {
        log.whatsappTemplates.push({ toId, templateName, params });
        return { ok: true, externalId: nextId("wat") };
      },
    },
    meta: {
      async sendReply(msg) {
        log.metaReplies.push(msg);
        return { ok: true, externalId: nextId("meta") };
      },
      async setIceBreakers(platform, items) {
        log.iceBreakers.push({ platform, items });
      },
    },
    publisher: {
      async publish(post, target) {
        log.published.push({ post, target });
        return { ok: true, externalId: nextId("pub") };
      },
    },
    marketing: {
      async createPausedCampaign(draft) {
        if (draft.status !== "PAUSED") {
          return { ok: false, error: "refused: campaign must be PAUSED" };
        }
        log.campaignDrafts.push(draft);
        return { ok: true, draftId: nextId("camp") };
      },
      async pauseCampaign(externalId) {
        log.pausedCampaigns.push(externalId);
        return { ok: true };
      },
      async getInsights() {
        return { spendMinor: 0, results: 0 };
      },
    },
    notifier: {
      async notify(subject, body) {
        log.notifications.push({ subject, body });
      },
    },
  };

  return { senders, log };
}

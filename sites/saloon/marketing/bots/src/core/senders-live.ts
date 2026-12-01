import type {
  Senders,
  WhatsAppSender,
  MetaMessagingSender,
  ContentPublisher,
  MarketingClient,
  Notifier,
} from "./senders.ts";
import type { Config } from "./config.ts";
import type { Logger } from "./logger.ts";
import type { OutboundMessage, ScheduledPost, CampaignDraft, Platform } from "./types.ts";

const GRAPH = "https://graph.facebook.com";
const GRAPH_VERSION = "v21.0";

async function graphPost(url: string, token: string, body: Record<string, unknown>): Promise<Record<string, unknown>> {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });
  const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    throw new Error(`graph ${res.status}: ${JSON.stringify(json)}`);
  }
  return json;
}

async function graphGet(url: string, token: string): Promise<Record<string, unknown>> {
  const res = await fetch(url, { headers: { authorization: `Bearer ${token}` } });
  const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) throw new Error(`graph ${res.status}: ${JSON.stringify(json)}`);
  return json;
}

function need(value: string | undefined, name: string): string {
  if (!value) throw new Error(`missing required secret: ${name}`);
  return value;
}

function createWhatsAppSender(config: Config, log: Logger): WhatsAppSender {
  const phoneId = () => need(config.secrets.whatsappPhoneNumberId, "WHATSAPP_PHONE_NUMBER_ID");
  const token = () => need(config.secrets.whatsappToken, "WHATSAPP_TOKEN");
  const url = () => `${GRAPH}/${GRAPH_VERSION}/${phoneId()}/messages`;

  return {
    async sendMessage(msg: OutboundMessage) {
      const json = await graphPost(url(), token(), {
        messaging_product: "whatsapp",
        to: msg.toId,
        type: "text",
        text: { body: msg.text },
      });
      const id = (json.messages as { id?: string }[] | undefined)?.[0]?.id;
      log.debug("whatsapp message sent");
      return id ? { ok: true, externalId: id } : { ok: true };
    },

    async sendTemplate(toId, templateName, params) {
      const components =
        Object.keys(params).length > 0
          ? [
              {
                type: "body",
                parameters: Object.values(params).map((text) => ({ type: "text", text })),
              },
            ]
          : [];
      const json = await graphPost(url(), token(), {
        messaging_product: "whatsapp",
        to: toId,
        type: "template",
        template: {
          name: templateName,
          language: { code: "ro" },
          ...(components.length ? { components } : {}),
        },
      });
      const id = (json.messages as { id?: string }[] | undefined)?.[0]?.id;
      return id ? { ok: true, externalId: id } : { ok: true };
    },
  };
}

function createMetaMessagingSender(config: Config, log: Logger): MetaMessagingSender {
  const token = () => need(config.secrets.igPageToken, "IG_PAGE_TOKEN");

  return {
    async sendReply(msg: OutboundMessage) {
      const json = await graphPost(`${GRAPH}/${GRAPH_VERSION}/me/messages`, token(), {
        recipient: { id: msg.toId },
        messaging_type: "RESPONSE",
        message: { text: msg.text },
      });
      const id = json.message_id as string | undefined;
      log.debug("meta reply sent", { platform: msg.platform });
      return id ? { ok: true, externalId: id } : { ok: true };
    },

    async setIceBreakers(platform: Platform, items) {
      await graphPost(`${GRAPH}/${GRAPH_VERSION}/me/messenger_profile`, token(), {
        platform: platform === "instagram" ? "instagram" : "messenger",
        ice_breakers: [
          {
            call_to_actions: items.map((i) => ({ question: i.question, payload: i.payload })),
            locale: "default",
          },
        ],
      });
      log.debug("ice-breakers set", { platform });
    },
  };
}

function createContentPublisher(config: Config, log: Logger): ContentPublisher {
  const igToken = () => need(config.secrets.igPageToken, "IG_PAGE_TOKEN");

  async function publishInstagram(post: ScheduledPost): Promise<string> {
    const igUserId = need(config.secrets.fbPageId, "FB_PAGE_ID");
    const created = await graphPost(`${GRAPH}/${GRAPH_VERSION}/${igUserId}/media`, igToken(), {
      media_type: "REELS",
      video_url: post.assetRef,
      caption: post.captionRo,
    });
    const containerId = String(created.id);
    for (let i = 0; i < 30; i++) {
      const status = await graphGet(`${GRAPH}/${GRAPH_VERSION}/${containerId}?fields=status_code`, igToken());
      if (status.status_code === "FINISHED") break;
      if (status.status_code === "ERROR") throw new Error("IG media processing failed");
      await new Promise((r) => setTimeout(r, 2000));
    }
    const published = await graphPost(`${GRAPH}/${GRAPH_VERSION}/${igUserId}/media_publish`, igToken(), {
      creation_id: containerId,
    });
    return String(published.id);
  }

  async function publishFacebook(post: ScheduledPost): Promise<string> {
    const pageId = need(config.secrets.fbPageId, "FB_PAGE_ID");
    const json = await graphPost(`${GRAPH}/${GRAPH_VERSION}/${pageId}/videos`, igToken(), {
      file_url: post.assetRef,
      description: post.captionRo,
    });
    return String(json.id);
  }

  async function publishTikTok(post: ScheduledPost): Promise<string> {
    const token = need(config.secrets.tiktokAccessToken, "TIKTOK_ACCESS_TOKEN");
    const res = await fetch("https://open.tiktokapis.com/v2/post/publish/video/init/", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
      body: JSON.stringify({
        post_info: { title: post.captionRo, privacy_level: "PUBLIC_TO_EVERYONE" },
        source_info: { source: "PULL_FROM_URL", video_url: post.assetRef },
      }),
    });
    const json = (await res.json().catch(() => ({}))) as {
      data?: { publish_id?: string };
      error?: { message?: string };
    };
    if (!res.ok) throw new Error(`tiktok ${res.status}: ${json.error?.message ?? "error"}`);
    return json.data?.publish_id ?? "tiktok-pending";
  }

  return {
    async publish(post: ScheduledPost, target: Platform) {
      try {
        let externalId: string;
        switch (target) {
          case "instagram":
            externalId = await publishInstagram(post);
            break;
          case "facebook":
            externalId = await publishFacebook(post);
            break;
          case "tiktok":
            externalId = await publishTikTok(post);
            break;
          default:
            return { ok: false, error: `unsupported publish target: ${target}` };
        }
        log.debug("published", { target });
        return { ok: true, externalId };
      } catch (err) {
        return { ok: false, error: String(err) };
      }
    },
  };
}

function createMarketingClient(config: Config, log: Logger): MarketingClient {
  const token = () => need(config.secrets.adsAccessToken, "ADS_ACCESS_TOKEN");
  const account = () => need(config.secrets.adsAccountId, "ADS_ACCOUNT_ID");

  return {
    async createPausedCampaign(draft: CampaignDraft) {
      if (draft.status !== "PAUSED") {
        return { ok: false, error: "refused: campaign must be PAUSED" };
      }
      try {
        const json = await graphPost(`${GRAPH}/${GRAPH_VERSION}/act_${account()}/campaigns`, token(), {
          name: `${draft.presetKey} (${draft.createdAt})`,
          objective: draft.objective,
          status: "PAUSED",
          special_ad_categories: [],
        });
        log.info("paused campaign created", { preset: draft.presetKey });
        return { ok: true, draftId: String(json.id) };
      } catch (err) {
        return { ok: false, error: String(err) };
      }
    },

    async pauseCampaign(externalId: string) {
      try {
        await graphPost(`${GRAPH}/${GRAPH_VERSION}/${externalId}`, token(), { status: "PAUSED" });
        return { ok: true };
      } catch {
        return { ok: false };
      }
    },

    async getInsights(externalId: string) {
      const json = await graphGet(`${GRAPH}/${GRAPH_VERSION}/${externalId}/insights?fields=spend,actions`, token());
      const row = (json.data as { spend?: string }[] | undefined)?.[0];
      const spendMinor = row?.spend ? Math.round(Number(row.spend) * 100) : 0;
      return { spendMinor, results: 0 };
    },
  };
}

function createNotifier(config: Config, log: Logger): Notifier {
  return {
    async notify(subject: string, body: string) {
      const to = config.secrets.notifyTo;
      if (!to) {
        log.warn("notify: no NOTIFY_TO configured — logging only", { subject });
        return;
      }
      log.info("notify", { to, subject, body });
    },
  };
}

export function createLiveSenders(config: Config, log: Logger): Senders {
  return {
    whatsapp: createWhatsAppSender(config, log.child("wa")),
    meta: createMetaMessagingSender(config, log.child("meta")),
    publisher: createContentPublisher(config, log.child("pub")),
    marketing: createMarketingClient(config, log.child("ads")),
    notifier: createNotifier(config, log.child("notify")),
  };
}

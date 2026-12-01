import type {
  CoreDeps,
  BotModule,
  Config,
  Logger,
  Db,
  Senders,
  WebhookRouter,
  InboundMessage,
  OutboundMessage,
  Platform,
  Lead,
} from "../../core/index.ts";
import { redact } from "../../core/index.ts";

import {
  detectIntent,
  replyFor,
  isWithinBusinessHours,
  AWAY_MESSAGE,
  ICE_BREAKERS,
  WHATSAPP_BOOKING_URL,
  type ReplyIntent,
} from "./replies.ts";

const PLATFORMS: readonly Platform[] = ["instagram", "facebook"] as const;

function buildReply(platform: Platform, toId: string, text: string): OutboundMessage {
  return { platform, toId, text, kind: "service" };
}

async function handleInbound(msg: InboundMessage, deps: { logger: Logger; db: Db; senders: Senders }): Promise<void> {
  const { logger, db, senders } = deps;
  const intent: ReplyIntent = detectIntent(msg.text);

  logger.info("inbound message", {
    platform: msg.platform,
    from: redact(msg.fromId),
    intent,
  });

  if (await db.isOptedOut(msg.platform, msg.fromId)) {
    logger.debug("suppressed: contact opted out", {
      platform: msg.platform,
      from: redact(msg.fromId),
    });
    return;
  }

  if (intent === "stop") {
    await db.setOptIn(msg.platform, msg.fromId, "opted_out");
    await sendReply(senders, logger, buildReply(msg.platform, msg.fromId, replyFor("stop")));
    logger.info("opted out", { platform: msg.platform, from: redact(msg.fromId) });
    return;
  }

  const lead: Lead = {
    id: `${msg.platform}:${msg.fromId}:${msg.timestampMs}`,
    platform: msg.platform,
    message: intent,
    marketingOptIn: "unknown",
    createdAt: new Date(msg.timestampMs).toISOString(),
  };
  await db.insertLead(lead);

  if (!isWithinBusinessHours(msg.timestampMs)) {
    await sendReply(senders, logger, buildReply(msg.platform, msg.fromId, AWAY_MESSAGE));
    logger.debug("away reply sent", { platform: msg.platform });
    return;
  }

  const text = replyFor(intent);
  await sendReply(senders, logger, buildReply(msg.platform, msg.fromId, text));

  if (intent === "programare") {
    logger.info("routed to whatsapp booking", {
      platform: msg.platform,
      route: WHATSAPP_BOOKING_URL,
    });
  }
}

async function sendReply(senders: Senders, logger: Logger, msg: OutboundMessage): Promise<void> {
  const res = await senders.meta.sendReply(msg);
  if (!res.ok) {
    logger.warn("reply failed", { platform: msg.platform, to: redact(msg.toId) });
    return;
  }
  logger.debug("reply sent", { platform: msg.platform, to: redact(msg.toId) });
}

async function configureIceBreakers(senders: Senders, logger: Logger): Promise<void> {
  for (const platform of PLATFORMS) {
    try {
      await senders.meta.setIceBreakers(platform, ICE_BREAKERS);
      logger.debug("ice-breakers configured", { platform });
    } catch (err) {
      logger.warn("ice-breaker config failed", { platform, err: String(err) });
    }
  }
}

export const createBot = (deps: CoreDeps): BotModule => {
  const log = deps.logger.child("responses");

  return {
    name: "responses",
    enabled: (config: Config) => config.enabled.responses,

    registerWebhooks(router: WebhookRouter) {
      const handler = (msg: InboundMessage) => handleInbound(msg, { logger: log, db: deps.db, senders: deps.senders });
      for (const platform of PLATFORMS) {
        router.onMessage(platform, handler);
      }

      void configureIceBreakers(deps.senders, log);

      log.debug("responses.registerWebhooks", { platforms: [...PLATFORMS] });
    },
  };
};

// Exported for unit tests (kept internal to this folder).
export { handleInbound, configureIceBreakers };

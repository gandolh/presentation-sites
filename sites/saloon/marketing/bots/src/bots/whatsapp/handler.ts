import type { CoreDeps, InboundMessage, OutboundMessage, Logger, Db, Senders } from "../../core/index.ts";
import { redact } from "../../core/index.ts";
import { detectIntent, type Intent } from "./keywords.ts";
import {
  greeting,
  servicesReply,
  pricesReply,
  bookingReply,
  locationReply,
  awayReply,
  handoffReply,
  fallbackReply,
  optOutReply,
} from "./messages.ts";

const PLATFORM = "whatsapp";

function replyForIntent(intent: Intent): string {
  switch (intent) {
    case "services":
      return servicesReply();
    case "prices":
      return pricesReply();
    case "booking":
      return bookingReply();
    case "location":
      return locationReply();
    case "greeting":
      return greeting();
    case "start":
      return greeting();
    case "unknown":
    default:
      return fallbackReply();
  }
}

function serviceMessage(toId: string, text: string): OutboundMessage {
  return { platform: PLATFORM, toId, text, kind: "service" };
}

interface HandlerDeps {
  db: Db;
  senders: Senders;
  log: Logger;
}

export function makeInboundHandler(deps: HandlerDeps): (msg: InboundMessage) => Promise<void> {
  const { db, senders, log } = deps;

  return async (msg: InboundMessage) => {
    const to = redact(msg.fromId);
    const intent = detectIntent(msg.text);
    log.info("inbound", { from: to, intent, inWindow: msg.withinServiceWindow });

    if (intent === "stop") {
      await db.setOptIn(PLATFORM, msg.fromId, "opted_out");
      await senders.whatsapp.sendMessage(serviceMessage(msg.fromId, optOutReply()));
      log.info("opted out", { from: to });
      return;
    }

    if (intent === "start") {
      await db.setOptIn(PLATFORM, msg.fromId, "opted_in");
      log.info("opted in", { from: to });
    }

    if (!msg.withinServiceWindow) {
      log.info("outside 24h window — no free-form reply", { from: to });
      return;
    }

    if (intent === "booking") {
      await senders.whatsapp.sendMessage(serviceMessage(msg.fromId, bookingReply()));
      await senders.whatsapp.sendMessage(serviceMessage(msg.fromId, handoffReply()));
      log.info("booking hand-off to human", { from: to });
      return;
    }

    await senders.whatsapp.sendMessage(serviceMessage(msg.fromId, replyForIntent(intent)));
  };
}

export { awayReply };

export function handlerDepsFrom(deps: CoreDeps, log: Logger): HandlerDeps {
  return { db: deps.db, senders: deps.senders, log };
}

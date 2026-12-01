import { createHmac, timingSafeEqual } from "node:crypto";
import type { InboundMessage, Platform } from "./types.ts";

export type MessageHandler = (msg: InboundMessage) => Promise<void>;

export interface WebhookRouter {
  onMessage(platform: Platform, handler: MessageHandler): void;
}

export function createWebhookRouter(): WebhookRouter & {
  dispatch(msg: InboundMessage): Promise<void>;
} {
  const handlers = new Map<Platform, MessageHandler[]>();
  return {
    onMessage(platform, handler) {
      const list = handlers.get(platform) ?? [];
      list.push(handler);
      handlers.set(platform, list);
    },
    async dispatch(msg) {
      for (const h of handlers.get(msg.platform) ?? []) {
        await h(msg);
      }
    },
  };
}

export function verifyMetaSignature(rawBody: string, signatureHeader: string | undefined, appSecret: string): boolean {
  if (!signatureHeader?.startsWith("sha256=")) return false;
  const expected = createHmac("sha256", appSecret).update(rawBody).digest("hex");
  const provided = signatureHeader.slice("sha256=".length);
  const a = Buffer.from(expected, "hex");
  const b = Buffer.from(provided, "hex");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function verifySubscription(
  query: { mode?: string; token?: string; challenge?: string },
  verifyToken: string,
): string | null {
  if (query.mode === "subscribe" && query.token === verifyToken) {
    return query.challenge ?? "";
  }
  return null;
}

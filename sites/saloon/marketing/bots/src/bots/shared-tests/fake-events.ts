import type { InboundMessage, Platform } from "../../core/index.ts";
import { FIXED_NOW_MS, SAMPLE_PHONE_E164 } from "./mocks.ts";

export interface FakeEventOptions {
  text?: string;
  fromId?: string;
  timestampMs?: number;
  withinServiceWindow?: boolean;
  raw?: unknown;
}

const DEFAULT_FROM_ID: Record<Platform, string> = {
  whatsapp: SAMPLE_PHONE_E164,
  instagram: "ig_17841400000000001",
  facebook: "fb_psid_1000000000000001",
  tiktok: "tt_user_0000000001",
};

export function fakeInboundMessage(platform: Platform, opts: FakeEventOptions = {}): InboundMessage {
  const base: InboundMessage = {
    platform,
    fromId: opts.fromId ?? DEFAULT_FROM_ID[platform],
    text: opts.text ?? "Programare",
    timestampMs: opts.timestampMs ?? FIXED_NOW_MS,
    withinServiceWindow: opts.withinServiceWindow ?? true,
  };
  return opts.raw === undefined ? base : { ...base, raw: opts.raw };
}

export function fakeWhatsAppMessage(opts: FakeEventOptions = {}): InboundMessage {
  return fakeInboundMessage("whatsapp", opts);
}

export function fakeInstagramMessage(opts: FakeEventOptions = {}): InboundMessage {
  return fakeInboundMessage("instagram", opts);
}

export function fakeFacebookMessage(opts: FakeEventOptions = {}): InboundMessage {
  return fakeInboundMessage("facebook", opts);
}

export function fakeStopMessage(platform: Platform, opts: FakeEventOptions = {}): InboundMessage {
  return fakeInboundMessage(platform, { text: "STOP", ...opts });
}

export function fakeOutOfWindowMessage(platform: Platform = "whatsapp", opts: FakeEventOptions = {}): InboundMessage {
  return fakeInboundMessage(platform, { withinServiceWindow: false, ...opts });
}

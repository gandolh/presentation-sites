import type { Platform } from "../../core/index.ts";

export interface PlatformCap {
  max: number;
  windowMs: number;
}

const DAY_MS = 24 * 60 * 60 * 1000;

export const PLATFORM_CAPS: Readonly<Partial<Record<Platform, PlatformCap>>> = {
  instagram: { max: 100, windowMs: DAY_MS },
  tiktok: { max: 25, windowMs: DAY_MS },
  facebook: { max: 50, windowMs: DAY_MS },
} as const;

export interface CapLedger {
  canPublish(platform: Platform, nowMs: number): boolean;
  record(platform: Platform, nowMs: number): void;
  countInWindow(platform: Platform, nowMs: number): number;
}

export function createCapLedger(caps: Readonly<Partial<Record<Platform, PlatformCap>>> = PLATFORM_CAPS): CapLedger {
  const stamps = new Map<Platform, number[]>();

  const fresh = (platform: Platform, nowMs: number): number[] => {
    const cap = caps[platform];
    const all = stamps.get(platform) ?? [];
    if (!cap) return all;
    const cutoff = nowMs - cap.windowMs;
    const kept = all.filter((t) => t > cutoff);
    stamps.set(platform, kept);
    return kept;
  };

  return {
    canPublish(platform, nowMs) {
      const cap = caps[platform];
      if (!cap) return true;
      return fresh(platform, nowMs).length < cap.max;
    },
    record(platform, nowMs) {
      const kept = fresh(platform, nowMs);
      kept.push(nowMs);
      stamps.set(platform, kept);
    },
    countInWindow(platform, nowMs) {
      return fresh(platform, nowMs).length;
    },
  };
}

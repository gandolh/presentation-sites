import type { BudgetCaps, CampaignDraft } from "../../core/index.ts";

export interface BudgetDecision {
  effectiveDailyMinor: number;
  clamped: boolean;
  reason: string;
}

export function clampDailyBudget(requestedMinor: number, caps: BudgetCaps): BudgetDecision {
  const cap = caps.dailyMinor;
  const requested = Number.isFinite(requestedMinor) && requestedMinor > 0 ? Math.floor(requestedMinor) : 0;

  if (requested > cap) {
    return {
      effectiveDailyMinor: cap,
      clamped: true,
      reason: `requested daily budget ${requested} bani exceeds cap ${cap} bani — clamped to cap`,
    };
  }
  return {
    effectiveDailyMinor: requested,
    clamped: false,
    reason: `requested daily budget ${requested} bani within cap ${cap} bani`,
  };
}

export function lifetimeWithinCap(lifetimeMinor: number, caps: BudgetCaps): boolean {
  return Number.isFinite(lifetimeMinor) && lifetimeMinor >= 0 && lifetimeMinor <= caps.lifetimeMinor;
}

export function assertPaused(draft: CampaignDraft): void {
  if (draft.status !== "PAUSED") {
    throw new Error(
      `MONEY SAFETY VIOLATION: campaign draft ${draft.id} (${draft.presetKey}) ` +
        `had status "${String(draft.status)}" — this service only ever produces PAUSED drafts`,
    );
  }
}

import { randomUUID } from "node:crypto";

import type { CoreDeps, BotModule, Config, Scheduler, Logger, Db, Senders, CampaignDraft } from "../../core/index.ts";
import { Cadence } from "../../core/index.ts";

import { PRESETS, SALON_CITY, SALON_GEO_RADIUS_KM, SALON_MIN_AGE, type CampaignPreset } from "./presets.ts";
import { assertPaused, clampDailyBudget } from "./budget.ts";

export const JOB_PREPARE_DRAFTS = "campaigns.prepare-drafts";
export const JOB_AUTOPAUSE_FULL = "campaigns.autopause-full-calendar";

const CALENDAR_FULL_LOOKAHEAD_DAYS = 3;

export function buildPausedDraft(
  preset: CampaignPreset,
  config: Config,
  log: Logger,
  now: Date = new Date(),
): { draft: CampaignDraft; clamped: boolean } {
  const decision = clampDailyBudget(preset.requestedDailyMinor, config.budget);
  if (decision.clamped) {
    log.warn("budget clamped", { preset: preset.key, reason: decision.reason });
  }

  const draft: CampaignDraft = {
    id: randomUUID(),
    platform: preset.platform,
    presetKey: preset.key,
    objective: preset.objective,
    status: "PAUSED",
    dailyBudgetMinor: decision.effectiveDailyMinor,
    currency: "RON",
    audience: {
      geoRadiusKm: SALON_GEO_RADIUS_KM,
      city: SALON_CITY,
      minAge: SALON_MIN_AGE,
    },
    creativeRef: preset.creativeRef,
    copyRo: preset.copyRo,
    createdAt: now.toISOString(),
    approvalState: "awaiting_review",
  };

  return { draft, clamped: decision.clamped };
}

function formatRon(minor: number): string {
  return `${(minor / 100).toFixed(2).replace(".", ",")} RON`;
}

function notificationBody(draft: CampaignDraft, clamped: boolean): string {
  const lines = [
    `Preset: ${draft.presetKey} (${draft.platform})`,
    `Obiectiv: ${draft.objective}`,
    `Status: ${draft.status} — necesită aprobare umană înainte de a cheltui.`,
    `Buget zilnic: ${formatRon(draft.dailyBudgetMinor)}${clamped ? " (redus la plafonul configurat)" : ""}`,
    `Public: ${draft.audience.city}, rază ${draft.audience.geoRadiusKm} km, vârstă ${draft.audience.minAge}+`,
    `Copy: ${draft.copyRo}`,
    `Pentru a porni campania, deschide Ads Manager și apasă „Publish”.`,
  ];
  return lines.join("\n");
}

export async function prepareDrafts(deps: { config: Config; log: Logger; db: Db; senders: Senders }): Promise<void> {
  const { config, log, db, senders } = deps;

  if (!config.adsSpendEnabled) {
    log.warn("adsSpendEnabled is false — preparing no campaign drafts");
    return;
  }

  for (const preset of PRESETS) {
    const { draft, clamped } = buildPausedDraft(preset, config, log);

    assertPaused(draft);

    const result = await senders.marketing.createPausedCampaign(draft);
    if (!result.ok) {
      log.error("createPausedCampaign refused", { preset: preset.key, error: result.error });
      continue;
    }

    await db.insertCampaignDraft(draft);
    log.info("campaign draft prepared (PAUSED)", {
      preset: preset.key,
      draftId: draft.id,
      platformDraftId: result.draftId,
      dailyBudgetMinor: draft.dailyBudgetMinor,
      clamped,
    });

    await senders.notifier.notify(`Campanie pregătită (PAUSED) — ${preset.key}`, notificationBody(draft, clamped));
  }
}

export async function autoPauseIfFull(deps: { log: Logger; db: Db; senders: Senders }): Promise<void> {
  const { log, db, senders } = deps;

  const full = await db.isCalendarFull(CALENDAR_FULL_LOOKAHEAD_DAYS);
  if (!full) {
    log.debug("calendar not full — lead campaigns left as-is");
    return;
  }

  const leadPresetKeys = PRESETS.filter((p) => p.leadGen).map((p) => p.key);
  for (const key of leadPresetKeys) {
    const res = await senders.marketing.pauseCampaign(key);
    log.info("auto-paused lead campaign (calendar full)", { preset: key, ok: res.ok });
  }

  await senders.notifier.notify(
    "Campanii de lead-uri puse pe pauză — agendă plină",
    `Agenda este plină pentru următoarele ${CALENDAR_FULL_LOOKAHEAD_DAYS} zile, ` +
      `așa că am oprit cheltuiala pe campaniile de programări (${leadPresetKeys.join(", ")}). ` +
      `Repornirea o faci tu din Ads Manager când se eliberează locuri.`,
  );
}

export const createBot = (deps: CoreDeps): BotModule => {
  const log = deps.logger.child("campaigns");
  return {
    name: "campaigns",
    enabled: (config: Config) => config.enabled.campaigns && config.adsSpendEnabled,
    registerJobs(scheduler: Scheduler) {
      scheduler.register(JOB_PREPARE_DRAFTS, Cadence.daily, () =>
        prepareDrafts({ config: deps.config, log, db: deps.db, senders: deps.senders }),
      );
      scheduler.register(JOB_AUTOPAUSE_FULL, Cadence.hourly, () =>
        autoPauseIfFull({ log, db: deps.db, senders: deps.senders }),
      );
      log.debug("campaigns.registerJobs", {
        jobs: [JOB_PREPARE_DRAFTS, JOB_AUTOPAUSE_FULL],
      });
    },
  };
};

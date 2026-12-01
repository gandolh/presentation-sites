import { test } from "node:test";
import assert from "node:assert/strict";

import { buildApp } from "../../server.ts";
import { loadConfig, type BotName } from "../../core/index.ts";
import { createFakeClock } from "./fake-clock.ts";
import { sampleAppointment, sampleScheduledPost, FIXED_NOW_ISO } from "./mocks.ts";
import { fakeWhatsAppMessage, fakeInstagramMessage, fakeFacebookMessage } from "./fake-events.ts";

function fullyEnabledEnv(): NodeJS.ProcessEnv {
  return {
    BOTS_MOCK_MODE: "true",
    BOT_WHATSAPP_ENABLED: "true",
    BOT_RESPONSES_ENABLED: "true",
    BOT_SCHEDULER_ENABLED: "true",
    BOT_CAMPAIGNS_ENABLED: "true",
    ADS_SPEND_ENABLED: "true",
    LOG_LEVEL: "error",
  };
}

const ALL_BOT_NAMES: readonly BotName[] = ["whatsapp", "responses", "scheduler", "campaigns"];

test("buildApp boots in mock mode with all bots enabled without throwing", () => {
  const config = loadConfig(fullyEnabledEnv());
  const app = buildApp(config);

  assert.equal(app.config.mockMode, true, "scaffold must run in mock mode");
  assert.equal(app.config.adsSpendEnabled, true);
  assert.ok(app.router, "webhook router is wired");
  assert.ok(app.scheduler, "scheduler is wired");
  assert.ok(app.sentLog, "mock sent-log is exposed");
  assert.ok(app.deps, "core deps are exposed");
});

test("every bot factory produces a valid BotModule satisfying the contract", () => {
  const config = loadConfig(fullyEnabledEnv());
  const app = buildApp(config);

  assert.equal(app.bots.length, ALL_BOT_NAMES.length);

  const names = app.bots.map((b) => b.name).sort();
  assert.deepEqual(names, [...ALL_BOT_NAMES].sort());

  for (const bot of app.bots) {
    assert.equal(typeof bot.name, "string");
    assert.equal(typeof bot.enabled, "function");
    if (bot.registerWebhooks !== undefined) {
      assert.equal(typeof bot.registerWebhooks, "function");
    }
    if (bot.registerJobs !== undefined) {
      assert.equal(typeof bot.registerJobs, "function");
    }
    assert.equal(bot.enabled(config), true, `${bot.name} should be enabled`);
  }
});

test("disabled bots register nothing (kill-switch contract)", () => {
  const config = loadConfig({ BOTS_MOCK_MODE: "true", LOG_LEVEL: "error" });
  const app = buildApp(config);

  assert.equal(app.bots.length, ALL_BOT_NAMES.length);
  for (const bot of app.bots) {
    assert.equal(bot.enabled(config), false, `${bot.name} should be disabled by default`);
  }
  assert.deepEqual(app.scheduler.jobNames(), [], "no jobs when all bots disabled");
});

test("scheduler.runAll() runs every registered job without throwing", async () => {
  const config = loadConfig(fullyEnabledEnv());
  const app = buildApp(config);

  const jobNames = app.scheduler.jobNames();
  assert.ok(Array.isArray(jobNames));
  assert.equal(new Set(jobNames).size, jobNames.length, "job names are unique");

  await assert.doesNotReject(() => app.scheduler.runAll());

  await assert.doesNotReject(() => app.scheduler.runAll());
});

test("webhook router dispatch is a no-throw no-op when no handler matches", async () => {
  const config = loadConfig(fullyEnabledEnv());
  const app = buildApp(config);

  await assert.doesNotReject(() => app.router.dispatch(fakeWhatsAppMessage()));
  await assert.doesNotReject(() => app.router.dispatch(fakeInstagramMessage()));
  await assert.doesNotReject(() => app.router.dispatch(fakeFacebookMessage()));
});

test("fixtures + fake clock are deterministic and wired to the in-memory db", async () => {
  const config = loadConfig(fullyEnabledEnv());
  const app = buildApp(config);
  const clock = createFakeClock();

  assert.equal(sampleAppointment().createdAt, FIXED_NOW_ISO);
  assert.equal(sampleAppointment().id, sampleAppointment().id);
  assert.equal(clock.nowIso(), FIXED_NOW_ISO);

  const appt = sampleAppointment();
  await app.deps.db.upsertAppointment(appt);
  assert.deepEqual(await app.deps.db.getAppointment(appt.id), appt);

  await app.deps.db.enqueuePost(sampleScheduledPost());

  const before = await app.deps.db.purgeExpired({
    nowIso: clock.nowIso(),
    appointmentDays: config.retention.appointmentDays,
    enquiryDays: config.retention.enquiryDays,
  });
  assert.equal(before.appointments, 0, "fresh appointment is not purged");

  clock.advanceDays(config.retention.appointmentDays + 1);
  const after = await app.deps.db.purgeExpired({
    nowIso: clock.nowIso(),
    appointmentDays: config.retention.appointmentDays,
    enquiryDays: config.retention.enquiryDays,
  });
  assert.equal(after.appointments, 1, "appointment purged once past retention window");
});

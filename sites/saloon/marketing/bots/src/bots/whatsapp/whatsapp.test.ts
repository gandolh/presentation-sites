import { test } from "node:test";
import assert from "node:assert/strict";

import {
  createMockSenders,
  createInMemoryDb,
  createLogger,
  createWebhookRouter,
  createScheduler,
  loadConfig,
  type CoreDeps,
  type Appointment,
  type InboundMessage,
  type Logger,
} from "../../core/index.ts";

import { createBot } from "./index.ts";
import { TEMPLATES } from "./messages.ts";
import { detectIntent, normalize } from "./keywords.ts";

const NOW = new Date("2026-06-01T09:00:00.000Z");
const fixedClock = () => NOW;

function makeDeps(): {
  deps: CoreDeps;
  log: ReturnType<typeof createMockSenders>["log"];
  db: ReturnType<typeof createInMemoryDb>;
} {
  const { senders, log } = createMockSenders();
  const db = createInMemoryDb();
  const config = loadConfig({ BOT_WHATSAPP_ENABLED: "1" });
  const logger = createLogger("error", "test");
  return { deps: { config, logger, db, senders }, log, db };
}

function recordingLogger(lines: unknown[]): Logger {
  const record = (msg: string, meta?: Record<string, unknown>) => void lines.push({ msg, ...meta });
  return { debug: record, info: record, warn: record, error: record, child: () => recordingLogger(lines) };
}

function appointment(over: Partial<Appointment> = {}): Appointment {
  return {
    id: over.id ?? "appt_1",
    phoneE164: over.phoneE164 ?? "40700000123",
    clientName: over.clientName ?? "Ioana",
    service: over.service ?? "manichiura_semipermanenta",
    startsAt: over.startsAt ?? "2026-06-02T12:00:00.000Z",
    status: over.status ?? "confirmed",
    createdAt: over.createdAt ?? NOW.toISOString(),
    lastInteractionAt: over.lastInteractionAt ?? NOW.toISOString(),
  };
}

function inbound(text: string, over: Partial<InboundMessage> = {}): InboundMessage {
  return {
    platform: "whatsapp",
    fromId: over.fromId ?? "40700000123",
    text,
    timestampMs: over.timestampMs ?? NOW.getTime(),
    withinServiceWindow: over.withinServiceWindow ?? true,
    ...(over.raw !== undefined ? { raw: over.raw } : {}),
  };
}

test("createBot returns a valid 'whatsapp' BotModule honoring the kill-switch", () => {
  const { deps } = makeDeps();
  const bot = createBot(deps);
  assert.equal(bot.name, "whatsapp");
  assert.equal(bot.enabled(loadConfig({ BOT_WHATSAPP_ENABLED: "1" })), true);
  assert.equal(bot.enabled(loadConfig({})), false);
  assert.equal(typeof bot.registerJobs, "function");
  assert.equal(typeof bot.registerWebhooks, "function");
});

test("registerJobs registers confirmation, reminder and purge jobs", () => {
  const { deps } = makeDeps();
  const scheduler = createScheduler();
  createBot(deps, { now: fixedClock }).registerJobs?.(scheduler);
  assert.deepEqual(scheduler.jobNames().sort(), ["whatsapp:confirmations", "whatsapp:purge", "whatsapp:reminders"]);
});

test("reminder job sends the reminder_programare template ~24h before a confirmed slot", async () => {
  const { deps, log, db } = makeDeps();
  await db.upsertAppointment(appointment({ startsAt: "2026-06-02T09:30:00.000Z" }));
  const scheduler = createScheduler();
  createBot(deps, { now: fixedClock }).registerJobs?.(scheduler);

  await scheduler.runJob("whatsapp:reminders");

  assert.equal(log.whatsappTemplates.length, 1);
  const sent = log.whatsappTemplates[0];
  assert.ok(sent);
  assert.equal(sent.templateName, TEMPLATES.reminder);
  assert.equal(sent.toId, "40700000123");
  assert.equal(sent.params.nume, "Ioana");
  assert.ok(sent.params.ora, "reminder includes a time param");
  assert.equal(log.whatsappMessages.length, 0);
});

test("reminder job skips opted-out clients", async () => {
  const { deps, log, db } = makeDeps();
  await db.upsertAppointment(appointment({ startsAt: "2026-06-02T09:30:00.000Z" }));
  await db.setOptIn("whatsapp", "40700000123", "opted_out");
  const scheduler = createScheduler();
  createBot(deps, { now: fixedClock }).registerJobs?.(scheduler);

  await scheduler.runJob("whatsapp:reminders");
  assert.equal(log.whatsappTemplates.length, 0);
});

test("reminder job ignores appointments outside the ~24h window and non-confirmed ones", async () => {
  const { deps, log, db } = makeDeps();
  await db.upsertAppointment(appointment({ id: "far", startsAt: "2026-06-10T09:00:00.000Z" }));
  await db.upsertAppointment(
    appointment({ id: "soon_unconfirmed", startsAt: "2026-06-02T09:30:00.000Z", status: "requested" }),
  );
  const scheduler = createScheduler();
  createBot(deps, { now: fixedClock }).registerJobs?.(scheduler);

  await scheduler.runJob("whatsapp:reminders");
  assert.equal(log.whatsappTemplates.length, 0);
});

test("confirmation job sends confirmare_programare with date/time/service params", async () => {
  const { deps, log, db } = makeDeps();
  await db.upsertAppointment(appointment({ startsAt: "2026-06-05T14:00:00.000Z", service: "nail_art" }));
  const scheduler = createScheduler();
  createBot(deps, { now: fixedClock }).registerJobs?.(scheduler);

  await scheduler.runJob("whatsapp:confirmations");

  const sent = log.whatsappTemplates.find((t) => t.templateName === TEMPLATES.confirmation);
  assert.ok(sent, "a confirmation template was sent");
  assert.equal(sent.params.nume, "Ioana");
  assert.equal(sent.params.serviciu, "Nail Art");
  assert.ok(sent.params.data && sent.params.ora);
});

test("inbound STOP opts the user out and sends one warm acknowledgement", async () => {
  const { deps, log, db } = makeDeps();
  const router = createWebhookRouter();
  createBot(deps).registerWebhooks?.(router);

  await router.dispatch(inbound("STOP"));

  assert.equal(await db.isOptedOut("whatsapp", "40700000123"), true);
  assert.equal(log.whatsappMessages.length, 1);
  const reply = log.whatsappMessages[0];
  assert.ok(reply);
  assert.equal(reply.kind, "service");
  assert.match(reply.text, /nu îți mai trimit mesaje/i);
  assert.equal(log.whatsappTemplates.length, 0);
});

test("RO opt-out word 'NU' also opts out, but 'nuante' does not", async () => {
  const { deps, db } = makeDeps();
  const router = createWebhookRouter();
  createBot(deps).registerWebhooks?.(router);

  await router.dispatch(inbound("Nu", { fromId: "40711111111" }));
  assert.equal(await db.isOptedOut("whatsapp", "40711111111"), true);

  await router.dispatch(inbound("vreau nuante pastelate", { fromId: "40722222222" }));
  assert.equal(await db.isOptedOut("whatsapp", "40722222222"), false);
});

test("inbound 'Programare' triggers a booking reply + human hand-off (service messages)", async () => {
  const { deps, log } = makeDeps();
  const router = createWebhookRouter();
  createBot(deps).registerWebhooks?.(router);

  await router.dispatch(inbound("Aș vrea o programare"));

  assert.equal(log.whatsappMessages.length, 2);
  for (const m of log.whatsappMessages) assert.equal(m.kind, "service");
  assert.match(log.whatsappMessages[0]!.text, /serviciu|program|disponibilitate/i);
  assert.match(log.whatsappMessages[1]!.text, /Ana|Anei/);

  assert.equal(log.whatsappTemplates.length, 0);
});

test("menu keywords map to the right RO replies", async () => {
  const { deps, log } = makeDeps();
  const router = createWebhookRouter();
  createBot(deps).registerWebhooks?.(router);

  await router.dispatch(inbound("Servicii", { fromId: "40700000001" }));
  await router.dispatch(inbound("Prețuri", { fromId: "40700000002" }));
  await router.dispatch(inbound("Locație", { fromId: "40700000003" }));

  assert.equal(log.whatsappMessages.length, 3);
  assert.match(log.whatsappMessages[0]!.text, /Manichiură/);
  assert.match(log.whatsappMessages[1]!.text, /lei/);
  assert.match(log.whatsappMessages[2]!.text, /Târgu-Jiu/);
});

test("outside the 24h window the bot sends no free-form reply", async () => {
  const { deps, log } = makeDeps();
  const router = createWebhookRouter();
  createBot(deps).registerWebhooks?.(router);

  await router.dispatch(inbound("Servicii", { withinServiceWindow: false }));
  assert.equal(log.whatsappMessages.length, 0);
  assert.equal(log.whatsappTemplates.length, 0);
});

test("STOP works even outside the 24h window (opt-out always honored)", async () => {
  const { deps, db, log } = makeDeps();
  const router = createWebhookRouter();
  createBot(deps).registerWebhooks?.(router);

  await router.dispatch(inbound("STOP", { withinServiceWindow: false }));
  assert.equal(await db.isOptedOut("whatsapp", "40700000123"), true);
  assert.equal(log.whatsappMessages.length, 1);
});

test("normalize strips RO diacritics and case", () => {
  assert.equal(normalize("Programări"), "programari");
  assert.equal(normalize("PREȚURI"), "preturi");
  assert.equal(normalize("Locație"), "locatie");
});

test("detectIntent recognizes keywords and numeric menu choices", () => {
  assert.equal(detectIntent("stop"), "stop");
  assert.equal(detectIntent("Servicii"), "services");
  assert.equal(detectIntent("3"), "booking");
  assert.equal(detectIntent("preturi"), "prices");
  assert.equal(detectIntent("unde sunteti?"), "location");
  assert.equal(detectIntent("Bună!"), "greeting");
  assert.equal(detectIntent("blabla random"), "unknown");
});

test("purge job removes appointments past the retention window", async () => {
  const { deps, db } = makeDeps();
  await db.upsertAppointment(appointment({ id: "old", lastInteractionAt: "2024-01-01T00:00:00.000Z" }));
  await db.upsertAppointment(appointment({ id: "fresh" }));
  const scheduler = createScheduler();
  createBot(deps, { now: fixedClock }).registerJobs?.(scheduler);

  await scheduler.runJob("whatsapp:purge");

  assert.equal(await db.getAppointment("old"), undefined);
  assert.ok(await db.getAppointment("fresh"));
});

test("'nu' and 'da' count only as the whole message; the stop words count anywhere", () => {
  const cases: [string, ReturnType<typeof detectIntent>][] = [
    ["Nu", "stop"],
    ["nu.", "stop"],
    ["  NU!  ", "stop"],
    ["stop, vă rog", "stop"],
    ["Vă rog să mă treceți la dezabonare", "stop"],
    ["vreau sa renunt la mesaje", "stop"],
    ["Aș dori să renunță cineva la mesajele astea", "stop"],
    ["da", "start"],
    ["Da!", "start"],
    ["revin", "start"],
    ["START", "start"],
    ["start, vă rog", "start"],
    ["abonare la mesaje", "start"],

    ["Nu pot ajunge mâine, putem muta programarea?", "booking"],
    ["da, vreau programare", "booking"],
    ["Revin mâine cu un răspuns", "unknown"],
    ["Bună ziua, cât costă o manichiură?", "prices"],
    ["buna, cat e pretul la pedichiura", "prices"],
    ["Da-mi te rog adresa", "location"],
    ["nu stiu unde e salonul", "location"],
    ["Nu mai vreau gel, ce alte servicii aveți?", "services"],
    ["as vrea sa mut programarea de joi", "booking"],
    ["Se poate anularea programării de sâmbătă?", "booking"],
    ["Întârzii zece minute, nu plecați fără mine", "unknown"],
    ["multumesc frumos, da, e perfect", "unknown"],
    ["Salut, faceți și nail art?", "greeting"],
    ["da, sigur", "unknown"],
  ];
  for (const [text, intent] of cases) assert.equal(detectIntent(text), intent, text);
});

const LEAVING = ["nu", "nu mulțumesc", "nu mersi", "nu vreau", "nu mai vreau"].flatMap((phrase) => [
  phrase,
  `${phrase}, vă rog`,
  `${phrase}, te rog`,
]);
const SIGNING_UP = ["da", "da, mulțumesc", "da, vă rog"];

test("each short refusal leaves the list and each short yes signs up", () => {
  for (const text of LEAVING) assert.equal(detectIntent(text), "stop", text);
  for (const text of SIGNING_UP) assert.equal(detectIntent(text), "start", text);
});

test("the same words at the start of a longer sentence change nothing", () => {
  for (const phrase of [...LEAVING, ...SIGNING_UP]) {
    const text = `${phrase}, vineri nu pot, dar sâmbătă?`;
    assert.equal(detectIntent(text), "unknown", text);
  }
});

test("capitals, punctuation, emoji and either kind of diacritic don't change a short answer", () => {
  const leaving = [
    "NU MULTUMESC.",
    "Nu, mulțumesc 🙂",
    "nu,,, mulţumesc...",
    "Nu, mulțumesc 👍🏽",
    "nu mersi 🙅‍♀️",
    "🙏 Nu mai vreau, vă rog!",
    "NU VREAU, VĂ ROG.",
    "nu, mulțumesc".normalize("NFD"),
    "nu, mulţumesc".normalize("NFD"),
    "Nu mai vreau, te rog 🥲",
  ];
  for (const text of leaving) assert.equal(detectIntent(text), "stop", text);
  for (const text of ["DA, MULȚUMESC.", "Da, mulţumesc 🙂", "da, vă rog 👍🏿"]) {
    assert.equal(detectIntent(text), "start", text);
  }
});

test("a comma-below and a cedilla s and t are read alike", () => {
  for (const text of ["șters", "şters"]) assert.equal(normalize(text), "sters", text);
  for (const text of ["țin", "ţin"]) assert.equal(normalize(text), "tin", text);
});

test("'Nu, mulțumesc' takes the client off the list with the reply for stop, and 'Da, mulțumesc' brings them back", async () => {
  const { deps, db, log } = makeDeps();
  const router = createWebhookRouter();
  createBot(deps).registerWebhooks?.(router);

  await router.dispatch(inbound("Nu, mulțumesc 🙂", { withinServiceWindow: false }));
  assert.equal(await db.isOptedOut("whatsapp", "40700000123"), true);
  await router.dispatch(inbound("STOP", { fromId: "40700000456" }));
  assert.equal(log.whatsappMessages.length, 2);
  assert.equal(log.whatsappMessages[0]!.text, log.whatsappMessages[1]!.text);

  await router.dispatch(inbound("Da, mulțumesc"));
  assert.equal(await db.isOptedOut("whatsapp", "40700000123"), false);
});

test("an opted-in client who cannot make it is answered and stays opted in", async () => {
  const { deps, db, log } = makeDeps();
  const router = createWebhookRouter();
  createBot(deps).registerWebhooks?.(router);

  await router.dispatch(inbound("Nu pot ajunge mâine, putem muta programarea?"));

  assert.equal(await db.isOptedOut("whatsapp", "40700000123"), false);
  assert.equal(log.whatsappMessages.length, 2);
});

test("a 'da' inside a sentence does not bring back somebody who left", async () => {
  const { deps, db } = makeDeps();
  await db.setOptIn("whatsapp", "40700000123", "opted_out");
  const router = createWebhookRouter();
  createBot(deps).registerWebhooks?.(router);

  await router.dispatch(inbound("multumesc frumos, da, e perfect"));

  assert.equal(await db.isOptedOut("whatsapp", "40700000123"), true);
});

for (const [job, stamp, first, hour] of [
  ["whatsapp:reminders", "reminderSentAt", "reminder", "09"],
  ["whatsapp:confirmations", "confirmationSentAt", "confirmation", "10"],
] as const) {
  test(`one refused number does not stop the other ${first}s, and only it stays unsent`, async () => {
    const { deps, log, db } = makeDeps();
    const phones = ["40700000001", "40700000002", "40700000003"];
    for (const [i, phoneE164] of phones.entries()) {
      await db.upsertAppointment(appointment({ id: `a${i}`, phoneE164, startsAt: `2026-06-02T${hour}:1${i}:00.000Z` }));
    }
    const send = deps.senders.whatsapp.sendTemplate;
    deps.senders.whatsapp.sendTemplate = async (toId, templateName, params) => {
      if (toId === phones[0]) throw new Error(`graph 400: {"error":{"message":"${toId} is not allowed"}}`);
      return send(toId, templateName, params);
    };
    const lines: unknown[] = [];
    deps.logger = recordingLogger(lines);
    const scheduler = createScheduler();
    createBot(deps, { now: fixedClock }).registerJobs?.(scheduler);

    await scheduler.runJob(job);

    assert.deepEqual(
      log.whatsappTemplates.map((t) => t.toId),
      [phones[1], phones[2]],
    );
    assert.equal((await db.getAppointment("a0"))?.[stamp], undefined);
    assert.ok((await db.getAppointment("a1"))?.[stamp]);
    assert.ok((await db.getAppointment("a2"))?.[stamp]);
    const written = JSON.stringify(lines);
    assert.match(written, /"sent":2,"failed":1/);
    assert.match(written, /"appointment":"a0","error":"graph 400"/);
    assert.doesNotMatch(written, /001|Ioana/);
  });
}

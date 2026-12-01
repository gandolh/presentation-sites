import { test } from "node:test";
import assert from "node:assert/strict";

import {
  createMockSenders,
  createInMemoryDb,
  createScheduler,
  createLogger,
  type ScheduledPost,
  type Platform,
} from "../../core/index.ts";

import { createBot, makePublishRunner, PUBLISH_RUNNER_JOB } from "./index.ts";
import { createCapLedger, type PlatformCap } from "./caps.ts";

const silentLogger = createLogger("error", "test");

const T0 = Date.parse("2026-05-29T10:00:00.000Z");
const fixedNow = () => T0;

function duePost(over: Partial<ScheduledPost> = {}): ScheduledPost {
  return {
    id: over.id ?? "post_1",
    assetRef: "vps://clips/reel-01.mp4",
    captionRo: "Unghii noi, energie nouă. 💅",
    targets: over.targets ?? (["instagram", "facebook", "tiktok"] as Platform[]),
    publishAt: over.publishAt ?? "2026-05-29T09:00:00.000Z",
    status: over.status ?? "queued",
    ...(over.results !== undefined ? { results: over.results } : {}),
  };
}

test("publishes a due post to every target and marks it published", async () => {
  const { senders, log } = createMockSenders();
  const db = createInMemoryDb();

  const post = duePost();
  await db.enqueuePost(post);

  const updates: ScheduledPost[] = [];
  const spyDb = {
    listDuePosts: db.listDuePosts,
    updatePost: async (p: ScheduledPost) => {
      updates.push(p);
      await db.updatePost(p);
    },
  };

  const run = makePublishRunner({
    publisher: senders.publisher,
    db: spyDb,
    logger: silentLogger,
    caps: createCapLedger(),
    now: fixedNow,
    minSpacingMs: 0,
    sleep: async () => {},
  });

  await run();

  assert.equal(log.published.length, post.targets.length);
  const publishedTargets = log.published.map((p) => p.target).sort();
  assert.deepEqual(publishedTargets, [...post.targets].sort());

  const final = updates.at(-1);
  assert.ok(final, "expected a final updatePost call");
  assert.equal(final.status, "published");

  const due = await db.listDuePosts("2026-05-29T10:00:00.000Z");
  assert.equal(due.length, 0, "published post must no longer be 'queued'/due");

  await run();
  assert.equal(log.published.length, post.targets.length, "an already-published post must not be published again");
});

test("records a per-platform result for each target", async () => {
  const { senders } = createMockSenders();
  const db = createInMemoryDb();

  const updates: ScheduledPost[] = [];
  const spyDb = {
    listDuePosts: db.listDuePosts,
    updatePost: async (p: ScheduledPost) => {
      updates.push(p);
      await db.updatePost(p);
    },
  };

  await db.enqueuePost(duePost({ id: "post_results", targets: ["instagram", "tiktok"] }));

  const run = makePublishRunner({
    publisher: senders.publisher,
    db: spyDb,
    logger: silentLogger,
    caps: createCapLedger(),
    now: fixedNow,
    minSpacingMs: 0,
    sleep: async () => {},
  });

  await run();

  const final = updates.at(-1);
  assert.ok(final, "expected a final updatePost call");
  assert.equal(final.status, "published");
  assert.ok(final.results, "expected per-platform results");
  assert.equal(final.results.instagram?.ok, true);
  assert.equal(final.results.tiktok?.ok, true);
  assert.ok(final.results.instagram?.externalId, "expected an external id from publisher");
});

test("cap guard blocks the (cap+1)th publish to a platform", async () => {
  const { senders, log } = createMockSenders();
  const db = createInMemoryDb();

  const CAP = 2;
  const tinyCaps: Partial<Record<Platform, PlatformCap>> = {
    instagram: { max: CAP, windowMs: 24 * 60 * 60 * 1000 },
  };
  const caps = createCapLedger(tinyCaps);

  for (let i = 0; i < CAP + 1; i++) {
    await db.enqueuePost(duePost({ id: `ig_${i}`, targets: ["instagram"], publishAt: "2026-05-29T09:00:00.000Z" }));
  }

  const updates: ScheduledPost[] = [];
  const spyDb = {
    listDuePosts: db.listDuePosts,
    updatePost: async (p: ScheduledPost) => {
      updates.push(p);
      await db.updatePost(p);
    },
  };

  const run = makePublishRunner({
    publisher: senders.publisher,
    db: spyDb,
    logger: silentLogger,
    caps,
    now: fixedNow,
    minSpacingMs: 0,
    sleep: async () => {},
  });

  await run();

  assert.equal(
    log.published.length,
    CAP,
    `cap guard must stop publishes after ${CAP}; a loop bug cannot exceed the ceiling`,
  );

  const finals = updates.filter((u) => u.status === "published" || u.status === "failed");
  const failed = finals.filter((u) => u.status === "failed");
  assert.equal(failed.length, 1, "exactly the (cap+1)th post fails");
  const blocked = failed[0];
  assert.ok(blocked, "expected the blocked post");
  assert.equal(blocked.results?.instagram?.ok, false);
  assert.match(blocked.results?.instagram?.error ?? "", /cap reached/i);

  assert.equal(caps.countInWindow("instagram", T0), CAP);
});

test("a failed target marks the whole post failed but still records each target", async () => {
  const db = createInMemoryDb();

  const publisher = {
    async publish(_post: ScheduledPost, target: Platform) {
      if (target === "tiktok") return { ok: false, error: "processing_failed" };
      return { ok: true, externalId: `ok_${target}` };
    },
  };

  const updates: ScheduledPost[] = [];
  const spyDb = {
    listDuePosts: db.listDuePosts,
    updatePost: async (p: ScheduledPost) => {
      updates.push(p);
      await db.updatePost(p);
    },
  };

  await db.enqueuePost(duePost({ id: "mixed", targets: ["instagram", "tiktok"] }));

  const run = makePublishRunner({
    publisher,
    db: spyDb,
    logger: silentLogger,
    caps: createCapLedger(),
    now: fixedNow,
    minSpacingMs: 0,
    sleep: async () => {},
  });

  await run();

  const final = updates.at(-1);
  assert.ok(final);
  assert.equal(final.status, "failed");
  assert.equal(final.results?.instagram?.ok, true);
  assert.equal(final.results?.tiktok?.ok, false);
  assert.equal(final.results?.tiktok?.error, "processing_failed");
});

test("createBot exposes the scheduler module and registers the publish-runner job", () => {
  const { senders } = createMockSenders();
  const db = createInMemoryDb();
  const deps = {
    config: {} as never,
    logger: silentLogger,
    db,
    senders,
  };

  const bot = createBot(deps);
  assert.equal(bot.name, "scheduler");

  assert.equal(bot.enabled({ enabled: { scheduler: true } } as never), true);
  assert.equal(bot.enabled({ enabled: { scheduler: false } } as never), false);

  const scheduler = createScheduler();
  bot.registerJobs?.(scheduler);
  assert.deepEqual(scheduler.jobNames(), [PUBLISH_RUNNER_JOB]);
});

test("human-spaced cadence: sleeps between publishes (after the first)", async () => {
  const { senders } = createMockSenders();
  const db = createInMemoryDb();

  await db.enqueuePost(duePost({ id: "spaced", targets: ["instagram", "facebook", "tiktok"] }));

  const sleeps: number[] = [];
  const run = makePublishRunner({
    publisher: senders.publisher,
    db,
    logger: silentLogger,
    caps: createCapLedger(),
    now: fixedNow,
    minSpacingMs: 90_000,
    sleep: async (ms) => {
      sleeps.push(ms);
    },
  });

  await run();

  assert.equal(sleeps.length, 2);
  assert.deepEqual(sleeps, [90_000, 90_000]);
});

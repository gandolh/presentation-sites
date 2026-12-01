import {
  Cadence,
  type CoreDeps,
  type BotModule,
  type Config,
  type Scheduler,
  type ScheduledPost,
  type ContentPublisher,
  type Logger,
} from "../../core/index.ts";

import { createCapLedger, type CapLedger } from "./caps.ts";

export const PUBLISH_RUNNER_JOB = "scheduler.publish-runner";

const DEFAULT_MIN_SPACING_MS = 90_000;

type PublishResult = { ok: boolean; externalId?: string; error?: string };

export interface PublishRunnerOptions {
  publisher: ContentPublisher;
  db: Pick<CoreDeps["db"], "listDuePosts" | "updatePost">;
  logger: Logger;
  caps: CapLedger;
  now?: () => number;
  minSpacingMs?: number;
  sleep?: (ms: number) => Promise<void>;
}

const realSleep = (ms: number): Promise<void> => (ms <= 0 ? Promise.resolve() : new Promise((r) => setTimeout(r, ms)));

function toResult(r: { ok: boolean; externalId?: string; error?: string }): PublishResult {
  const out: PublishResult = { ok: r.ok };
  if (r.externalId !== undefined) out.externalId = r.externalId;
  if (r.error !== undefined) out.error = r.error;
  return out;
}

export function makePublishRunner(opts: PublishRunnerOptions): () => Promise<void> {
  const {
    publisher,
    db,
    logger,
    caps,
    now = () => Date.now(),
    minSpacingMs = DEFAULT_MIN_SPACING_MS,
    sleep = realSleep,
  } = opts;

  return async function publishRunner(): Promise<void> {
    const startedMs = now();
    const nowIso = new Date(startedMs).toISOString();

    const due = await db.listDuePosts(nowIso);
    if (due.length === 0) {
      logger.debug("no due posts");
      return;
    }
    logger.info("publishing due posts", { count: due.length });

    let publishedSoFar = 0;

    for (const post of due) {
      const results: NonNullable<ScheduledPost["results"]> = { ...(post.results ?? {}) };
      const publishing: ScheduledPost = { ...post, status: "publishing", results };
      await db.updatePost(publishing);

      let allOk = post.targets.length > 0;

      for (const target of post.targets) {
        if (publishedSoFar > 0 && minSpacingMs > 0) {
          await sleep(minSpacingMs);
        }

        const targetNowMs = now();

        if (!caps.canPublish(target, targetNowMs)) {
          const error = `cap reached for ${target}: refusing to publish (window ceiling hit)`;
          logger.warn("publish blocked by cap guard", {
            postId: post.id,
            target,
            countInWindow: caps.countInWindow(target, targetNowMs),
          });
          results[target] = { ok: false, error };
          allOk = false;
          continue;
        }

        let result: PublishResult;
        try {
          const r = await publisher.publish(post, target);
          result = toResult(r);
        } catch (err) {
          result = { ok: false, error: `publish threw: ${String(err)}` };
        }

        results[target] = result;
        publishedSoFar += 1;

        if (result.ok) {
          caps.record(target, targetNowMs);
        } else {
          allOk = false;
          logger.error("publish failed", {
            postId: post.id,
            target,
            error: result.error ?? "unknown",
          });
        }
      }

      const finished: ScheduledPost = {
        ...post,
        status: allOk ? "published" : "failed",
        results,
      };
      await db.updatePost(finished);

      logger.info("post processed", {
        postId: post.id,
        status: finished.status,
        targets: post.targets.length,
      });
    }
  };
}

export const createBot = (deps: CoreDeps): BotModule => {
  const log = deps.logger.child("scheduler");
  const caps = createCapLedger();

  const runner = makePublishRunner({
    publisher: deps.senders.publisher,
    db: deps.db,
    logger: log,
    caps,
    minSpacingMs: deps.config.publishSpacingMs,
  });

  return {
    name: "scheduler",
    enabled: (config: Config) => config.enabled.scheduler,
    registerJobs(scheduler: Scheduler) {
      scheduler.register(PUBLISH_RUNNER_JOB, Cadence.every15Min, runner);
      log.debug("scheduler.registerJobs", { job: PUBLISH_RUNNER_JOB });
    },
  };
};

import type { Config } from "./config.ts";
import type { Logger } from "./logger.ts";
import type { Db } from "./db.ts";
import type { Senders } from "./senders.ts";
import type { WebhookRouter } from "./webhook.ts";
import type { Scheduler } from "./scheduler.ts";
import type { BotName } from "./types.ts";

export interface CoreDeps {
  config: Config;
  logger: Logger;
  db: Db;
  senders: Senders;
}

export interface BotModule {
  name: BotName;
  enabled(config: Config): boolean;
  registerWebhooks?(router: WebhookRouter): void;
  registerJobs?(scheduler: Scheduler): void;
}

export type CreateBot = (deps: CoreDeps) => BotModule;

export * from "./types.ts";
export * from "./config.ts";
export * from "./logger.ts";
export * from "./db.ts";
export * from "./senders.ts";
export * from "./webhook.ts";
export * from "./scheduler.ts";

export { createSqliteDb } from "./db-sqlite.ts";
export { createLiveSenders } from "./senders-live.ts";
export { startWebhookServer, parseMetaInbound, errorKind } from "./webhook-http.ts";

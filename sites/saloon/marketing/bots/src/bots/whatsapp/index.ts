import type { CoreDeps, BotModule, Config } from "../../core/index.ts";
import { Cadence } from "../../core/index.ts";
import { makeReminderJob, makeConfirmationJob, makePurgeJob, jobDepsFrom, type Clock } from "./jobs.ts";
import { makeInboundHandler, handlerDepsFrom } from "./handler.ts";

export interface WhatsAppBotOptions {
  now?: Clock;
}

export const createBot = (deps: CoreDeps, opts: WhatsAppBotOptions = {}): BotModule => {
  const log = deps.logger.child("whatsapp");
  const now: Clock = opts.now ?? (() => new Date());

  return {
    name: "whatsapp",
    enabled: (config: Config) => config.enabled.whatsapp,

    registerJobs(scheduler) {
      const jd = jobDepsFrom(deps, log, now);
      scheduler.register("whatsapp:confirmations", Cadence.every15Min, makeConfirmationJob(jd));
      scheduler.register("whatsapp:reminders", Cadence.hourly, makeReminderJob(jd));
      scheduler.register("whatsapp:purge", Cadence.daily, makePurgeJob({ ...jd, config: deps.config }));
      log.debug("whatsapp jobs registered", {
        jobs: ["whatsapp:confirmations", "whatsapp:reminders", "whatsapp:purge"],
      });
    },

    registerWebhooks(router) {
      const handler = makeInboundHandler(handlerDepsFrom(deps, log));
      router.onMessage("whatsapp", handler);
      log.debug("whatsapp inbound handler registered");
    },
  };
};

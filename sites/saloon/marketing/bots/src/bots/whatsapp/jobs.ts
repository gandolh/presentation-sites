import type { CoreDeps, Appointment, Logger, Db, Senders, Config } from "../../core/index.ts";
import { errorKind, redact } from "../../core/index.ts";
import { TEMPLATES, SERVICE_LABELS } from "./messages.ts";

const PLATFORM = "whatsapp";
const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

export type Clock = () => Date;

export function formatRoDate(iso: string): string {
  const d = new Date(iso);
  return new Intl.DateTimeFormat("ro-RO", {
    timeZone: "Europe/Bucharest",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(d);
}

export function formatRoTime(iso: string): string {
  const d = new Date(iso);
  return new Intl.DateTimeFormat("ro-RO", {
    timeZone: "Europe/Bucharest",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(d);
}

interface JobDeps {
  db: Db;
  senders: Senders;
  log: Logger;
  now: Clock;
}

export function makeReminderJob(deps: JobDeps): () => Promise<void> {
  const { db, senders, log, now } = deps;
  return async () => {
    const from = new Date(now().getTime() + 23 * HOUR_MS).toISOString();
    const to = new Date(now().getTime() + 25 * HOUR_MS).toISOString();
    const due = await db.listAppointmentsBetween(from, to);

    let sent = 0;
    let failed = 0;
    for (const appt of due) {
      try {
        if (appt.status !== "confirmed") continue;
        if (appt.reminderSentAt) {
          log.debug("reminder skipped (already sent)", { to: redact(appt.phoneE164) });
          continue;
        }
        if (await db.isOptedOut(PLATFORM, appt.phoneE164)) {
          log.debug("reminder skipped (opted out)", { to: redact(appt.phoneE164) });
          continue;
        }
        const res = await senders.whatsapp.sendTemplate(appt.phoneE164, TEMPLATES.reminder, {
          nume: appt.clientName,
          ora: formatRoTime(appt.startsAt),
        });
        if (res.ok) {
          sent++;
          await db.upsertAppointment({ ...appt, reminderSentAt: now().toISOString() });
        } else {
          failed++;
          log.warn("reminder send failed", { appointment: appt.id });
        }
      } catch (err) {
        failed++;
        log.warn("reminder send failed", { appointment: appt.id, error: errorKind(err) });
      }
    }
    log.info("reminder job ran", { due: due.length, sent, failed });
  };
}

export function makeConfirmationJob(deps: JobDeps): () => Promise<void> {
  const { db, senders, log, now } = deps;
  return async () => {
    const from = now().toISOString();
    const to = new Date(now().getTime() + 60 * DAY_MS).toISOString();
    const upcoming = await db.listAppointmentsBetween(from, to);

    let sent = 0;
    let failed = 0;
    for (const appt of upcoming) {
      try {
        if (appt.status !== "confirmed") continue;
        if (appt.confirmationSentAt) continue;
        if (await db.isOptedOut(PLATFORM, appt.phoneE164)) continue;
        const res = await senders.whatsapp.sendTemplate(appt.phoneE164, TEMPLATES.confirmation, {
          nume: appt.clientName,
          serviciu: SERVICE_LABELS[appt.service],
          data: formatRoDate(appt.startsAt),
          ora: formatRoTime(appt.startsAt),
        });
        if (res.ok) {
          sent++;
          await db.upsertAppointment({ ...appt, confirmationSentAt: now().toISOString() });
        } else {
          failed++;
          log.warn("confirmation send failed", { appointment: appt.id });
        }
      } catch (err) {
        failed++;
        log.warn("confirmation send failed", { appointment: appt.id, error: errorKind(err) });
      }
    }
    log.info("confirmation job ran", { scanned: upcoming.length, sent, failed });
  };
}

export async function sendConfirmation(appt: Appointment, senders: Senders, db: Db, log: Logger): Promise<boolean> {
  if (await db.isOptedOut(PLATFORM, appt.phoneE164)) {
    log.debug("confirmation skipped (opted out)", { to: redact(appt.phoneE164) });
    return false;
  }
  const res = await senders.whatsapp.sendTemplate(appt.phoneE164, TEMPLATES.confirmation, {
    nume: appt.clientName,
    serviciu: SERVICE_LABELS[appt.service],
    data: formatRoDate(appt.startsAt),
    ora: formatRoTime(appt.startsAt),
  });
  return res.ok;
}

export function makePurgeJob(deps: JobDeps & { config: Config }): () => Promise<void> {
  const { db, log, now, config } = deps;
  return async () => {
    const removed = await db.purgeExpired({
      nowIso: now().toISOString(),
      appointmentDays: config.retention.appointmentDays,
      enquiryDays: config.retention.enquiryDays,
    });
    log.info("retention purge ran", removed);
  };
}

export function jobDepsFrom(deps: CoreDeps, log: Logger, now: Clock): JobDeps {
  return { db: deps.db, senders: deps.senders, log, now };
}

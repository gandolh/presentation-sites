import { FIXED_NOW_ISO } from "./mocks.ts";

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = 60 * MS_PER_SECOND;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;
const MS_PER_DAY = 24 * MS_PER_HOUR;

export interface FakeClock {
  nowMs(): number;
  nowIso(): string;
  advanceMs(ms: number): void;
  advanceSeconds(seconds: number): void;
  advanceMinutes(minutes: number): void;
  advanceHours(hours: number): void;
  advanceDays(days: number): void;
  setTo(instant: string | number): void;
  reset(): void;
}

export function createFakeClock(startIso: string = FIXED_NOW_ISO): FakeClock {
  const startMs = Date.parse(startIso);
  if (!Number.isFinite(startMs)) {
    throw new Error(`createFakeClock: invalid start instant "${startIso}"`);
  }

  let currentMs = startMs;

  return {
    nowMs() {
      return currentMs;
    },
    nowIso() {
      return new Date(currentMs).toISOString();
    },
    advanceMs(ms) {
      currentMs += ms;
    },
    advanceSeconds(seconds) {
      currentMs += seconds * MS_PER_SECOND;
    },
    advanceMinutes(minutes) {
      currentMs += minutes * MS_PER_MINUTE;
    },
    advanceHours(hours) {
      currentMs += hours * MS_PER_HOUR;
    },
    advanceDays(days) {
      currentMs += days * MS_PER_DAY;
    },
    setTo(instant) {
      const ms = typeof instant === "number" ? instant : Date.parse(instant);
      if (!Number.isFinite(ms)) {
        throw new Error(`FakeClock.setTo: invalid instant "${String(instant)}"`);
      }
      currentMs = ms;
    },
    reset() {
      currentMs = startMs;
    },
  };
}

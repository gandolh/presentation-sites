export type Job = () => Promise<void>;

export interface Scheduler {
  register(name: string, everyMs: number, job: Job): void;
}

export interface SchedulerControl extends Scheduler {
  jobNames(): string[];
  runJob(name: string): Promise<void>;
  runAll(): Promise<void>;
  start(onError?: (name: string, err: unknown) => void): () => void;
}

export function createScheduler(): SchedulerControl {
  const jobs = new Map<string, { everyMs: number; job: Job }>();
  return {
    register(name, everyMs, job) {
      if (jobs.has(name)) throw new Error(`Duplicate job name: ${name}`);
      jobs.set(name, { everyMs, job });
    },
    jobNames() {
      return [...jobs.keys()];
    },
    async runJob(name) {
      const entry = jobs.get(name);
      if (!entry) throw new Error(`No such job: ${name}`);
      await entry.job();
    },
    async runAll() {
      for (const { job } of jobs.values()) await job();
    },
    start(onError) {
      const timers: ReturnType<typeof setInterval>[] = [];
      for (const [name, { everyMs, job }] of jobs) {
        const tick = (): void => {
          void job().catch((err) => onError?.(name, err));
        };
        timers.push(setInterval(tick, everyMs));
      }
      return () => {
        for (const t of timers) clearInterval(t);
      };
    },
  };
}

export const Cadence = {
  everyMinute: 60_000,
  every15Min: 15 * 60_000,
  hourly: 60 * 60_000,
  daily: 24 * 60 * 60_000,
} as const;

export type LogLevel = "debug" | "info" | "warn" | "error";

export interface Logger {
  debug(msg: string, meta?: Record<string, unknown>): void;
  info(msg: string, meta?: Record<string, unknown>): void;
  warn(msg: string, meta?: Record<string, unknown>): void;
  error(msg: string, meta?: Record<string, unknown>): void;
  child(scope: string): Logger;
}

export function redact(value: string | undefined | null): string {
  if (!value) return "***";
  if (value.length <= 3) return "***";
  return "*".repeat(value.length - 3) + value.slice(-3);
}

const order: Record<LogLevel, number> = { debug: 0, info: 1, warn: 2, error: 3 };

export function createLogger(minLevel: LogLevel = "info", scope = ""): Logger {
  const emit = (level: LogLevel, msg: string, meta?: Record<string, unknown>) => {
    if (order[level] < order[minLevel]) return;
    const line = {
      level,
      scope: scope || undefined,
      msg,
      ...(meta ?? {}),
    };
    const sink = level === "error" || level === "warn" ? console.error : console.log;
    sink(JSON.stringify(line));
  };

  return {
    debug: (m, meta) => emit("debug", m, meta),
    info: (m, meta) => emit("info", m, meta),
    warn: (m, meta) => emit("warn", m, meta),
    error: (m, meta) => emit("error", m, meta),
    child: (childScope) => createLogger(minLevel, scope ? `${scope}:${childScope}` : childScope),
  };
}

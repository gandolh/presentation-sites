const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
const WEEK_MINUTES = 7 * 24 * 60;
/** A service stays "next" this long after it starts, for somebody on the way to it. */
const LATE_MINUTES = 30;

export interface WeeklyService {
  weekday: (typeof DAYS)[number];
  /** "HH:MM", on the parish's clock. */
  time: string;
}

/** The weekday and minute the parish's wall clock shows at `moment`, as minutes since Monday 00:00. */
function weekMinute(moment: Date): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Bucharest",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(moment);
  const read = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "";
  const day = DAYS.indexOf(read("weekday").toLowerCase() as WeeklyService["weekday"]);
  return day * 24 * 60 + Number(read("hour")) * 60 + Number(read("minute"));
}

export function nextService<T extends WeeklyService>(services: readonly T[], moment: Date): T | undefined {
  const now = weekMinute(moment);
  const minutesLeft = (service: T) => {
    const [hours = 0, minutes = 0] = service.time.split(":").map(Number);
    const end = DAYS.indexOf(service.weekday) * 24 * 60 + hours * 60 + minutes + LATE_MINUTES;
    // One that ran out this very minute is a whole week away.
    return (end - now + WEEK_MINUTES) % WEEK_MINUTES || WEEK_MINUTES;
  };
  return [...services].sort((a, b) => minutesLeft(a) - minutesLeft(b))[0];
}

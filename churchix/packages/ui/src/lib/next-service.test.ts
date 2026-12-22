import { expect, test } from "vitest";

import { nextService } from "./next-service.ts";

const week = [
  { weekday: "sat", time: "17:00", label: "Vecernia" },
  { weekday: "sun", time: "09:30", label: "Liturghia" },
] as const;

// Each moment is written in UTC: Romania is at +2 in winter and +3 in summer.
const cases: [string, string, string][] = [
  ["a Monday morning", "2026-06-01T06:00:00Z", "Vecernia"],
  ["Sunday, 29 minutes after the last service started", "2026-06-07T06:59:00Z", "Liturghia"],
  ["Sunday, 30 minutes after it started", "2026-06-07T07:00:00Z", "Vecernia"],
  ["Saturday before the service", "2026-06-06T13:00:00Z", "Vecernia"],
  ["Saturday evening", "2026-06-06T16:00:00Z", "Liturghia"],
  ["spring forward, 09:59 on the parish's clock", "2026-03-29T06:59:00Z", "Liturghia"],
  ["spring forward, 10:00 on the parish's clock", "2026-03-29T07:00:00Z", "Vecernia"],
  ["autumn back, 09:59 on the parish's clock", "2026-10-25T07:59:00Z", "Liturghia"],
  ["autumn back, 10:00 on the parish's clock", "2026-10-25T08:00:00Z", "Vecernia"],
];

test.each(cases)("%s (%s): %s", (_when, moment, label) => {
  expect(nextService(week, new Date(moment))?.label).toBe(label);
});

test("an empty week has no next service", () => {
  expect(nextService([], new Date("2026-06-01T06:00:00Z"))).toBeUndefined();
});

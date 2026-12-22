# Task 50: The parish page names the next service of today

**Depends on:** none.

**Builder:** Sonnet: a small script in one component.

**Before you start:** run `brief-board guide`.

Filed 2026-12-22 by an improvements sweep over the estate's repos. The code was read again before filing. Line numbers
are from that day.

## Context

The parish home page names the next service. It should be right on the day and at the hour someone reads it.

`churchix/apps/parohia-harlesti-bacau/src/pages/index.astro:43-58` picks it with the date of the build. The site is
static, so a build on a Monday shows Monday's service all week. On the day itself a service that ended hours ago still
counts as next. `sites/auto-service` already works out "open now" in the browser, in Romanian time.

## Decisions

All settled. None is open.

- **A small script in the page picks the service** from the weekly list, by weekday and time in `Europe/Bucharest`. It
  runs when the page loads and when someone comes back to it.
- **A service counts as next until 30 minutes after it starts.** Then the following one shows.
- **Without the script the box shows the weekly list's Sunday service with its day**, which is never false.
- **Only the weekly list counts**, as today.

## Files you OWN

- `churchix/apps/parohia-harlesti-bacau/src/pages/index.astro`, `churchix/packages/ui/src/components/Hero.astro`, a
  small function with its test

## Files you must NOT touch

- The other churchix pages

## What to do

1. Write the function (list, moment) and test a Monday morning, the last service on Sunday, and both changes of the
   clock.
2. Use it in the script.

## Acceptance

- The function gives the right service in each test, and the built page holds no weekday from the build.
- The repo's check exits 0. Deploy step: `churchix`, the owner's.

## Outcome (2026-12-22)

Built in the commit ending "(brief 50)".

- `churchix/packages/ui/src/lib/next-service.ts` picks from the weekly list on the `Europe/Bucharest` clock. A service
  is next until 30 minutes after it starts, and at the 30th minute the following one shows.
- The script sits in `Hero.astro`. It runs on load, on `pageshow` and when the tab becomes visible.
- The built page names "Sfânta Liturghie, Duminică 09:30" whatever the day of the build.
- churchix had no test runner. `@churchix/ui` got Vitest (5.1.2) and a `test` script, and `test` joined
  `npm run check`. The brief listed none of `package.json`, the lockfile or the two corpus lines.

Checks: `npm run check` in `churchix/` exits 0. The built page looked at on a throwaway server at 390x844 and
1280x800 with the browser's clock set to Monday 09:00, Sunday 09:59 and Sunday 10:00, once through a return to the
tab, and once with no script.

**Owner step:** `node cli.ts churchix deploy` from the vps-deploy checkout.

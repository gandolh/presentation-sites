---
title: What the watch site's test briefs left
created: 2026-12-29
status: open
tags: [tavi, e2e]
---

# What the watch site's test briefs left

Seen while briefs 69 and 70 were built. Both were read in the code; neither was measured.

- **A skipped test still opens a page.** `e2e/tavi.spec.ts`, the file's `beforeEach`: since brief 69 it takes
  `page`, so Playwright opens a page for every test, also for the ones the first line skips because another site
  is running. A whole run of another site skips this file's tests one page at a time. A first `beforeEach` with
  only the skip, and a second one that takes `page`, would end that: a fixture is only set up for the hook that
  asks for it.
- **A stopped clock on a page that is held up again and again.** `sites/tavi/src/lib/sound.ts`, `look`: every
  hold-up of more than the look-ahead gives the figure one more trusted second. If the clock really stopped and the
  page keeps hanging, the ticks go on a second at a time. That is the decision's wording (one second of trust after
  a hold-up) taken literally; a limit on how often in a row would be a new decision.

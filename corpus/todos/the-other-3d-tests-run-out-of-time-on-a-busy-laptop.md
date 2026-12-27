---
title: The other 3D tests run out of time on a busy laptop
created: 2026-12-27
status: open
tags: [tavi, e2e]
---

Left by the builder of task 68, which made five frame and tick tests of the watch site independent of the machine.

- **Nine other tests of the watch site ran out of their 30 seconds** in one run of the whole suite at a load of 15 to 25, and
  all nine passed when they ran without the rest. Task 68 changed none of them. `e2e/floor-focus.spec.ts` and
  `e2e/mobile-menu.spec.ts` are among those that can still do this at a load of about 15 or more. The test browser draws
  the 3D view with the processor, and a frame then comes every 165 to 190 ms.
- **The whole watch suite has not been green in one run since task 68,** because the laptop was never quiet. Run it once on
  a quiet machine.
- **Three of task 68's tests paint no 3D** (`paintNo3D` in `e2e/tavi.spec.ts`): the page's own code runs and WebGL's draw
  calls do nothing. They look at no picture, but they no longer cover real drawing.
- Seen in the page and left: when the page is held up for over a second, the sound drops the figure's clock and picks the
  beat up anew (`clockOf` in `sites/tavi/src/lib/figure.ts`), so one gap is off the beat. A slow computer could hear it.

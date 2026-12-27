# Task 68: Tavi's tests of frames and ticks ask for what the page decides, not for what the machine manages

**Depends on:** none.

**Builder:** Opus: no assertion may get weaker while the clock goes out of it.

**Before you start:** run `brief-board guide`.

Filed 2026-12-27 from this repo's open todos, which the owner had read and asked to be built: stored data stays as it
is, and nothing a person sees changes without an approved drawing. The code was read again before filing. Line numbers
are from that day.

## Context

Two browser tests of the watch site fail on a busy laptop, though the site is as it was when they last passed. They
count how many frames or ticks come in a fixed time, and the test browser draws the 3D view with the processor. So
they measure the machine and not the page.

Both are in `e2e/tavi.spec.ts`:

- "the view asks for no frame over 2 s ..." (line 1732) wants more than 5 frames in 500 ms while the view plays, and
  got 2 to 4.
- "ticks six times a second at 1× ..." (line 2558) wants more than 5 ticks a second over 3 s, and got 2 to 4.

Seen twice by the builder of brief 63, the second time at a load of about 5. The cause fits the code, read and not
run. The view asks for its next frame only after it has drawn one (`sites/tavi/src/three/view.ts:290-292`), so at 200
ms a frame there are 2 or 3 in that time. The sound plans its ticks 250 ms ahead (`sites/tavi/src/lib/sound.ts:22`),
and when the page's thread is held up for longer it leaves the missed beats out (lines 110-113).

Three more tests in the file have the same kind of clock: "the loop asks for no frame and draws nothing ..." (more
than 5 changes in 500 ms, line 1408), "follows the speed: about 0.6 a second at 1/10" (line 2591) and "the reserve
falls in real time at 1× ..." (line 2657, at least half of three seconds counted).

## Decisions

All settled. None is open.

- **Frames are turned by hand.** While the figure plays, the test holds back `requestAnimationFrame` and lets the
  waiting frame run ten times, one after the other. After each turn the page has asked for exactly one more, and the
  figure's time has moved. This is stricter than "more than 5": a view that skips every second frame fails.
- **Ticks are read by the time they are planned for.** The test notes the `when` of each `start` of a sound source. At
  1× every gap is a whole number of sixths of a second, within 10 ms, and gaps of exactly one sixth are among them. At
  1/10 the same holds with ten sixths. A page that was held up leaves beats out, and the gap is then two or three
  sixths, which is right.
- **The reserve is compared with the figure's own time.** After at least a second of `t`, the hours used are `t`
  divided by 3600, however long the machine took for it.
- **"It starts again" waits for it.** The four checks of the kind "more than 0 in 300 ms" wait until the first frame
  comes.
- **"Nothing happens" keeps its fixed time.** No frame, no change and no tick in one or two seconds can only fail when
  the page does something, so a slow machine doesn't matter there.
- **No limit gets looser and no test goes.** The site itself doesn't change.

## Files you OWN

- `e2e/tavi.spec.ts` (the five tests and the helpers `countFrames` and `activity`)

## Files you must NOT touch

- `sites/tavi/src/`, `e2e/playwright.config.ts`, the other specs in `e2e`

## What to do

1. Run the five tests alone on a quiet machine, on the phone and the desktop, and write the counts down. If one of the
   two fails there as well, the page may be at fault: find out before you change the test, and stop if it is.
2. Change the five tests.
3. Break the page five times, one break for each test, and put it back each time: the view asks for a frame every
   second turn, the clock figure stops after one frame, the ticks come at half the pace, the speed is ignored, the
   reserve falls twice as fast. Each break turns its test red.
4. Run the five with something heavy beside them, at a load of 5 or more.

## Acceptance

- The outcome has the counts of step 1 and the red line of each break of step 3.
- `SITES=tavi npm run test:e2e` passes on the phone and the desktop on a quiet machine, and the five changed tests
  pass three times in a row at a load of 5 or more.
- `git diff --stat` names no file under `sites`.
- `npm run check` exits 0.

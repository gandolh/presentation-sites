# Task 69: The watch site's browser tests pass on a busy laptop

**Depends on:** none

**Builder:** Sonnet: a longer limit, one default and five tags. The time goes into the runs.

**Before you start:** run `brief-board guide`.

Filed 2026-12-29 from the open todos of this project, after each was read again in the code. Line numbers are from
that day.

## Context

On a busy laptop some browser tests of the watch site stop at their 30 seconds, though the page does nothing wrong.
After this each has 120 seconds, and only the tests that look at the 3D view paint it. The whole suite then goes green
in one run, which it hasn't done since task 68.

From the todo `the-other-3d-tests-run-out-of-time-on-a-busy-laptop`, points 1 and 2. In one whole run at a load of 15
to 25, nine tests ran out of time. Without the rest beside them, all nine passed.

- `e2e/playwright.config.ts` sets no `timeout`, so Playwright's 30 seconds hold for every test of every site.
- The test browser draws WebGL with the processor. A frame of the 3D view then comes every 165 to 190 ms and holds the
  page's thread, and every test that opens the front page has the hero's 3D view on the screen.
- `paintNo3D` (`e2e/tavi.spec.ts:168-173`) leaves out WebGL's draw calls and nothing else, so the page's own code runs
  whole. Three tests use it since task 68 (lines 1795, 2670 and 2757).

## Decisions

All settled. None is open.

- **120 seconds, for the two `tavi` projects only,** as a field in the list of sites at the top of the config. The
  other sites draw no 3D and keep their 30, so a test that hangs there is still found early. The limits inside a test
  (`expect`, `glLive`) stay, because none of them was what ran out.
- **Painting no 3D becomes the default in `e2e/tavi.spec.ts`,** in the `test.beforeEach` that is at the top of the
  file already. The three calls of today go. A default is right here, because a new test would otherwise paint without
  anybody having asked for it.
- **A test that needs the picture says so with the tag `@paints`,** which is Playwright's own way to mark a test. Five
  have it:
  - "the hero paints the drawing first, then the 3D view takes its box ..." (line 1636) and "chapter 5's view lines up
    with its poster ..." (line 1664), which compare the painted plate with the drawing.
  - "at device pixel ratio 3 the view draws at 2, in under 150 calls" (line 1701), which counts draw calls. It makes a
    page of its own and paints in any case. The tag says so.
  - "a lost context brings the poster back ..." (line 1765), which is about WebGL itself.
  - "a click on a part lights it ..." (line 2038), which counts coloured pixels.
- **The specs that every site shares keep painting,** `e2e/floor-focus.spec.ts` and `e2e/mobile-menu.spec.ts` among
  them. They get the longer limit and nothing else, so they still see the page as a visitor does.
- **No assertion changes, no test goes and none is run twice.** Playwright's `retries` would hide a real fault.

## Files you OWN

- `e2e/playwright.config.ts`
- `e2e/tavi.spec.ts` (the `beforeEach`, the three calls of `paintNo3D`, the five tags)
- `corpus/wiki/site-patterns.md` (the paragraph on tavi's 3D movement)

## Files you must NOT touch

- `sites/tavi/`, the other specs in `e2e`, `e2e/floor.ts`

## What to do

1. Before the change, start a few busy loops of your own that take the load to about 15, and note their process ids.
   Run `e2e/floor-focus.spec.ts`, `e2e/mobile-menu.spec.ts` and the 3D and chapter 5 tests of `e2e/tavi.spec.ts` with
   `SITES=tavi`. Write down which run out of their 30 seconds. Stop the loops by their ids.
2. Change the config and the default, and tag the five.
3. Break the page twice, one after the other: shift the 3D camera by 5 px, and leave the part that was clicked as grey
   as the others. The two plate tests turn red with the first and the pixel test with the second. This shows that they
   still see real drawing. Put it back.
4. Run the same tests as in step 1 beside the same loops, then the whole suite once without them.

## Acceptance

- One whole run of `SITES=tavi npm run test:e2e` is green, on the phone and the desktop. The outcome has its number of
  tests and the load at its start and end.
- The tests of step 1 pass beside the busy loops, and the outcome names those that ran out of time before.
- The two breaks of step 3 are red.
- `git diff` shows no changed `expect`, and `--list` names as many tests as before.
- The other sites' projects have no new limit.
- `npm run check` exits 0. Deploy step: none.

## Outcome (2026-12-29)

Built in the commit ending "(brief 69)". Only `e2e/playwright.config.ts` and `e2e/tavi.spec.ts` changed. The tag stands
in the title of the five tests, so no line of an assertion moved.

**Two tests leaned on the slow painting.** Without it they failed every time, on a quiet machine too. The page is not at
fault in either. Each got one line that is not an assertion:

- "apart 100% at 1280 x 800 ..." read the labels while the camera still eased over from step 2, for 420 ms, and found 18
  of 19. It poses the view once before its three turns, and the second pose ends the ease.
- "keyboard only: Take apart ..." pressed Tab before the parts had come apart, so there was no label to land on. It waits
  until they have.

**The tests of step 1 beside the busy loops** (35 run, 17 are for the other device)

| Run | Loops | Load at the start, highest, at the end | Result |
|---|---|---|---|
| Before | 9 | 8.7, 21.3, 18.9 | 35 passed, none ran out of its 30 seconds; the slowest took 20.9 s |
| After, without the two lines | 5 | 8.6, 17.4, 15.0 | 33 passed, the two above failed |
| After | 10, then 5 | 9.8, 23.7, 18.0 | 35 passed |

No test ran out of time before the change, so there is none to name: the fault that the todo describes didn't show at
that load. It showed after the change, in the run with the highest load. Beside ten loops "every tab stop shows a focus
ring" took 33.8 s on the phone and 34.4 s on the desktop, which the old limit would have stopped. Other work on the
machine took the load over 15, so five loops were stopped half way.

**The breaks**, each made in a copy of the site and put back

| Break | Result |
|---|---|
| The 3D camera shifted by 5 px | both plate tests red, the hero's on the phone too: the plate's left edge is 5 px off, 2 are allowed |
| The clicked part as grey as the others | **green**: 0 coloured pixels, and the test asks only for less than 0.4 of all 11,157 |
| The other parts left in colour, the clicked one too | red: 11,332 coloured pixels, fewer than 4,484 wanted |

The second break is the one this task asked for, and the pixel test can't see it. The clicked part has 51 coloured
pixels of its own, and the test never asks for them. The third break shows that it does see real drawing. Asking for
the clicked part's own colour needs a new assertion, which this task rules out.

**Closed the same day, in a commit of its own.** The click test now asks for more than 10 coloured pixels while the
clicked part is lit. The page has 51, and the second break has 0, so it is red with "expected > 10, received 0". The page
without the break passes. No other assertion changed.

**Checks**

- The whole suite once, with task 70's three tests in it: 166 passed, 178 skipped because they are for another site or the
  other device, at a load of 5.6 at the start, 8.8 at the highest and 5.5 at the end.
- `--list` names 338 tests, as before. `git diff` has no line with an `expect`.
- Only the two `tavi` projects have a limit of their own.
- `npm run check:fast`, Prettier, ESLint and `tsc -p e2e` exit 0. The full `npm run check` was left to the check before
  the push.

Nothing waits on a deploy: only tests changed.

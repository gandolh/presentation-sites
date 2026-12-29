# Task 70: The ticks stay on the beat after the page was held up

**Depends on:** 69, because both change the tick tests.

**Builder:** Opus: one rule in the sound's clock, with cases where the clock really has stopped.

**Before you start:** run `brief-board guide`.

Filed 2026-12-29 from the open todos of this project, after each was read again in the code. Line numbers are from
that day.

## Context

When the page of the watch site is held up for more than a second, the ticking sound loses its beat and starts a new
one. The gap between two ticks is then too short or too long, and a visitor on a slow computer can hear it. After this
the ticks go on where the old beat says.

From the todo `the-other-3d-tests-run-out-of-time-on-a-busy-laptop`, point 4. The builder of task 68 met it in the
tick test at a load of 20.

- A moving figure notes its time on every frame (`markClock`, `sites/tavi/src/lib/figure.ts:114-116`). `clockOf`
  (lines 118-121) gives nothing when that note is older than 1000 ms.
- `look` (`sites/tavi/src/lib/sound.ts:90-119`) runs every 30 ms and plans the ticks 250 ms ahead. When the page was
  held up for over a second, the first look can come before the first frame. The note is old then, and the sound takes
  the clock for lost.
- **For the hero** the sound begins a new beat 20 ms later (line 106), and begins again when the figure's note is back
  (line 100).
- **For chapters 3, 4 and 5** the figure is no longer among the moving ones (line 44). The sound goes silent, or to
  another figure on the screen, and begins again with the next frame.
- Chapters 1 and 2 turn by CSS and note no time, so this never happens there.

It is heard and not seen, so nothing is drawn.

## Decisions

All settled. None is open.

- **The second in which a figure's note counts is one in which the page could run.** When a look comes more than 250
  ms after the one before, the page was held up. The figure that the sound already follows then has a full second from
  that look to give a new note. Until then its clock counts as running, in line 44 and in line 98. So the figure, the
  speed and the beat stay the same, and no new beat begins. 250 ms is the time that the sound plans ahead
  (`LOOK_AHEAD`), so after a shorter hold-up no tick was missed.
- **The rule is in `sites/tavi/src/lib/sound.ts`.** `clockOf` already takes the age it accepts as its second argument,
  so `figure.ts` stays.
- **Only at 1×.** After a hold-up the figure is behind: a frame moves it by a quarter of a second at most (`MAX_STEP`,
  `sites/tavi/src/lib/clockFigure.ts:6` and `sites/tavi/src/three/view.ts:68`). At 1×, with six swings a second,
  nobody can see that a tick and a swing are apart. At 1/10 and 1/100 one beat takes 1.7 or 17 seconds, and a tick
  beside a wheel that stands still is easy to notice. There the sound takes the figure's clock again after a hold-up,
  as today.
- **A clock that has really stopped still ends the sound.** When the 3D view loses its context, chapter 5 shows a
  still poster and gives no more notes. A second later the figure counts as stopped, as today.
- **Pause, a hidden tab, a held step, an empty spring and another figure or speed work as today.** They are asked for
  before the note is.
- **Beats that went by while the page was held up are left out,** as today. The sound doesn't make up for them.

## Files you OWN

- `sites/tavi/src/lib/sound.ts`
- `e2e/tavi.spec.ts` (new tests beside the tick tests, from line 2669)
- `corpus/wiki/decisions-tavi.md` (the line on the ticking sound)

## Files you must NOT touch

- `sites/tavi/src/lib/figure.ts`, `sites/tavi/src/lib/clockFigure.ts`, `sites/tavi/src/three/view.ts`,
  `e2e/playwright.config.ts`

## What to do

1. Write the tests and see the first two fail.
   - The hero at 1×: let it tick for a second, hold the frames (`holdFrames`), keep the page's thread busy for 1.2 s,
     wait 100 ms so that a look comes first, then let the frames go (`letFramesGo`) and note three more seconds. Every
     gap is a whole number of beats, by `expectTicksEvery`. Without the held frames the first frame may come before
     the first look, and the fault doesn't show.
   - The same with chapter 4's balance at 1×.
   - Chapter 5 on the desktop: lose the 3D context as the test at line 1765 does, and keep the thread busy for 1.2 s
     in the same step, so that the new second begins with a clock that has stopped. After two more seconds no tick is
     planned. This one passes before the change too.
2. Add the rule.
3. Break it twice: no second after a hold-up, and one that never ends. The first two tests turn red with the one, the
   third with the other. Put it back.
4. Listen once in a browser with the sound on, or say in the outcome that nobody did.

## Acceptance

- The three tests pass on the desktop, three times in a row, and the first one on the phone too.
- "ticks six times a second at 1× ..." and "follows the speed: about 0.6 a second at 1/10" pass unchanged.
- At 1/10 and 1/100 `look` takes the same way through the code as before. The outcome says where that is seen.
- `npm run check` exits 0. Deploy step: the watch site (`tavi`), the owner's.

## Outcome (2026-12-29)

Built in the commit ending "(brief 70)". Of the site only `sites/tavi/src/lib/sound.ts` changed.

- **The rule.** When a look comes more than 250 ms after the one before, the figure that the sound follows is trusted for
  one second more. In that second an old note doesn't take it off the moving figures and doesn't begin a new beat. The
  second belongs to the beat, so another figure never gets it.
- **At 1/10 and 1/100 nothing changed.** `trustedFigure` gives nothing unless both the beat and the figure are at 1×. With
  nothing given, the two conditions in `nearestMoving` and `look` come out as the old ones. Read, not run, at 1/100.
- **A page that is held up again and again** gets a new second each time, as the decision says. A clock that stopped on
  such a page would tick on until the page has run for a second in one go.

**The tests, against the old code and the two breaks**

| Code | The hero, phone and desktop | The balance | A clock that stopped |
|---|---|---|---|
| The old code | red: 54 and 58 ms off the beat | red: 48 ms off | green |
| No second after a hold-up | red | red | green |
| A second that never ends | green | green | red: 6 more ticks in a second |
| The rule | green | green | green |

**Checks**

- Every test of the ticking sound three times in a row, on the phone and the desktop: 11 passed each time, 3 skipped by
  design. "ticks six times a second at 1× ..." and "follows the speed: about 0.6 a second at 1/10" are among them and
  unchanged.
- The whole suite of the site once: 166 passed, 178 skipped because they are for another site or the other device.
- `npm run check:fast`, Prettier, ESLint and `tsc -p e2e` exit 0. The full `npm run check` was left to the check before
  the push.
- **Nobody listened.** The ticks were read from the page by the time each is planned for.

**Owner step:** `node cli.ts tavi deploy` from the vps-deploy checkout. Then press Sound on the watch site and listen for
a few seconds.

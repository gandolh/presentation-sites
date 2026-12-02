# subcort step pictures: the art sources

The four pictures in subcort's home plate 02 ("Cum funcționează"): isometric
cutaways drawn by anidoodle, with a pixel crew drawn by sprite-gen. A proof of
concept for the two tools (brief 24). This folder is out of lint, format and
knip.

## Versions

- anidoodle at commit `4ae27d2` (its engine package is 0.10.1), a clone
  outside the repo with no plugin install and no vendoring. No sound pack, no
  narration, no Figma token, no Remotion backend: the films are silent.
- sprite-gen 4.3.0, from game-engine's virtualenv, `pixel-draw` only, on the
  Claude plan.

## What is here

| Path | What it is |
| --- | --- |
| `write-marquee.mjs`, `marquee.json` | The tent's numbers, written from `DEFAULT_MARQUEE` in `sites/subcort/src/lib/draft.ts`. Every scene reads the tent from the JSON. |
| `scenes/canvas-core/subcortYard.ts` | The shared module: the tokens, the materials (three tokens each, light to dark), the camera, the day and dusk looks, the yard (house corner, fence, grass), the tent's frames and panels from `marquee.json`, and the film's stages. |
| `scenes/canvas-core/step*.ts`, `scenes/hosts/` | The four films and their host pages. |
| `render.sh` | Copies the scenes into the art folder and runs anidoodle's tools there. The only writer in the art folder. |
| `ship/` | `ship.mjs`'s full output for each film, with the art folder's path taken out. |
| `crew/commands.sh` | The three sprite-gen commands that made the crew. |
| `crew/touchup.mjs` | Copies each chosen grid into `sites/subcort/src/art/crew/` and applies the touch-ups below. |
| `pixel-draw/` | sprite-gen's run folders, both candidates of each figure. `report.json`'s `out_dir` is relative. |

## How to redraw everything

1. After a change to `DEFAULT_MARQUEE`: `node design/subcort-art/write-marquee.mjs`.
2. The art folder (once, outside the repo):

   ```bash
   git clone https://github.com/alexgreensh/anidoodle
   git -C anidoodle checkout 4ae27d2
   node anidoodle/skills/anidoodle/engine/tools/scaffold.mjs subcort-art --film stepMeasure --size 896x672 --duration 4
   cd subcort-art && npm install && npx playwright-core install chromium
   ```

3. The stills: `bash design/subcort-art/render.sh <art folder> still [film...]`.
   It renders frame 119 of each film with `still.mjs` (drawn twice, it must
   print `reproducible`) and writes `sites/subcort/public/images/steps/step-0N.webp`,
   lossless, 80 KB or less.
4. The films: `bash design/subcort-art/render.sh <art folder> film [film...]`.
   It renders each film to MP4 at 896 × 672 with `--poster-frame 119`, so
   frame 0 is the finished picture, refuses anything over 400 KB, copies it to
   `step-0N.mp4`, runs `gate.mjs` (it must pass) and `ship.mjs` (a record, not
   the bar), and writes `ship/<film>.txt`.
5. The crew: the owner runs `crew/commands.sh` from the repo root with
   sprite-gen's virtualenv active (about 23 minutes of machine time, below),
   then `node design/subcort-art/crew/touchup.mjs`.

The crew's place in each picture is in `sites/subcort/src/art/steps.ts`, in the
picture's 896 × 672 units, at 7 units a sprite pixel. It is worked out from the
camera in `subcortYard.ts` (`U = 75` units a metre, the tent's corner at
`OX = 580`, `OY = 450`): a ground point (x, y) in metres lands at
(580 + 75(x − y), 450 + 37.5(x + y)), and the sprite cell's top left is that
point minus the figure's foot pixel × 7. Move the camera and these must move.

| Crew | Foot pixel in the grid | Ground point | Cell top left |
| --- | --- | --- | --- |
| measurer (step 01) | its stake, column 12, bottom of row 28 | the corner stake (0, 0) | 496, 251 |
| carriers (step 02) | front figure, column 14, bottom of row 45 | (1.0, 1.2), walking 1.8 m to (1.0, 3.0) | 467, 210.5, then −135, +67.5 |
| folder (step 04) | knees, column 8.5, bottom of row 28 | (1.3, 2.0) | 468, 370.75 |

## The scenes

One family yard in Gorj, the same in all four: a plastered house corner on a
plinth with two windows and a downpipe, a board fence, grass in the `field`
token with a 1 m grid in `grid`. Each picture is a close-up of the tent's back
corner (the footprint's corner at x = −7.5, z = −5 in `draft.ts`), seen from
inside, about 7 m across. A standing figure is 1.75 m (161 units) against the
3 m eave, so the crew's 32 px cell is a third of the picture's height.

- **stepMeasure:** the steel corner stake, a builder's string along the 15 m
  span, the tape along the 10 m long side with pegs at the 2.5 m bays. The tape
  direction is the owner's call (2026-12-02: keep it on the long side).
- **stepBuild:** the gable frame and the second frame up (posts at the 3 m eave,
  rafters running out of the picture toward the ridge), the first bay's rails,
  base plates at every bay, floor panels stacked on the grass.
- **stepEvent:** dusk: the ground stepped down to `edge` with its grid in
  `line-soft`, the house in darker tokens with its windows lit at `paper`. The
  tent is cut at the third frame like a section: the floor, the gable and the
  roof over the first two bays are lit at `paper` and `hair`, the long side is
  rolled up under the eave, its light lies on the grass in `hair`, and a set
  table with six chairs waits inside. No guests, no warm colour.
- **stepStrike:** the first bay stripped to its frame, the second bay still
  covered (same cut), folded membranes and stacked beams on the grass.

The films are 4 s at 30 fps: the poster dissolve (frames 0 to 6), the massing
lines, the walls and ground, the structure, the props, the light (flat shadows
in `grid`, day only), then the details, and a hold from frame 106.

**Colours.** Every fill is one of DESIGN.md's tokens at full opacity, and no
picture holds an orange. On the WebP stills, 96.1 to 97.9 % of the pixels are
exact tokens. The rest are anti-aliased edges between two tokens (the largest
single colour covers 0.125 %). The MP4s are H.264 (yuv420p), so their pixels
are near the tokens, not on them; frame 0 and the last frame of each differ
from its still by 1.3 to 1.6 levels out of 255 on average.

## The films: `ship.mjs`, film by film

`gate.mjs` passes on all four films: determinism, the contract scan, dead air
and the artifact, 14 of 14 checks. `ship.mjs` is a record here, not the bar:
its motion scanners weren't read before the brief was filed.

### stepMeasure (step 01)

Measuring: the corner stake, the tape along the 10 m side with pegs at the bays. Film `step-01.mp4` 140,065 bytes, still `step-01.webp` 17,360 bytes. `gate.mjs`: PASS.

| Check | Result | Reason when not PASS |
| --- | --- | --- |
| input | PASS |  |
| frame | PASS |  |
| verify | PASS |  |
| gate | PASS |  |
| motion:slidecut | FAIL | The poster dissolve the brief asks for (the finished picture clears to the bare grid in frames 1 to 8), then large planes filling in about 6 frames as the walls and the roof are drawn. A construction time-lapse, with no camera move by design. |
| motion:repeat | PASS |  |
| motion:dissolve | FAIL | The same poster dissolve, frames 1 to 8: the brief's opening, so the visitor never sees a cut from the still to a blank sheet. |
| motion:temperament | PASS |  |
| layers:exits | NONE | Nothing to check: the films draw no text. |
| layers:fasttext | PASS |  |
| layers:faces | NONE | Nothing to check: the films use no photos. |
| layers:translucent | PASS |  |
| locks | NONE | No shot is locked: the owner approves the page, not single shots. |
| sound | NONE | Silent by the brief: no audio stream and no score. |
| facts | NONE | Nothing to check: the films make no claims and draw no text. |
| review | FAIL | No critic was run. This proof of concept had the owner's look approval (step 1, 2026-12-02) in place of anidoodle's critic rounds. |
| length | PASS |  |
| sheet | PASS |  |

### stepBuild (step 02)

The first bay going up: two frames, the eave rails and the first rafters. Film `step-02.mp4` 162,895 bytes, still `step-02.webp` 24,076 bytes. `gate.mjs`: PASS.

| Check | Result | Reason when not PASS |
| --- | --- | --- |
| input | PASS |  |
| frame | PASS |  |
| verify | PASS |  |
| gate | PASS |  |
| motion:slidecut | FAIL | The poster dissolve the brief asks for (the finished picture clears to the bare grid in frames 1 to 8), then large planes filling in about 6 frames as the walls and the roof are drawn. A construction time-lapse, with no camera move by design. |
| motion:repeat | PASS |  |
| motion:dissolve | FAIL | The same poster dissolve, frames 1 to 8: the brief's opening, so the visitor never sees a cut from the still to a blank sheet. |
| motion:temperament | PASS |  |
| layers:exits | NONE | Nothing to check: the films draw no text. |
| layers:fasttext | PASS |  |
| layers:faces | NONE | Nothing to check: the films use no photos. |
| layers:translucent | PASS |  |
| locks | NONE | No shot is locked: the owner approves the page, not single shots. |
| sound | NONE | Silent by the brief: no audio stream and no score. |
| facts | NONE | Nothing to check: the films make no claims and draw no text. |
| review | FAIL | No critic was run. This proof of concept had the owner's look approval (step 1, 2026-12-02) in place of anidoodle's critic rounds. |
| length | PASS |  |
| sheet | PASS |  |

### stepEvent (step 03)

The finished corner at dusk, one side rolled up on a set table. Film `step-03.mp4` 222,539 bytes, still `step-03.webp` 26,474 bytes. `gate.mjs`: PASS.

| Check | Result | Reason when not PASS |
| --- | --- | --- |
| input | PASS |  |
| frame | PASS |  |
| verify | PASS |  |
| gate | PASS |  |
| motion:slidecut | FAIL | The poster dissolve the brief asks for (the finished picture clears to the bare grid in frames 1 to 8), then large planes filling in about 6 frames as the walls and the roof are drawn. A construction time-lapse, with no camera move by design. |
| motion:repeat | PASS |  |
| motion:dissolve | FAIL | The same poster dissolve, frames 1 to 8: the brief's opening, so the visitor never sees a cut from the still to a blank sheet. |
| motion:temperament | PASS |  |
| layers:exits | NONE | Nothing to check: the films draw no text. |
| layers:fasttext | PASS |  |
| layers:faces | NONE | Nothing to check: the films use no photos. |
| layers:translucent | PASS |  |
| locks | NONE | No shot is locked: the owner approves the page, not single shots. |
| sound | NONE | Silent by the brief: no audio stream and no score. |
| facts | NONE | Nothing to check: the films make no claims and draw no text. |
| review | FAIL | No critic was run. This proof of concept had the owner's look approval (step 1, 2026-12-02) in place of anidoodle's critic rounds. |
| length | PASS |  |
| sheet | PASS |  |

### stepStrike (step 04)

The strike: bay 1 stripped, folded membranes and stacked beams. Film `step-04.mp4` 201,196 bytes, still `step-04.webp` 28,402 bytes. `gate.mjs`: PASS.

| Check | Result | Reason when not PASS |
| --- | --- | --- |
| input | PASS |  |
| frame | PASS |  |
| verify | PASS |  |
| gate | PASS |  |
| motion:slidecut | FAIL | The poster dissolve the brief asks for (the finished picture clears to the bare grid in frames 1 to 8), then large planes filling in about 6 frames as the walls and the roof are drawn. A construction time-lapse, with no camera move by design. |
| motion:repeat | PASS |  |
| motion:dissolve | FAIL | The same poster dissolve, frames 1 to 8: the brief's opening, so the visitor never sees a cut from the still to a blank sheet. |
| motion:temperament | PASS |  |
| layers:exits | NONE | Nothing to check: the films draw no text. |
| layers:fasttext | PASS |  |
| layers:faces | NONE | Nothing to check: the films use no photos. |
| layers:translucent | PASS |  |
| locks | NONE | No shot is locked: the owner approves the page, not single shots. |
| sound | NONE | Silent by the brief: no audio stream and no score. |
| facts | NONE | Nothing to check: the films make no claims and draw no text. |
| review | FAIL | No critic was run. This proof of concept had the owner's look approval (step 1, 2026-12-02) in place of anidoodle's critic rounds. |
| length | PASS |  |
| sheet | PASS |  |

## The crew

Machine time of each sprite-gen run, from `report.json`'s `seconds` and the
run folder's file times (2026-12-01):

| Figure | Run | Machine time | Chosen |
| --- | --- | --- | --- |
| measurer | 19:25:43 to 19:30:21 | 255 s (4 min 15 s) | c2 (the vision pick) |
| folder | 19:30:22 to 19:42:32 | 676 s (11 min 16 s) | c1 (the vision pick) |
| carriers | 21:26:27 to 21:34:47 | 463 s (7 min 43 s) | c2 (the vision pick) |

### Touch-ups

`crew/touchup.mjs` applies every one of these to the chosen grid. The run
folders keep sprite-gen's originals.

1. **measurer, frames b, c and d (20, 26 and 15 pixels).** sprite-gen drew the
   tape running level across the picture, which on the isometric ground runs
   off the plot. It now leaves the stake on a 2:1 line down the left, over the
   scene's own tape, two pixels across for one down. The case sits at the
   tape's end and the forearm reaches down to it. Frame a is unchanged.
2. **carriers, frame d (100 pixels), sprite-gen's G6 "weak leg
   alternation".** Frame d's legs had merged into one shape. They are now
   frame b's passing pose with the legs' tones swapped, so the far leg stands
   while the near leg passes.
3. **carriers, every frame (40 to 48 pixels each), also G6.** The near leg is
   lit (`line-soft` over `line`) against the far leg (`ink-2` over `ink`), so
   the legs visibly change sides: a, near leg forward; b, near leg standing;
   c, far leg forward; d, far leg standing. G6 counts changed pixels between
   the contact frames a and c. Those already differed by a full tone swap with
   the same silhouette. By my count on the touched-up grid (not sprite-gen's
   gate, which was not re-run), a and c differ by 80 pixels and a and b by
   344, so 23 %, still under G6's 40 %. On sprite-gen's original grid the same
   count gives 80 and 328 (24 %, matching its warning). The alternation now
   reads through value, not silhouette, which a pixel count can't see.
4. **carriers, every frame, sprite-gen's G8 "feet not on the floor row".**
   Every frame moved down 2 rows: by my count the front figure's lowest row
   is now 45, the floor row, in all four frames (it was 43 in all four, so
   nothing bobbed before either). G8's "d 8 px above" doesn't match that
   count, and sprite-gen's gate was not re-run on the touched-up grid, so
   whether G8 now passes is unchecked.
5. **folder: none.** No warnings, and its nine colours are all tokens.

No sprite breaks the colour rules: the palette passed to sprite-gen is nine of
subcort's tokens, and `src/lib/crew.ts` refuses to build a grid with any
colour outside the drawing tokens.

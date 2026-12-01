# Task 24: subcort, the four step pictures by anidoodle and sprite-gen (a proof of concept)

**Depends on:** nothing in the repo. The owner's steps below come first.

**Builder:** Opus ([routing.md](../../routing.md)): the first look of a site's art.

**Before you start:** run `brief-board guide`, then `brief-board show 24`.

## Why

[research-art-tools.md](../../wiki/research-art-tools.md) (2026-12-01) found no slot for either tool on today's sites.
The owner answered the same day: "I think we can use anidoodle + sprite gen for subcort as a proof of concept."
subcort is a demo for a made-up firm, so it is the cheap place to learn what the two tools cost and what they give.
The proof answers four things per tool: the owner's minutes, the builder's touch-ups, the bytes added to the home page,
and whether the owner keeps it.

## Decisions

All settled. None is open.

The owner's, 2026-12-01:

- **On the live home page,** in plate 02 Execuție, "Cum funcționează". Zona's plate 03.1 renders the same `steps` list
  from `src/content/zone.ts`, and it stays text.
- **Four step pictures by anidoodle,** one per step. Each draws itself in once when it scrolls into view and ends on its
  still.
- **Style: anidoodle's isometric cutaway** (`isometric.ts`, recipe `references/styles/isometric.md`): flat planes on a
  true 2:1 grid, three tones per material, no contour line. Its film is the recipe's construction time-lapse: planes
  traced then filled, light last, the camera still. One module is both the still and the film.
- **sprite-gen draws the crew:** pixel figures that loop over three pictures. Step 1 has one figure measuring with a
  tape, step 2 two figures carrying a frame beam, step 4 one figure folding the membrane. Step 3 has no crew.

Settled from the code and the design:

- **The One-Model Rule bends here, on the record.** DESIGN.md keeps the rule's text and gains a dated exception for these
  four pictures. The tent in them still takes its numbers from `DEFAULT_MARQUEE` in `src/lib/draft.ts` (15 m span, 10 m
  long, eave 3 m, ridge 6.9 m, 2.5 m bays), through a JSON file a small script writes from it.
- **Colours are subcort's tokens only** (DESIGN.md's front matter), and no `signal` orange anywhere in a picture or a
  sprite (the Annotation Rule). The step numbers stay the orange. A material takes three tokens, light to dark. Step 3's
  dusk is the ground stepped down toward `ink-2` with the tent lit at `paper`; no warm colour.
- **The scenes hold no people.** The crew comes from sprite-gen. The crew are tonal figures in the drawing's greys, like
  an architect's scale figures, with no skin or clothing colours and no orange vests.
- **The place:** one family yard in Gorj (a house corner, a fence, grass), the same in all four, never a venue. Each
  scene is a close-up of one corner of the tent, about 7 m across, because the crew scale below rules out the whole
  15 × 10 m tent. Step 1: one corner stake and the tape line running off along the long side, the house corner behind.
  Step 2: one gable bay going up, two posts at the 3 m eave and the first rafters running out of the frame, floor panels
  stacked. Step 3: the same corner finished and lit at dusk, one side rolled up on a set table and chairs, no guests.
  Nothing festive and nothing sombre ([PRODUCT.md](../../../sites/subcort/PRODUCT.md)). Step 4: the membrane off one
  bay, folded panels and stacked beams on the grass.
- **Size,** from the built home page on 2026-12-01: the step column is 224 to 248 px wide in four columns (1100 px and
  up), 407 to 469 in two (801 to 1099) and 302 to 742 in one. The 4, 2 and 1 grid stays. Each picture is 4:3 and fills its
  column up to 448 px; past that it stops at 448 and sits at the column's start. Films and stills render at 896 × 672.
- **Crew scale:** a figure stands 1.75 m against the 3 m eave and the 2.5 m bay. A figure is a third of the picture's
  height or more, so a 32 px sprite is never drawn below about 1.75× on the 224 px desktop column. This is why the
  scenes are close-ups.
- **How the crew is drawn:** pixel-draw's `grid.txt` is the source. The site draws it at build time as inline SVG, one
  `<rect>` per run of one colour, with `shape-rendering: crispEdges`. It sits in the picture's 896 × 672 coordinate
  space, so it scales with the picture. Frames swap by CSS with no script. The measurer and the folder work in place; the
  carriers walk a short stretch along the frame and start again.
- **How a picture plays:** the still is an `<img>` (WebP, `width` and `height` set, `loading="lazy"`, Romanian `alt`
  naming the scene). A small module script adds a muted, `playsinline`, `preload="none"` `<video>` only when motion is
  allowed and the picture comes near the viewport. It plays once, never loops, and stays on its last frame, so no swap
  back to the image can flash. An isometric film opens on a bare grid, so each is rendered with `--poster-frame` set
  to its last frame: frame 0 is the finished picture, the same as the still, and it clears to the bare grid within six
  frames before the drawing builds. The visitor sees the still, a fifth of a second of clearing, then the drawing, and
  never a cut from the still to a blank sheet. The crew's loop starts when the film ends. Under reduced motion or without scripts, the
  still and the crew's first frame show and nothing moves. Each picture sits in a well with a 1 px `edge` border, so the
  film's ground never meets the page's ground directly.
- **Where things live:**
  - `design/subcort-art/` is out of lint, format and knip. It holds the scene sources (the anidoodle modules and host
    pages, in `scenes/`), `render.sh`, the tent JSON and its script, the crew commands, sprite-gen's run folders and a
    README. The README gives the versions (anidoodle `4ae27d2`, sprite-gen 4.3.0), how to redraw everything, `ship.mjs`'s
    table for each film, and every touch-up.
  - The scene sources live in the repo, not only in the art folder. `render.sh <art folder>` copies `scenes/` into the
    art folder and runs `still.mjs`, `render.mjs`, `gate.mjs` and `ship.mjs` there. The builder runs it. If auto mode
    refuses the builder a write or a run outside the repo, the owner runs `render.sh` and the builder reads its output.
  - `sites/subcort/src/art/crew/*.grid.txt` holds the grids the site draws.
  - `sites/subcort/public/images/steps/` holds `step-0N.webp` and `step-0N.mp4`.
- **Guards,** from my-personal-skills' anidoodle page:
  - anidoodle is a pinned clone outside the repo, with no plugin install and no vendoring;
  - no sound pack, no narration key, no Figma token, no Remotion backend, and the films are silent;
  - sprite-gen runs `pixel-draw` only, on the Claude plan.
- **Reversible:** nothing else in subcort depends on the pictures, and the Outcome lists the commits that remove them.

## Owner steps first

Note how long each part takes you; the Outcome records it.

1. **anidoodle,** in a folder of your own outside the repo (Node and ffmpeg are already on the machine):

   ```bash
   git clone https://github.com/alexgreensh/anidoodle
   git -C anidoodle checkout 4ae27d2
   node anidoodle/skills/anidoodle/engine/tools/scaffold.mjs subcort-art --film stepMeasure --size 896x672 --duration 4
   cd subcort-art && npm install && npx playwright-core install chromium
   ```

   Give the controller the paths of `anidoodle` and `subcort-art`.

2. **The crew,** with sprite-gen 4.3.0 from game-engine's runs. From the repo root, with its virtualenv active:

   ```bash
   mkdir -p design/subcort-art && cd design/subcort-art
   P='#1d2e37,#516069,#5b6c76,#a7b3ba,#b5bdb5,#dde1dd,#eceff1,#eeeeec,#fafaf8'
   S="isometric 2:1 view, flat planes, three flat tones per garment, lightest on top, no outline; a tonal figure like an architect's scale figure, no skin or clothing colours"
   sprite-gen pixel-draw --out-dir pixel-draw/measurer --size 32 --palette "$P" --style "$S" --candidates 2 \
     --frames a,b,c,d --motion "crouched at a corner stake, pulls a measuring tape out along the ground, then lets it back" \
     --subject "One tent crew member measuring a yard with a tape, isometric view, facing down-left."
   sprite-gen pixel-draw --out-dir pixel-draw/carriers --size 48 --palette "$P" --style "$S" --candidates 2 --frames a,b,c,d --walk-cycle \
     --subject "Two tent crew members walking one behind the other, one long aluminium frame beam on their shoulders, isometric view, walking down-left."
   sprite-gen pixel-draw --out-dir pixel-draw/folder --size 32 --palette "$P" --style "$S" --candidates 2 \
     --frames a,b,c,d --motion "kneeling, folds a white membrane panel over on itself in two moves, then smooths it" \
     --subject "One tent crew member folding a white tent membrane panel on the ground, isometric view, facing down-right."
   ```

   By brief 13's and 33's speeds this is about 15 minutes on the plan. Looking at the drawings is fine.

## Files you OWN

- `design/subcort-art/` (new)
- `sites/subcort/src/art/`, `sites/subcort/src/components/StepPicture.astro` and `sites/subcort/src/lib/crew.ts` (new)
- `sites/subcort/src/pages/index.astro` (plate 02 and its styles only), `sites/subcort/public/images/steps/` (new)
- `sites/subcort/DESIGN.md`, `e2e/subcort.spec.ts`
- corpus: `wiki/status.md`, `wiki/research-art-tools.md`, `log.md`

## Files you must NOT touch

- `src/lib/draft.ts` (read only), `src/content/zone.ts`, `src/pages/zona.astro`, other sites
- the anidoodle clone (read only) and the sprite-gen install. In the art folder, only `render.sh` writes, and the one
  copy allowed by hand is `isometric.ts` and `isometricKit.ts` from the clone's engine into its `src/canvas-core/`, if
  the scaffold left them out.

## Steps

1. **Read** anidoodle's `skills/anidoodle/SKILL.md` and `references/styles/isometric.md` in the clone, the engine's
   `isometric.ts` and `isometricKit.ts`, then subcort's DESIGN.md, PRODUCT.md and `draft.ts`.
2. **The tent's numbers:** a script in `design/subcort-art/` writes `marquee.json` from `DEFAULT_MARQUEE`. Every scene
   reads the tent from it.
3. **Step 1, the look.** Write `stepMeasure` in `design/subcort-art/scenes/`: the yard, the house corner and the tent
   in one shared module that the four scenes import. Render its still through `render.sh`, put it on the home page in
   dev with the measurer's first frame placed, and screenshot plate 02 at 1280 × 800 and 390 × 844. **Stop and
   report.** The owner approves this look before the other three are drawn. Adjust until approved.
4. **Steps 2 to 4:** `stepBuild`, `stepEvent`, `stepStrike`, the same way, from the shared module.
5. **Films:** render each to MP4 at 896 × 672, silent, with `--poster-frame` at its last frame. Run `gate.mjs` on each.
   Run `ship.mjs` on each delivered file and copy its table into the README, with the reason for any row that isn't a
   PASS. It is a record, not the bar, because its motion scanners weren't read before filing. Export each last frame as
   the WebP still. Each film must be 400 KB or less and each still 80 KB or less.
6. **The crew:** pick one candidate per figure, copy its grid to `src/art/crew/`, and touch up where a walk's legs don't
   change sides or a figure breaks the colour rules. Record each touch-up. `src/lib/crew.ts` turns a grid into SVG frames.
   Remove the absolute paths from the copied run folders (sprite-gen's `report.json` writes the checkout path into
   `out_dir`; make it relative, as game-engine did).
7. **The page:** `StepPicture.astro` in each step of plate 02 only, the module script that adds and plays a film, and
   the CSS for the well and the crew's frames.
8. **DESIGN.md:** the dated exception under the One-Model Rule, the step films and crew loops in Motion, and the
   pictures in the imagery section ("No photography" stands).
9. **`subcort.spec.ts`:**
   - under reduced motion: four stills, no `<video>` in the page, every crew on its first frame;
   - with motion: no film is requested before its picture nears the viewport, and none has `loop`;
   - zona has no step pictures.
10. **Record:** the art README, the Outcome below, a status line, a log entry, and the result in
    `wiki/research-art-tools.md`.

## Acceptance

- [ ] Four step pictures on the home page only, each a still that a silent film draws in once. Steps 1, 2 and 4 carry
      their looping crew. Zona's steps stay text.
- [ ] No orange and no colour outside DESIGN.md's tokens in any picture or sprite. No people in the scenes, and step 3 is
      neither festive nor sombre.
- [ ] The tent in the pictures is drawn from `marquee.json`, written from `DEFAULT_MARQUEE`.
- [ ] `gate.mjs` passes on all four films. `ship.mjs`'s table for each film is in the README, with a reason beside every
      row that isn't a PASS. Each film's frame 0 is its finished picture.
- [ ] Each film is 400 KB or less and each still 80 KB or less. No film is fetched before its picture nears the viewport.
- [ ] Under reduced motion and without scripts, only the stills and the crew's first frames show.
- [ ] `npm run check` exits 0. `SITES=subcort npx playwright test -c e2e` passes, the Floor specs and the new tests with
      it. `bash corpus/lint.sh` passes.
- [ ] `design/subcort-art/` holds the scene sources, `render.sh`, the tent JSON, the crew commands and run folders with
      no absolute path, and the README.
- [ ] The Outcome records, for each tool, the owner's minutes, the touch-ups, the bytes added to the home page and the
      owner's keep or remove.

## Owner steps

- The two steps above, before the build.
- Approve step 1's look (step 3 of the build).
- After the deploy, `node cli.ts subcort deploy` from the vps-deploy checkout: look at the home page on an Android
  phone and on a desktop, then say keep or remove. End move: `ready_for_deploy`.

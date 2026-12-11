# Task 30: tavi, a ballpoint sketch of a wristwatch draws itself in the footer, by anidoodle

**Blocked by:** an image model that draws more than pixel art is available (a Codex or Grok login for sprite-gen, or another tool the owner names). The owner, 2026-12-11: "Don't change the assets for Auto-service 28, tavi 30, sports-app 11-14 yet with anidoodle and sprite-gen"; pixel art doesn't fit every site.

**Depends on:** nothing in the repo. The owner's steps below come first.

**Builder:** Opus ([routing.md](../../routing.md)): the first art on the site that isn't drawn from its tables.

**Before you start:** run `brief-board guide`, then `brief-board show 30`.

## Context

The owner, 2026-12-02: "You can try to use anidoodle and sprite-gen on tavi ceasornicaru."

Tavi Ceasornicaru (`sites/tavi`, English) is built and live: briefs 09 to 21, the approved sketch in `design/tavi/`,
the calls in [decisions-tavi.md](../../wiki/decisions-tavi.md). It is "the workshop explained". A wristwatch movement
is drawn as flat technical illustration on warm paper from one tested part table, in SVG and in 3D. The bench in
chapter 6 is drawn from a tool table. Chapter 7, the footer (`src/components/Footer.astro`), holds:

- the wordmark and "In Romanian, the name means Tavi the watchmaker." in the left column (`.foot-name`, columns 1 to
  4);
- "Tavi repairs wristwatches" and the dashed placeholder for Tavi's own line (todo `tavi-own-line.md`) on the right;
- "Every part on this page is drawn, not photographed." across the bottom.

[research-art-tools.md](../../wiki/research-art-tools.md) (2026-12-01) called tavi "the nearest miss" and said no. An
anidoodle piece of the movement would be a third renderer, in pixels, that no test holds to the part table. The owner
overrode the research for subcort (brief 24, Ready for deploy, its keep-or-remove verdict still owed) and now asks to
try both tools here.

anidoodle has a style made for this site's subject: the ballpoint sketch (`pocketWatch`, filmed as `pocketWatchDraw`,
recipe `references/styles/pocketWatchDraw.md`). It is one blue ballpoint on cream cartridge paper, `#23379f` on
`#f6f2e6`, with tone only from hatching. Its demo is a pocket watch with Breguet hands. Tavi's paper is `#f7f3ec`, and
its blued-steel accent is `#234b99`.

## Decisions

All settled. None of them is open.

**What it draws: Tavi's notebook.** A ballpoint sketch of a wristwatch, the one drawing on the site in his hand rather
than the workshop's plates.

- The watch lies dial up on its strap at a slight angle, crown at 3.
- Breguet hour and minute hands read about 10:09. Small seconds sit at about 8 o'clock, where the site's own dial puts
  them (DESIGN.md: "Small seconds sits over the fourth wheel, about 8 o'clock seen from the dial").
- Plain baton markers and a minute track. No name, logo or text on the dial.

**What it never draws.** No movement part: the part table stays the only source of the movement, so this is not a
third renderer. No tools: the bench's tool table owns the loupe, the screwdrivers and the tweezers. No hands of a
person.

**The style.** The recipe as written:

- order of marks: construction, contours, detail, three hatch layers, the solid hands last;
- a near-constant line, beads where a firm stroke stops;
- the `paper` tile multiplied at 0.07.

Two colours, from the site's tokens:

- ink is `--color-accent`, `#234b99`, blued steel and a ballpoint blue at once;
- the page is `--color-paper`, `#f7f3ec`.

`pocketWatch.ts` keeps its ink and paper as private constants and draws a pocket watch at a fixed 1080 × 1080, so the
builder writes a new scene, `notebookWatch`. It imports what the engine exports. Any helper copied from
`pocketWatch.ts` keeps its Apache-2.0 notice and is named in the art README.

**Where it sits.** In the footer's left column, under the name line. On phones the footer is one column, so it comes
after the name and before "Tavi repairs wristwatches".

- It is a notebook page: a `--color-paper` card with a 1 px `--color-rule` edge and `--radius-inner` (8 px), on the
  footer's `--color-paper-2` ground. The sketch's paper never meets the footer ground directly.
- 4:3. It fills the column, about 370 px at 1280 and full width on phones. The art renders at 960 × 720.
- The `alt` text: "A ballpoint sketch of a wristwatch with Breguet hands and small seconds".
- No caption. The footer's "drawn, not photographed" line stays true.

**How it plays.** It follows the page's play contract (`src/lib/playback.ts`):

- The still, the finished sketch, is an `<img>`: WebP, `width` and `height` set, `loading="lazy"`.
- A small module script prepares a muted, `playsinline`, `preload="none"` film when the footer comes within 400 px
  of the viewport, and only while `isPlaying()` is true. The film starts on a bare page and ends on the finished sketch.
- The script swaps the film in only while the picture is still out of view. If the visitor lands on it already in view
  (the chapter 7 link), the still stays and no film plays, so nobody sees a finished sketch cut to a bare page.
- The film plays when the picture is half in view. It plays once, never loops, and stays on its last frame.
- The header's Pause pauses it, through `subscribe`, and releasing Pause resumes it.
- Under reduced motion (`data-playing="false"` from the first paint) or without scripts: the still, and no film is
  fetched.
- The film runs 5 s or less, so WCAG 2.2.2 needs no Pause of its own. The header's Pause covers it anyway. It is
  silent and never touches the ticking sound.

**Bytes.** Brief 24's flat stills were 17 to 28 KB and its films 140 to 223 KB. Hatching is busier, so:

- the still is 100 KB or less (lossless WebP if it fits, else quality 90 or more);
- the film is 500 KB or less;
- both are below the fold and lazy, so the first screen is unchanged.

**sprite-gen draws nothing on this site.** Controller's call (owner may overrule):

- pixel art breaks the flat technical look DESIGN.md locks;
- the favicon, the one place pixels are native, is already a crisp SVG gilt wheel;
- the alternatives the owner may prefer: a pixel-art favicon at 16 and 32 px, or a small pixel figure of Tavi at his
  bench in the footer. Both would be static.

**The line this bends, with a dated exception (2026-12-02, the owner's ask).** decisions-tavi.md's "the movement, the
bench and the tools are drawn or modelled in the site's style", and DESIGN.md's "Drawn, never photographed":

- the notebook sketch is drawn in a second style on purpose, Tavi's hand beside the workshop's plates;
- it shows no part from the part or tool tables;
- "Drawn, never photographed" holds.

`research-art-tools.md`'s tavi row gets the owner's override and the result.

**Where things live.** As brief 24:

- `design/tavi-art/` (out of lint, format and knip) holds `scenes/`, `render.sh` and a README with the versions, how
  to redraw, `ship.mjs`'s table and any touch-up;
- `sites/tavi/public/images/notebook/` holds `watch.webp` and `watch.mp4`.

The guards hold:

- anidoodle stays a pinned clone outside the repo, with no vendoring beyond a credited helper;
- no sound pack, no narration key, no Figma token, no Remotion backend;
- if auto mode refuses the builder a run outside the repo, the owner runs `render.sh`.

## Owner steps first

anidoodle is already cloned at `4ae27d2` in the tools folder, beside `subcort-art`. From that folder:

```bash
node anidoodle/skills/anidoodle/engine/tools/scaffold.mjs tavi-art --film notebookWatch --size 960x720 --duration 5
cd tavi-art && npm install
```

Give the controller the path of `tavi-art`. Note how long it takes.

## Files you OWN

- `design/tavi-art/` (new), `sites/tavi/public/images/notebook/` (new)
- `sites/tavi/src/components/Footer.astro`, a new `sites/tavi/src/components/NotebookSketch.astro` and its module
  script under `src/lib/`
- `sites/tavi/src/styles/global.css` (the footer's notebook page only)
- `sites/tavi/DESIGN.md`, `e2e/tavi.spec.ts` (new tests only)
- corpus: `wiki/decisions-tavi.md`, `wiki/research-art-tools.md`, `wiki/status.md`, `log.md`

## Files you must NOT touch

- `src/movement/`, `src/bench/`, `src/three/`, `src/lib/playback.ts` (read and use only), the footer's copy and
  Tavi's line placeholder
- the anidoodle clone (read only), other sites

## Steps

1. **Read** anidoodle's `skills/anidoodle/SKILL.md`, `references/styles/pocketWatchDraw.md`, and the engine's
   `pocketWatch.ts` and `pocketWatchDraw.ts`. Then tavi's DESIGN.md, `decisions-tavi.md` and `src/lib/playback.ts`.
2. **The look.** Write `notebookWatch` in `design/tavi-art/scenes/` and render its last frame through `render.sh`.
   Put the still in the footer in dev and take shots at 1280 × 800 and 390 × 844 (light, the site's only look).
   **Stop and report.** The owner approves this still before the film is rendered. Adjust until approved.
3. **The film.** Render the MP4 at 960 × 720, 5 s or less, silent. Run `gate.mjs` (it must pass) and `ship.mjs` (a
   record), and put the table in the README with a reason beside any row that isn't a PASS. Check the byte budgets.
4. **The page.** `NotebookSketch.astro` in the footer, the module script, the CSS for the notebook page.
5. **DESIGN.md:** the dated exception, the sketch under imagery and in Motion. **decisions-tavi.md:** a dated line under
   "Light only, drawn only, no contact yet".
6. **`e2e/tavi.spec.ts`:**
   - under reduced motion, the still and no `<video>`;
   - with scripts off, the still;
   - with motion, no film is requested before the footer nears the viewport;
   - the film has no `loop`;
   - after the chapter 7 link the still stays and no film plays;
   - the header's Pause pauses a playing film.
7. **Record.** The art README, the Outcome (the owner's minutes, bytes, gate result, the commits that remove it), a
   status line, a log entry, and the result in `research-art-tools.md`.

## Acceptance

- [ ] A ballpoint sketch of a wristwatch in the footer's left column, on a notebook page. No movement part, no tool,
      no text on the dial.
- [ ] Two colours in the picture, `#234b99` and `#f7f3ec`, with anti-aliased edges between them: the Outcome gives the
      share of exact-token pixels.
- [ ] The film draws in once, 5 s or less. It follows the header's Pause. Reduced motion, no scripts and an
      in-view landing show the still only.
- [ ] The still is 100 KB or less and the film 500 KB or less. `gate.mjs` passes. `ship.mjs`'s table is in the README.
- [ ] `SITES=tavi npx playwright test -c e2e` passes after `npm run tavi:build` (the contrast spec reads `dist`), the
      existing footer tests with it. `npm run check` exits 0.
- [ ] DESIGN.md and decisions-tavi.md carry the dated exception. `bash corpus/lint.sh` passes.

## Owner steps

- The scaffold above, before the build.
- Approve the still (step 2).
- After the build: `node cli.ts tavi deploy` from the vps-deploy checkout. Look at the footer on an Android phone and a
  desktop, then say keep or remove. End move: `ready_for_deploy`.

## Owner decisions

- Asked 2026-12-02 (owner): "You can try to use anidoodle and sprite-gen on tavi ceasornicaru."
- Controller's calls (owner may overrule):
  - **The footer and its subject.** A notebook sketch of a wristwatch. The alternative is a loupe moment in chapter 6,
    which would draw a tool outside the tool table.
  - **The ink is the site's blued-steel accent.** The alternative is the near-black `--color-ink`.
  - **sprite-gen draws nothing here.** The alternatives are a pixel favicon, or a small pixel Tavi at the bench.
- Asked back by the controller 2026-12-02 (owner): should sprite-gen still draw a small pixel accent? Answer:
  "anidoodle only (as filed)".

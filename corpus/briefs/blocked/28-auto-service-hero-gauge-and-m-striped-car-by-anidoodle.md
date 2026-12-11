# Task 28: auto-service, a drawn speedometer and an M-striped saloon by anidoodle under the hero

**Blocked by:** an image model that draws more than pixel art is available (a Codex or Grok login for sprite-gen, or another tool the owner names). The owner, 2026-12-11: "Don't change the assets for Auto-service 28, tavi 30, sports-app 11-14 yet with anidoodle and sprite-gen"; pixel art doesn't fit every site.

**Depends on:** brief 27 (it edits the same site's copy and `global.css`). The owner's steps below come first.

**Builder:** Opus ([routing.md](../../routing.md)): the first look of a site's art.

**Before you start:** run `brief-board guide`, then `brief-board show 28`.

## Context

The owner, 2026-12-02: "I think we can use anidoodle and sprite-gen for some cool interactions in the bavauto
presentation site too. Something like speeding speedometer on the hero section and/or a BMW car with M power."

[research-art-tools.md](../../wiki/research-art-tools.md) (2026-12-01) said no for auto-service. The rules it cited
were "No photography by decision", the One-Set Rule, and "Nothing loops and nothing large moves". The owner overrode
it for subcort the same day, and brief 24 built that proof of concept: four anidoodle stills with films, and a
sprite-gen crew. It is Ready for deploy, and the owner's keep-or-remove verdict is still owed. Read brief 24 and its
Outcome first: this brief copies its pipeline.

**Today's hero.** `src/pages/index.astro` lays out a two-column grid (`.wrap`):

- the head (`Hero.astro`: the h1 "BMW-ul tău, pe mâini care îl citesc." and the lede) over `.rest` (`TrustBand`, then
  `Services`), all in the left column, about 720 px wide at 1280;
- the job card (`JobCard.astro`) pinned on the right.

Under 960 px the grid becomes one column: the head, then the card, then `.rest`. The job card spec
(`e2e/auto-service-job-card.spec.ts`) checks that at 390 × 844 and 360 × 800 the first screen holds the card's window,
call, WhatsApp button and three symptom rows.

**What the site had before.** Until 2026-11-13 the site was "The Bordcomputer": an instrument binnacle with a gauge
whose ignition sweep ran on animejs. The board replaced it with "The job card" and recorded "the gauge and the LED band
are gone" ([decisions-ui.md](../../wiki/decisions-ui.md)). The only cue it kept is the readout window in the card.

## Decisions

All settled. None of them is open.

**What it draws.** One picture: a speedometer and a car, as one instrument-and-car drawing. The owner's "and/or" is
answered "and", in one tool run.

- **Left, the speedometer.** A 250° dial from 0 to 260 km/h:
  - compass-true rings and a centre boss;
  - a major tick every 20 and a minor every 10;
  - numerals every 40, single-stroke drafting figures.
- **Right, the car.** A generic modern four-door saloon with BMW-like proportions, in side elevation like
  `BayScene.astro`'s workshop drawing:
  - a long bonnet, a short front overhang, the cabin set back, a kink in the rear side window's trailing edge;
  - generic five-twin-spoke wheels.
- **What it never draws:** the roundel, the kidney grille (a side elevation hides it), an "M" letter badge, model
  badges or lettering, number plate text, speed lines, flames or motion blur. The last three are PRODUCT.md's
  anti-references, "Need-for-Speed" and tuner cliché.
- **The M tri-colour, nominative.** One thin stripe in three bands along the sill between the wheels: `m-blue`
  `#2fa7f3`, `m-indigo` `#7e74e1`, `m-red` `#ed413b`, in that order from the front. It is the only colour in the
  picture, used under the footer's trademark disclaimer, as PRODUCT.md settles.

**The style.** anidoodle's cyanotype blueprint recipe (`references/styles/blueprint.md`, kit `blueprintKit.ts`):
ruled lines with a slight bow, compass-true circles, a thin nib that tapers where it lifts, no light and no shadow.
It matches the site's line elevation. The Prussian blue is replaced by the site's tokens:

- `blueprintKit.ts` exports its colours as constants, and every pen call takes `color`;
- so the scene draws its own ground and does not call `sheet`, `dust`, `border` or the title block;
- no fold lines, no mottle, no lettering except the dial's numerals (DESIGN.md: no tracked capitals).

| Recipe role | Token | Value |
|---|---|---|
| ground | `surface-container-lowest`, the panel | `#24211e` |
| heavy outlines, the needle | `on-surface` | `#f2f0ec` |
| details, ticks, numerals | `on-surface-variant` | `#bbb7b0` |
| construction lines | `outline` | `#736e67` |

**The needle.** `on-surface`, with a short counterweight tail. Not red, because of the One-Red Rule (M red fills the
call only). Not amber, because of the One-Amber Rule (amber is for the window's hours).

**What moves.** Only the needle. The drawing doesn't draw itself in: in the first screen that would read as a loading
animation, and the needle is the moment the owner asked for.

- The still shows the needle at rest on 0.
- The film, 3 s, silent: a 0.3 s hold, then a sweep to 250 over 1.1 s that eases out, overshoots by about 6 km/h and
  settles within 0.3 s. Then it holds.
- Frame 0 of the film is the still, so the swap from the image to the film shows no change.
- It plays once, never loops, and stays on its last frame.

**How it plays.**

- The still is an `<img>` in the HTML: WebP, `width` and `height` set, `loading="eager"`, `decoding="async"`, and a
  Romanian `alt`, „Desen tehnic: un vitezometru și o berlină BMW din profil, cu dunga M pe prag”. On a wide screen it
  sits in the first screen, so it must not be lazy.
- A small module script adds a muted, `playsinline`, `preload="none"`, `disablepictureinpicture` `<video>` over the
  image, `aria-hidden`. It does so only after the page's `load` event, only when motion is allowed and `saveData` is
  off, and only once the picture is half in view. It shows the video only when it can play through.
- Under reduced motion, with Save-Data on, or without scripts: the still, needle at rest, and nothing moves.

**Where it sits.** At the top of `.rest`, before `TrustBand`, in a new `HeroArt.astro`:

- on a wide screen that is right under the lede, in the left column;
- on a phone it falls after the job card, so the card's first screen doesn't move.

The picture lives in a `.panel` (1 px `outline-variant`, 8 px radius), as `BayScene` does, so the drawing's ground is
the panel's colour and never meets the page ground. It is 12:5. It fills the column up to 720 px and is full width on a
phone. The art renders at 1440 × 600. It has no caption.

**Bytes and paint.** These come from brief 24's measures: its flat stills were 17 to 28 KB at 896 × 672, its 4 s
films 140 to 223 KB.

- The still is 50 KB or less, lossless WebP if it fits, else quality 90 or more.
- The film is 250 KB or less; only the needle moves, so most of each frame repeats.
- At 390 × 844 the Largest Contentful Paint element is the same as today's.
- At 1280 × 800 it is today's element or the hero still. The still is in the server HTML, so its request starts with
  the page.
- The LCP time before and after is recorded, not gated.

**sprite-gen draws nothing on this site.** Controller's call (owner may overrule):

- pixel art breaks the One-Set Rule's closed line pictograms and the "engineering precision" principle;
- the subcort crew needed 1.75× scale or more and was that page's heaviest part (63 KB raw inline);
- the alternative the owner may prefer is a 32 px pixel car in the job card's readout window, after the pixel check
  displays of the E39 and E46 clusters. It would be static and in the window's greys, not amber.

**The rulings this reopens, each with a dated exception (2026-12-02, the owner's ask):**

- `decisions-ui.md`, "the gauge and the LED band are gone": a drawn gauge returns as a picture, not as UI. It shows no
  live data, and the LED band stays gone.
- DESIGN.md, Motion, "Nothing loops and nothing large moves": the hero needle sweeps once. Nothing loops still holds.
- DESIGN.md, "the M tri-colour used only as a 4px stripe above the banner and the footer", and its "Do: keep the M
  stripe in its blue, indigo, red order": the stripe also runs along the drawn car's sill, in the same order.
- `research-art-tools.md`, the auto-service row: the owner's override is added beside it.

"No photography" stands. The picture is a drawing, like `BayScene`.

**Where things live.** As brief 24:

- `design/auto-service-art/` (out of lint, format and knip) holds the scene source in `scenes/`, `render.sh` and a
  README with the versions, how to redraw, `ship.mjs`'s table and any touch-up;
- `sites/auto-service/public/images/hero/` holds `gauge.webp` and `gauge.mp4`.

The guards from brief 24 hold:

- anidoodle stays a pinned clone outside the repo, with no plugin install and no vendoring;
- no sound pack, no narration key, no Figma token, no Remotion backend;
- if auto mode refuses the builder a run outside the repo, the owner runs `render.sh` and the builder reads its output.

## Owner steps first

anidoodle is already cloned at `4ae27d2` in the tools folder, beside `subcort-art`. From that folder (Node, ffmpeg and
Playwright's Chromium are on the machine since brief 24):

```bash
node anidoodle/skills/anidoodle/engine/tools/scaffold.mjs auto-service-art --film heroGauge --size 1440x600 --duration 3
cd auto-service-art && npm install
```

Give the controller the path of `auto-service-art`. Note how long it takes; the Outcome records it.

## Files you OWN

- `design/auto-service-art/` (new)
- `sites/auto-service/src/components/HeroArt.astro` (new), `sites/auto-service/public/images/hero/` (new)
- `sites/auto-service/src/pages/index.astro` (one line at the top of `.rest`)
- `sites/auto-service/src/styles/global.css` (the picture's panel and the film's placement only)
- `sites/auto-service/DESIGN.md`, `e2e/auto-service-hero-art.spec.ts` (new)
- corpus: `wiki/decisions-ui.md`, `wiki/research-art-tools.md`, `wiki/status.md`, `log.md`

## Files you must NOT touch

- `JobCard.astro`, `Hero.astro`, `BayScene.astro`, the copy (brief 27), `src/content/site.local.ts`
- `e2e/auto-service-job-card.spec.ts`: it must pass unchanged
- the anidoodle clone (read only), other sites

## Steps

1. **Read** anidoodle's `skills/anidoodle/SKILL.md`, `references/styles/blueprint.md`, the engine's `blueprint.ts`
   and `blueprintKit.ts` in the clone. Then this site's DESIGN.md, PRODUCT.md and `BayScene.astro`.
2. **The look.** Write `heroGauge` in `design/auto-service-art/scenes/`: the dial, the car, the stripe and the needle,
   its angle a function of the frame. Render the still (needle at 0) through `render.sh`. Put it on the home page in
   dev and take shots at 1280 × 800 and 390 × 844. **Stop and report.** The owner approves this still before the film
   is rendered. Adjust until approved.
3. **The film.** Render the 3 s MP4 at 1440 × 600, silent. Run `gate.mjs` (it must pass) and `ship.mjs` (a record),
   and put the table in the art README with a reason beside any row that isn't a PASS. Check the byte budgets. The swap
   happens in the first screen on a wide screen, so compare the film's decoded frame 0 with the still, pixel by
   pixel: the panel ground must stay `#24211e` and no part may shift. If the encoder moves the ground, fix it in the
   encode (pixel format, colour range) before going on, and record the difference in the README.
4. **The page.** `HeroArt.astro`, the module script, the CSS. Then measure the LCP element and time before and after
   at both sizes, on the built site (`npm run auto-service:build:mock`), median of 3 runs.
5. **DESIGN.md.** The four exceptions above, dated. The picture in Overview and in Motion. The stripe's second place
   under Colors.
6. **`decisions-ui.md`:** a dated section, "auto-service: the gauge comes back as a drawing (2026-12-02)", with the
   lines it changes. **`research-art-tools.md`:** the override in the auto-service row and a short result paragraph.
7. **`e2e/auto-service-hero-art.spec.ts`:**
   - under reduced motion, the still and no `<video>`;
   - with scripts off, the still;
   - with motion on a phone, no film is requested before the picture is half in view;
   - the film has no `loop`;
   - at 390 × 844 the picture's top is below the card's last symptom row.
8. **Record.** The art README, the Outcome (the owner's minutes, bytes, LCP before and after, gate result, the commits
   that remove it), a status line, a log entry.

## Acceptance

- [ ] One drawn picture under the hero lede (after the card on phones): the speedometer, the saloon in side elevation,
      the M stripe on the sill. No roundel, grille, badge, lettering on the car, plate text, speed lines or blur.
- [ ] Only tokens from the table and the three M colours in the picture: the Outcome gives the share of exact-token
      pixels, as brief 24 did. The needle is `on-surface`.
- [ ] Only the needle moves, once, with the motion rules above. Reduced motion, Save-Data and no scripts show the
      still.
- [ ] The still is 50 KB or less and the film 250 KB or less. `gate.mjs` passes. `ship.mjs`'s table is in the README.
- [ ] The LCP element is today's at 390 × 844, and today's or the hero still at 1280 × 800. Both times are in the
      Outcome.
- [ ] `SITES=auto-service npx playwright test -c e2e` passes after `npm run auto-service:build:mock`, the job card
      spec unchanged and the new spec with it.
- [ ] The film's frame 0 matches the still: the README gives the share of identical pixels.
- [ ] DESIGN.md and `decisions-ui.md` carry the dated exceptions. `npm run check` exits 0. `bash corpus/lint.sh` passes.

## Owner steps

- The scaffold above, before the build.
- Approve the still (step 2).
- After the build: `node cli.ts auto-service deploy` from the vps-deploy checkout. Look at the home page on an Android
  phone and a desktop, then say keep or remove. End move: `ready_for_deploy`.

## Owner decisions

- Asked 2026-12-02 (owner): "anidoodle and sprite-gen ... speeding speedometer on the hero section and/or a BMW car with
  M power." Answered "and", in one anidoodle picture.
- Controller's calls (owner may overrule):
  - **sprite-gen draws nothing here.** The alternative is a static 32 px pixel car in the readout window.
  - **The needle sweeps up and settles near 250.** The alternative is BMW's ignition sweep: to the end of the scale
    and back to rest.
  - **The drawing doesn't draw itself in.** Only the needle moves.
- Asked back by the controller 2026-12-02 (owner): should sprite-gen still draw a small pixel accent? Answer:
  "anidoodle only (as filed)".

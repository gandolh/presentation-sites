# Task 38: design-study, two new styles: Y2K Chrome and Pixel Art

**Depends on:** brief 37.

**Builder:** Opus ([routing.md](../../routing.md)): the first look of two new themes.

**Before you start:** run `brief-board guide`, then `brief-board show 38`.

## Context

[Brief 29](../done/29-design-study-mockup-library-and-new-styles-research.md) picked these two by their popularity in
2025 and 2026. The sources and the nearest-neighbour test are on
[research-design-study-library.md](../../wiki/research-design-study-library.md):

- **Y2K Chrome**: Adobe's 2026 "Digital Real" trend and Setproduct's 2026 Y2K guide.
- **Pixel Art**: GoDaddy's 2026 "The Pixel Effect" and the pixel fonts on 2026 SaaS pages.

Briefs 36 and 37's outcomes list the wiring a new theme needs. Read them, then `DESIGN.md` and the neighbours'
dossiers: `ethereal.md` and `skeuomorphism.md` around Y2K Chrome, `neo-brutalism.md` and `maximalism.md` around Pixel
Art.

## Decisions

All settled. Controller's calls (owner may overrule) on each style's palette, face and structure.

**Y2K Chrome.**

- **Name and place.** Slug `y2k`, name "Y2K Chrome", era "c. 1998 — 2004, revived 2026", blurb "Millennium optimism in
  silver. Chrome type, holographic foil, bubbly bevels and sparkles." In `styles.ts` after Ethereal and before
  Skeuomorphism.
- **Type.** Unbounded for display (wordmark, titles, buttons), `@fontsource-variable/unbounded` pinned at `5.3.0`
  (OFL-1.1, carries ș). Body in the era's screen faces, with no webfont: `Verdana, Tahoma, "DejaVu Sans", sans-serif`
  at 16px/1.6.
- **Palette** (measured 2026-12-04):
  - ground: a silver gradient from `#e9ecf2` to `#c9cfdb`;
  - ink `#14161c` (15.28:1 on the light end, 11.57:1 on the dark end);
  - quiet `#4a5160` (6.73:1 on the light end);
  - link blue `#1d4ed8` (5.66:1 on the light end, but 4.29:1 on the dark end: links sit only on the light end or on
    panels);
  - decoration: lilac `#b18cff` and the foil stops `#b8f3ff`, `#e2c7ff`, `#fff3b0`.
- **Surface.**
  - **Chrome**: multi-stop silver `linear-gradient`s with two hard highlights, on buttons, frames and the wordmark (the
    wordmark through `background-clip: text`, with an ink fallback that meets 4.5:1).
  - **Foil**: a holographic `conic-gradient` sheen on panels at low opacity.
  - **Bubbly bevels**: pill buttons with a top gloss.
  - **Sparkles**: 4-point SVG stars, `aria-hidden`.
- **Image treatment.** Photos in a chrome bezel frame, with `contrast(1.08) saturate(1.25)` and a foil overlay
  (`mix-blend-mode: color-dodge`, opacity 0.18) on the frame's `::after`. The dossier gives the recipe.
- **Layout.** A "portal" page: a centred 60rem column with a chrome header bar, a left rail of chrome buttons (Feed,
  Library, All N styles) from 64rem that becomes a row under the header below, and posts as panels with bevelled
  edges.
- **Nearest.** Liquid Glass (clear lensing glass on light, after brief 35) and Skeuomorphism (leather and paper with
  the 50% gloss). Y2K Chrome is opaque metal and foil with a wide techno face.

**Pixel Art.**

- **Name and place.** Slug `pixel`, name "Pixel Art", era "1980s consoles, revived 2026", blurb "Everything on a grid of
  square pixels. Bitmap type, stepped corners, a sixteen-colour palette." In `styles.ts` after NeoBrutalism and before
  Maximalism.
- **Type.** Pixelify Sans for all text, `@fontsource-variable/pixelify-sans` pinned at `5.3.0` (OFL-1.1, carries ș).
  Body 18px/1.6, headings 700. Nothing smaller than 14px.
- **Palette.** GrafxKid's Sweetie 16 (Lospec), credited in the dossier:

  `#1a1c2c #5d275d #b13e53 #ef7d57 #ffcd75 #a7f070 #38b764 #257179 #29366f #3b5dc9 #41a6f6 #73eff7 #f4f4f4 #94b0c2
  #566c86 #333c57`

  - Ground `#1a1c2c`; body `#f4f4f4` (15.32:1); quiet `#94b0c2` (7.42:1).
  - Accents yellow `#ffcd75` (11.43:1) and cyan `#73eff7`; ink on yellow `#1a1c2c` (11.43:1).
  - `#566c86` is 3.12:1 on the ground: borders and decoration only, never text.
  - The theme's own colours (CSS colours, SVG fills, the icons) come only from the sixteen. The photographs under the
    filter aren't held to it.
- **Surface.**
  - Stepped corners: `clip-path` polygons with 4px steps, and 4px solid borders drawn as `box-shadow` steps.
  - No radius, blur, gradient or anti-aliased shadow. A 2 × 2 checker dither is allowed as a fill.
  - Focus is a 4px yellow stepped outline.
- **Image treatment.** A pixelate filter on the `<img>`: an `feFlood` sample, `feComposite` and `feTile` into
  `feComposite in="SourceGraphic"` and `feMorphology dilate`, at 6px cells. Then the result is posterised to few steps
  per channel, so it reads as the palette. Check it on all eighteen placeholders in one contact sheet, and write the
  recipe in the dossier. The photos are never replaced.
- **Icons.** The few the theme needs (bookmark, arrow, check, star) are hand-written SVG `<rect>` grids, 12 × 12, in the
  theme's code. Controller's call (owner may overrule): sprite-gen draws nothing here. The alternative is a pixel
  mascot from sprite-gen's `pixel-draw` as an owner run. That would stop this brief at an owner step, so it isn't part
  of it.
- **Layout.** A single column 40rem wide, like a game's dialogue box: the feed as boxes with a stepped border, a
  "PRESS START"-free plain wordmark, and the pager as two boxed buttons. The post's carousel sits inside a boxed frame.
- **Nearest.** Brutalism, which has browser Times, blue links and a dot screen. Pixel Art has a bitmap face, sixteen
  colours, stepped corners and pixelated photos. NeoBrutalism has outlines and offset shadows on flat colour, but no
  bitmap face and no pixel grid.

**Both.**

- **Wiring.** Each theme gets the wiring list of brief 36 in full:
  - `meta.ts`: Y2K swatch `#e9ecf2` / `#14161c` / `#b18cff`, light; Pixel `#1a1c2c` / `#f4f4f4` / `#ffcd75`, dark;
  - the fonts with `--save-exact -w design-study`;
  - the dossiers with their two sources, README rows, `sync-corpus.mjs` `PAGES`, `sidebars.ts`, DESIGN.md's type rows,
    and `site.ts` and README's lists of names.
- **DESIGN.md's typography sentence** drops the NeoBrutalism and Maximalism pair (Archivo), which Pixel Art now
  separates.
- **States** use `data-demo-state`; **photos** use `ds-lib__photo`; one `<h1>` per page.

## Files you OWN

The wiring for `y2k` and `pixel`, plus `corpus/briefs/`, `corpus/log.md` and `corpus/wiki/status.md`.

## Files you must NOT touch

- `src/content/library.ts`, `posts.ts`, `images.ts`, `public/images/`, other themes, the seam, other sites, other repos.
- Never run sprite-gen.

## Steps

1. Wire both themes and build both feeds. Make the pixelate contact sheet of all eighteen placeholders.
2. Take shots of `/y2k/` and `/pixel/` at 1280 × 800 and 390 × 844 (one browser, closed after).
3. **Owner look stop** on both feeds at once. Commit, leave the ticket In Progress with a comment naming the shots'
   folder and the command (`npm run design-study:dev`, then the two feeds), and report BLOCKED until the owner answers.
   A change the owner asks for is made before step 4.
4. The posts and the library pages, with shots.
5. The dossiers and the docs wiring. `npm run design-study:docs` must build.
6. Checks, the end move, the closeout.

## Acceptance

- [ ] Both styles have a feed, twelve posts and a library page. On a 390 px phone, each differs from its nearest
      neighbour by more than colour.
- [ ] Pixel Art's own colours (CSS, SVG, icons) are only the sixteen. Y2K's link blue sits only where it measures 4.5:1 or more.
- [ ] Each face loads only on its own theme's pages.
- [ ] Both dossiers exist with every section and two dated sources.
- [ ] `npm run check` exits 0; `npm run design-study:build` exits 0 with 267 pages; `npm run design-study:docs` exits 0;
      one `<h1>` per page; no horizontal overflow at 390 and 1440 px.
- [ ] The owner's look at step 3 is recorded in the outcome.

## Owner steps

- Step 3's look.
- After the brief: `node cli.ts design-study deploy` from the vps-deploy checkout.

## Owner decisions

- Asked 2026-12-02 (owner): "You can add some more popular style if you want."
- Controller's calls (owner may overrule):
  - the two styles;
  - their faces, palettes and structures;
  - hand-written pixel icons instead of a sprite-gen run.

## Outcome (2026-12-05)

Done, Ready for deploy (`node cli.ts design-study deploy`). The owner's look at step 3 was not taken. The owner told the
session to go full auto, so the shots were sent in the session and the look moved to the pull request's review.

- **Commits.** `ef7e920` both themes (feeds, posts, libraries); `2a41242` both dossiers and the docs wiring; plus the
  close.
- **Y2K Chrome.** As decided: the silver ground with a lilac and a cyan haze, Unbounded for display over a Verdana body,
  a chrome header bar with two sparkles, the rail of pills sticky on foil from 64rem and a row below, posts as foil
  panels with a bevel, every other one with a sparkle. The chrome is a nine-stop gradient with hard highlights at 48%
  and 86%; the wordmark's metal sits in `@supports (background-clip: text)` over an ink fill. The pager is two chrome
  pills around round chrome beads. The library draws a lilac-bubble primary, chrome secondary and underlined quiet
  button, white wells, chrome beads for checkboxes and radios, grooves with a chrome ball for the switch and slider, a
  chrome tab strip, and the dialog as a window with a chrome title bar. One deviation: the foil overlay sits on each
  carousel slide's `::after`, not the frame's, so it covers the photo and not the controls. The viewport is opaque
  (`#eef0f4`) and the slide isolated, because the placeholders are partly transparent and the bezel's chrome showed
  through as a band.
- **Pixel Art.** As decided: Pixelify Sans everywhere with smoothing and ligatures off (its "fi" ligature read as "A"),
  Sweetie 16 only, boxes edged by four hard 4px box-shadows, photo viewports cut by a stepped `clip-path`, a 2 × 2
  dither along the header's foot, a menu with an arrow cursor, the feed as dialogue boxes with the photo left from
  40rem. The four icons are 12 × 12 string grids in `icons.ts`, drawn as `<rect>` runs by `Icon.astro` and as CSS masks
  through `iconMask()`. Deviations:
  - the library page is 60rem wide, not 40rem: at 40rem its state columns and tabs spilled;
  - the pager keeps the shared page numbers, plain, between the two boxed buttons;
  - the pixelate filter flattens the photo onto `#f4f4f4` first and lifts saturation 1.25 before posterising, with the
    same four levels (`0.10 0.36 0.69 0.94`, from the palette's own channel values) on every channel. Unequal tables
    and the placeholders' transparency shifted hues (a green sphere, pink skies) on the contact sheet;
  - focus is the stepped yellow ring on boxes and buttons, a yellow block on links, and a 4px yellow outline offset by
    4px on the switch, slider and tabs, whose shapes the ring would hide;
  - the phone frame draws its edge with an inset outline, not the box margin, which broke the shared frame's centring
    at 390. Both themes pad the phone's app bar, list and bottom bar by 1.75rem at 30rem and under.
- **The fonts.** `@fontsource-variable/unbounded` and `@fontsource-variable/pixelify-sans`, both 5.3.0, `wght.css`. The
  lockfile took only the two fonts' entries, as in briefs 36 and 37.
- **Checks run.**
  - `npm run check` exit 0.
  - `npm run design-study:build` exit 0, 267 pages.
  - `npm run design-study:docs` exit 0, 23 pages synced.
  - Both feeds, all twelve posts each and both library pages, from the build at 390 and 1440: one `<h1>` each, no
    horizontal overflow, no duplicate id, no untyped button, no page error. Both library pages' text is identical to
    Bohemian's.
  - Fonts: Unbounded loads only on `/y2k/` pages and Pixelify Sans only on `/pixel/` pages; neither loads on the index,
    NeoBrutalism, Maximalism, Ethereal, Skeuomorphism or Liquid Glass.
  - Pixel's palette: a script read every colour literal in `src/themes/pixel/` (8 files) and found none outside Sweetie
    16, and no `rgb()` or `hsl()`.
  - Pixel's floor: no visible text under 14px on the feed, a post or the library, at 390 and 1440.
  - Y2K's link blue: it colours text only on the library's panels (the quiet buttons and one link). Sampled from the
    rendered pixels behind them, 5.77:1 or more. Nothing in link blue sits on the ground.
  - Under reduced motion no element on either feed or library has a transition or an animation.
  - At 390, Y2K beside Liquid Glass and Skeuomorphism, and Pixel beside Brutalism and NeoBrutalism, differ in structure,
    not only colour.
  - The pixelate filter on all eighteen placeholders in one contact sheet.
  - Contrast from the tokens. Y2K: quiet 5.09 on the ground's dark end, ink on lilac 6.94, ink on the chrome's darkest
    stop 6.14, disabled 4.75, error 7.72, success 7.14. Pixel: quiet on the box 5.0, white on blue 5.31, white on red
    5.18, ground on green 6.52 and on sky 6.43, disabled 4.80; slate (3.12) carries no text.
- **Checks skipped.** Firefox and Safari (not installed): `@property`, `background-clip: text`, `mix-blend-mode` and an
  SVG filter on an `<img>` through `filter: url()` are untested there.
- **Owner steps.** The look: shots sent in the session (both feeds at 1280 × 800, each theme at 390 beside its
  neighbours, the contact sheet, and a post and the library of each at 1280 × 800). Then `node cli.ts design-study
  deploy`.

# Task 36: design-study, a new style: Painterly Anime

**Depends on:** brief 35 (every style has its library page, so the new theme ships with one).

**Builder:** Opus ([routing.md](../../routing.md)): the first look of a new theme.

**Before you start:** run `brief-board guide`, then `brief-board show 36`.

## Context

The owner, 2026-12-02: "you can add giblish". [Brief 29](../done/29-design-study-mockup-library-and-new-styles-research.md)
read "giblish" as Ghibli-ish and settled the rules. The look is painterly and hand-drawn, inspired by the studio's
background art: poster-colour skies and greenery. The style must show:

- no characters, logos, film titles, frames or recognisable scenes;
- the eighteen shared photographs treated in CSS or inline SVG only, never replaced;
- skies, clouds and grass in CSS or SVG;
- one self-hosted font family, loaded only by this theme.

The research is [research-design-study-library.md](../../wiki/research-design-study-library.md). It covers why the
style is current (the March 2025 wave of Ghibli-style images and the argument over copying an artist's style), the
references, and a prototype that worked on all eighteen placeholders.

A theme is a folder `src/themes/<slug>/` with `Shell`, `Feed`, `Post`, `Library`, `meta.ts` and `theme.css`, all
scoped under `.ds-page`, plus three route files. Read `README.md`, `DESIGN.md`, `docs/styles/README.md`,
`docs/styles/bohemian.md` (the neighbour before) and `docs/styles/ethereal.md` (the neighbour after).

## Decisions

All settled.

**Name and place.** Slug `painterly-anime`, name "Painterly Anime" (Controller's call, owner may overrule; the
alternative, "Ghibli Style", puts the studio's mark in the title). Its era line reads "Animation backgrounds, 1980s —
ongoing", and its blurb "Poster-colour skies and meadows. Flat painted shapes, soft wobbling edges, paper under
everything." It goes in `styles.ts` after Bohemian and before Ethereal.

**The type.** M PLUS Rounded 1c, a Japanese rounded gothic: `@fontsource/m-plus-rounded-1c` pinned at `5.3.0`
(OFL-1.1). Install it with `npm install @fontsource/m-plus-rounded-1c@5.3.0 --save-exact -w design-study`, which
updates the root lockfile. Import only `latin-400.css`, `latin-700.css`, `latin-ext-400.css` and `latin-ext-700.css`.
The latin-ext files carry ș; brief 29 checked the glyphs. Body 18px/1.7, headings 700. Kiwi Maru, Klee One and Zen Maru
Gothic were rejected because they lack ș, ț and ă.

**The palette** (contrast measured 2026-12-04):

| Role | Value | Note |
|---|---|---|
| Sky, top | `#6fa8d6` | |
| Sky, middle | `#9cc7e3` | |
| Sky, low | `#cfe6ef` | |
| Cloud | `#fbf8ef` | |
| Meadow | `#6f9a4a` | decoration only |
| Meadow, deep | `#3f6b35` | links and focus: 5.43:1 on paper; white on it 6.13:1 |
| Paper | `#f4efe2` | the ground under the content |
| Ink | `#2e3a2f` | 10.38:1 on paper |
| Sky ink | `#1f3a5a` | the wordmark: 4.55:1 on sky top (large text only), 6.46:1 on sky middle, 10.92:1 on cloud |
| Quiet | `#5a6b5c` | 4.95:1 on paper |
| Roof red | `#b5523b` | 4.32:1 on paper: large text, badges and control edges only |

**The page.**

- **The sky band.** The Shell opens with a sky band: the vertical sky gradient, three to five clouds and two meadow
  bands along its bottom edge. The wordmark sits on the sky middle or on a cloud, never on the sky top below 24px.
- **Clouds.** Inline SVG ellipses run through `feTurbulence` (fractalNoise, baseFrequency 0.012, 4 octaves) into
  `feDisplacementMap` (scale 70), then `feGaussianBlur` 2.5. The cloud layer drifts sideways 2% over 60 s, and is still
  under `prefers-reduced-motion: reduce`.
- **Meadow.** Two SVG paths in the two meadow greens.
- **Content.** On paper below the band. The feed is a single column of wide entries (photo left at 4:5, the text right),
  stacking to one column under 48rem. The photo and the text keep one baseline in each entry.
- **The post.** The carousel first (the study's rule), in the same painted frame, with the body on paper in a 38rem
  measure.
- **Seasons, not decoration.** One small SVG motif per entry, cycling by `:nth-child`: a grass tuft, a pebble path or a
  telegraph pole and its wire. These are generic landscape elements: no animal, spirit, vehicle or building from any
  film.

**The image treatment** (the prototype's recipe, which worked on all eighteen placeholders on 2026-12-04):

- **On the `<img>`** (`.ds-carousel__image`, `.ds-lib__photo` and the feed figure), `filter: url(#pa-paint)`:
  1. `feTurbulence` fractalNoise, baseFrequency 0.035, 2 octaves, seed 4;
  2. `feDisplacementMap` scale 7 (R, G);
  3. `feGaussianBlur` 0.8;
  4. luminance through `feColorMatrix`, three rows of `0.2126 0.7152 0.0722 0 0`;
  5. `feComponentTransfer` discrete on R, G and B with `0.14 0.30 0.46 0.62 0.78 0.92`;
  6. `feBlend in="steps" in2="soft" mode="luminosity"`;
  7. `feColorMatrix` saturate 1.12;
  8. a bristle pass: `feTurbulence` 0.6, 1 octave, into `feDisplacementMap` scale 2.5 (R, B).
  Posterising each channel on its own banded the hues: posterise luminance only.
- **On the wrapper**, `filter: url(#pa-deckle)`: `feTurbulence` 0.05, 3 octaves, into `feDisplacementMap` scale 9, for
  a deckled painted edge. Radius 6px.
- **Paper grain** on the wrapper's `::after`: an inline SVG noise data URI, `mix-blend-mode: multiply`, opacity 0.35.
- **The filters** live once in the Shell as an inline `<svg width="0" height="0" aria-hidden="true">`.

**The library page.**

- Controls are flat painted shapes with a 2px ink-brown outline drawn slightly unevenly. Use a light `#pa-deckle`
  variant at scale 2 on control edges only, never on text.
- Primary buttons are meadow deep with paper text. Focus is a 3px meadow-deep ring offset by 3px.
- The phone frame's app bar is a strip of sky.

**The dossier.** `docs/styles/painterly-anime.md`, in the shape of the others (frontmatter `summary` and `updated`, then
the idea, defining traits, palette, typography, surface and depth, layout, motion, image treatment, prompt descriptors,
accessibility, and how it's built here). Its content:

- **The idea.** Hand-painted animation background art as an interface: the world is painted and the interface sits in
  it quietly. Credit, in the text: inspired by Studio Ghibli's background art, above all Kazuo Oga's. He was art
  director on *My Neighbor Totoro* (1988) and *Princess Mononoke* (1997). He painted in Nicker poster colour, with about
  21 colours, on wet paper, loosely. Link the two sources the research page cites.
- **Defining traits.**
  - Skies as soft vertical gradients with heaped cumulus.
  - Greenery in two or three flat greens.
  - Shapes painted, not outlined.
  - Edges that wobble slightly.
  - Paper texture under everything.
  - Calm, rounded type.
  - No gloss, no glass, no hard shadow.
- **Palette, typography, image treatment.** As above.
- **Motion.** The cloud drift only.
- **Prompt descriptors.** Describe the painting, never name the studio or an artist. "In the style of" prompts are what
  the 2025 dispute was about. Use: `hand-painted animation background` · `poster colour on paper` · `soft cumulus
  clouds` · `layered meadow greens` · `late-morning light` · `loose impressionistic foliage` · `no characters, no
  text` · `flat painted shapes` · `4:5`.
- **Accessibility.** The contrast table above. The decoration is `aria-hidden`. The drift stops under reduced motion.
  The posterised photos are decorative treatments of images that keep their alt text.
- **Nearest neighbours.** Bohemian (warm paper and serif, but no blue) and Ethereal (soft, but no texture and pale).

**The wiring a new theme needs** (all of it, in this brief):

- the `StyleSlug` union and the entry in `styles.ts`;
- `src/themes/painterly-anime/`:
  - `Shell.astro`, `Feed.astro`, `Post.astro` and `Library.astro`;
  - `meta.ts`: swatch `#f4efe2` / `#2e3a2f` / `#6fa8d6`, `themeColor` `#9cc7e3`, scheme light;
  - `theme.css`;
- `src/pages/painterly-anime/index.astro`, `[slug].astro` and `library.astro`;
- the font dependency and the lockfile;
- `docs/styles/painterly-anime.md` and its row in `docs/styles/README.md`'s table;
- `docs-site/scripts/sync-corpus.mjs`'s `PAGES` and `docs-site/sidebars.ts`, in style order;
- DESIGN.md's typography table row;
- `site.ts`'s `studyDescription` list of names and the README's list of names.

The word "fourteen" in prose stays until brief 39.

## Files you OWN

Everything in the wiring list above, plus `corpus/briefs/`, `corpus/log.md` and `corpus/wiki/status.md`.

## Files you must NOT touch

- `src/content/library.ts`, `posts.ts`, `images.ts`, `public/images/`, other themes, the seam, other sites, other repos.

## Steps

1. The wiring, the Shell's sky band and the feed.
2. Take shots of `/painterly-anime/` at 1280 × 800 and 390 × 844, with `npm run design-study:build` then
   `npm run design-study:preview`, one browser, closed after.
3. **Owner look stop.** Commit, leave the ticket In Progress with a comment naming the shots' folder and the command
   (`npm run design-study:dev`, then `/painterly-anime/`), and report BLOCKED until the owner answers. A change the
   owner asks for is made before step 4.
4. The post page and the library page, with the same shots.
5. The dossier and the docs wiring. `npm run design-study:docs` must build.
6. Checks, the end move, the closeout.

## Acceptance

- [ ] `/painterly-anime/`, its twelve posts and `/painterly-anime/library/` exist; the photos are the eighteen shared
      files under the treatment; no character, logo, title, frame or scene.
- [ ] Only this theme loads M PLUS Rounded 1c (check the network list of `/swiss/` once).
- [ ] The dossier exists with every section and the credit; its prompt descriptors name no studio or artist.
- [ ] `npm run check` exits 0; `npm run design-study:build` exits 0 with 211 pages; `npm run design-study:docs` exits 0;
      one `<h1>` per page; no horizontal overflow at 390 and 1440 px; the contrast table holds; the drift stops under
      reduced motion.
- [ ] The owner's look at step 3 is recorded in the outcome.

## Owner steps

- Step 3's look.
- After the brief: `node cli.ts design-study deploy` from the vps-deploy checkout.

## Owner decisions

- Asked 2026-12-02 (owner): "you can add giblish and go further from the base example".
- Controller's calls (owner may overrule):
  - the name "Painterly Anime";
  - M PLUS Rounded 1c;
  - prompt descriptors without the studio's name.

## Outcome (2026-12-05)

Done, Ready for deploy (`node cli.ts design-study deploy`). The owner's look at step 3 was not taken. The owner told the
session to go full auto, so the shots were sent in the session and the look moved to the pull request's review.

- **Commits.** `998787d` the theme (feed, post and library); `d2e4b73` the dossier and the docs wiring; plus the close.
- **The page.** A sky band opens every page: the gradient, four cumulus heaps (a sky-low shade under a cloud layer,
  through `#pa-cloud`: turbulence 0.012 with 4 octaves, displacement 70, blur 2.5), two meadow bands and a wobbling paper
  edge. The cloud layer drifts 2% over 60 s and back, and has `animation: none` under reduced motion. The wordmark sits
  in sky ink on the sky middle. The navigation sits on a small cloud, because sky ink on sky top is large-text only.
  The feed is one column, the photo left at 23rem (4:5), the text right, with `align-items: last baseline`, stacking
  under 48rem. The motifs are CSS background SVGs on the text's `::before`, cycling by `:nth-child`. A post shows the
  carousel first, in the painted frame, and the body in a 38rem measure.
- **The image treatment** is the brief's recipe, with `color-interpolation-filters="sRGB"` so the luminance steps are
  even. `#pa-paint` is on `.ds-carousel__image` and `.ds-lib__photo`. `#pa-deckle` is on the carousel viewport (6px
  radius), and is chained after `#pa-paint` on the library photos. The paper grain sits on each slide's `::after`, not
  the viewport's, because the viewport scrolls natively before hydration and the grain would scroll away.
- **The library.** Every control with a label (buttons, tabs, badges, the plan badge, the current nav link) draws its
  body in a `::before` behind the text, under `#pa-deckle-light` (scale 2), with a 2px outline and uneven corners. So the
  edge wobbles and the label never does. Checkboxes, radios and the switch track take the light deckle directly. Inputs
  and selects keep a straight edge with uneven corners. "Ink-brown" was read as the palette's ink `#2e3a2f`, since the
  palette has no brown. Primary buttons are meadow deep with paper text. Focus is a 3px meadow-deep ring offset by 3px.
  The phone frame's app bar is a strip of sky, centred, because the shared frame clips 16px on each side at 390px.
- **The font.** `@fontsource/m-plus-rounded-1c` 5.3.0, latin and latin-ext at 400 and 700. The container's npm 10.9.9
  rewrote the lockfile and dropped its `libc` fields, so only the font's two lockfile entries were kept, added by hand.
  `npm ls` resolves the package.
- **The paper** grain is on `[data-theme="painterly-anime"]`, not on `.ds-page`, so the Switcher's spacer below the
  theme matches it.
- **Checks run.**
  - `npm run check` exit 0.
  - `npm run design-study:build` exit 0, 211 pages.
  - `npm run design-study:docs` exit 0, 19 pages synced.
  - The feed, the twelve posts and the library at 390 and 1440: one `<h1>` each, no horizontal overflow, no duplicate
    id, no untyped button, no page error.
  - The library page's text is identical to Bohemian's (`textContent`).
  - `/swiss/` and `/bohemian/` request no M PLUS file; `/painterly-anime/` requests the four.
  - With reduced motion the cloud layer's animation is `none` and it doesn't move in 3 s; without it, it moves.
  - The contrast pairs in use, from the tokens: ink on paper 10.38, meadow deep on paper 5.43, quiet on paper 4.95,
    sky ink on sky middle 6.46 and on cloud 10.92, paper on meadow deep 5.43, ink on sky low 9.20, quiet on cloud 5.36,
    roof red on cloud 4.67 (badge edges and the plan badge only).
- **Checks skipped.** Firefox and Safari (not installed); the SVG filters are standard, but their cost on a slow phone
  isn't measured. Contrast was computed from the tokens, not sampled from the painted pixels.
- **Owner steps.** The look (shots sent in the session: the feed at 1280 × 800 and 390 × 844, a post, the library);
  then `node cli.ts design-study deploy`.

# Task 37: design-study, two new styles: Bento Grid and Material 3 Expressive

**Depends on:** brief 36 (the first new theme, and the wiring list it proved).

**Builder:** Opus ([routing.md](../../routing.md)): the first look of two new themes.

**Before you start:** run `brief-board guide`, then `brief-board show 37`.

## Context

[Brief 29](../done/29-design-study-mockup-library-and-new-styles-research.md) picked these two by their popularity in
2025 and 2026. The sources and the nearest-neighbour test are on
[research-design-study-library.md](../../wiki/research-design-study-library.md):

- **Bento Grid**: an established trend in Bubble's 2026 list, "Adopt" in Netguru's, and a category of its own in
  Tailwind Plus.
- **Material 3 Expressive**: Google's 2025-05-13 refresh, with springy motion, shape morphing and emphasised type.

Brief 36's outcome lists the wiring a new theme needs and what it learned. Read it, then `DESIGN.md` and the dossiers
of each new style's neighbours: `swiss.md` and `brutalism.md` around Bento Grid, `claymorphism.md` and
`glassmorphism.md` around Material 3 Expressive.

## Decisions

All settled. Controller's calls (owner may overrule) on each style's palette, face and structure.

**Bento Grid.**

- **Name and place.** Slug `bento`, name "Bento Grid", era "c. 2022 — ongoing", blurb "Everything in tiles. Mixed
  sizes on one dense grid, one idea per tile, the biggest tile for the biggest idea." In `styles.ts` after Swiss and
  before Brutalism.
- **Type.** Geist, `@fontsource-variable/geist` pinned at `5.3.0` (OFL-1.1, carries ș). Body 17px/1.55. Display 600 at
  tight tracking (−0.03em).
- **Palette** (measured 2026-12-04):
  - ground `#f2f2f4`;
  - tile `#ffffff`;
  - ink `#111214` (18.74:1 on tile);
  - quiet `#5c5f66` (6.4:1 on tile, 5.72:1 on ground);
  - accent `#2f5bea` (5.52:1 on tile, with white on it 5.52:1);
  - one dark tile per screen, `#111214` with white text.
- **Surface.** Flat tiles, radius 24px, 12px gaps. No border, no shadow, no gradient. Hover raises nothing; the tile's
  photo scales 1.02 inside its clip.
- **Layout.** The feed is a dense grid: 4 columns from 64rem, 2 columns below, `grid-auto-flow: dense`. The posts map to
  tile sizes by a fixed pattern in the theme, by position, never by content:
  - post 1 is a 2 × 2 photo tile;
  - posts 2 and 3 are 1 × 1 text tiles (title, date);
  - post 4 is a 2 × 1 photo tile;
  - one 1 × 1 number tile shows the count of posts ("12 posts"), from `posts.length`;
  - then the pattern repeats.

  On a 390 px phone the grid keeps 2 columns, so the 2 × 2 tile still dominates. The pager's `hidden` items leave no
  holes, because the grid is dense. The post page is a tile grid too: the carousel as a 2-column tile first, then the
  body in a wide tile, and the byline and tags as small tiles.
- **Image treatment.** None: photos fill their tiles edge to edge (`object-fit: cover`), with the tile's radius. The
  dossier says so, as Swiss's does for its grayscale.
- **Library.** Each sheet entry and each screen is a tile. The landing screen is a bento of features, the reason the
  pattern spread.
- **Nearest.** Claymorphism and Glassmorphism's uniform card grids, which have shadows or blur and one card size.
  Swiss's hairline grid has no tiles.

**Material 3 Expressive.**

- **Name and place.** Slug `material-expressive`, name "Material 3 Expressive", era "Google, 2025", blurb "Bold tonal
  colour, shapes that morph, springy motion and emphasised type." In `styles.ts` after Claymorphism and before
  Glassmorphism.
- **Type.** Google Sans Flex, `@fontsource-variable/google-sans-flex` pinned at `5.3.2` (OFL-1.1, open source since
  2025-11-18, carries ș). If the package ships a stylesheet with the roundness axis, use it and set `"ROND" 100` on
  headings; if not, use the weight axis only and say so in the dossier. Display at 700 and large (the "emphasized"
  scale): the feed's titles at 2rem or more.
- **Palette**, a tonal scheme (measured 2026-12-04):

  | Role | Value | Measured |
  |---|---|---|
  | surface | `#fdf7ff` | |
  | surface container | `#f3edf7` | |
  | on-surface | `#1d1b20` | 16.2:1 |
  | on-surface-variant | `#49454f` | 8.87:1 on surface, 8.13:1 on container |
  | primary | `#5b3fb8` | 7.0:1 on surface; white on it 7.37:1 |
  | primary container | `#e8ddff` | on it `#22005d`, 13.23:1 |
  | tertiary container | `#ffd8e4` | on it `#3e001d`, 13.25:1 |

- **Shape.**
  - Cards in containers at radius 28px.
  - Photos cut into the expressive shape set by `clip-path` or an SVG `mask`, cycling by `:nth-child`. Draw these as
    the theme's own SVG paths, not copied from Google's assets:
    - a 12-point scallop ("cookie");
    - a four-leaf clover;
    - a pill;
    - a soft-cornered square.
  - A pressed button morphs its corners from full round to 12px.
- **Motion.** Springy, through the CSS `linear()` easing with an overshoot curve (one custom property, used by every
  transition), at 350 ms. All of it is still under reduced motion.
- **Layout.**
  - A large top app bar with the wordmark at display size.
  - The feed as a single column of container cards on phones and two columns from 64rem.
  - A floating toolbar (Feed, Library, All N styles) as a pill fixed above the neutral Switcher
    (`inset-block-end: calc(3rem + 1rem)`). No header card.
- **Library.** M3's own components where the fixture has them:
  - filled, tonal and text buttons;
  - outlined text field;
  - switch with a check icon in the thumb;
  - segmented button for the tabs;
  - a wavy determinate progress indicator (an SVG path);
  - a dialog on a scrim.
- **Nearest.** Claymorphism: both are soft and colourful, but M3 Expressive has flat tonal fills without shadows,
  shaped photos, heavy type and a floating toolbar.

**Both.**

- **Wiring.** Each theme gets brief 36's wiring list in full:
  - the slug union and `styles.ts`;
  - the theme folder with `Library.astro`;
  - three route files;
  - `meta.ts`: Bento swatch `#f2f2f4` / `#111214` / `#2f5bea`, M3 Expressive `#fdf7ff` / `#1d1b20` / `#5b3fb8`, both
    light;
  - the font with `--save-exact -w design-study`;
  - the dossier in the shape of the others, its README row, `sync-corpus.mjs` `PAGES` and `sidebars.ts` in style
    order;
  - DESIGN.md's type row, and `site.ts` and README's lists of names.
- **Each dossier** carries its two sources from the research page.
- **States** use `data-demo-state`; **photos** use `ds-lib__photo`; one `<h1>` per page.

## Files you OWN

The wiring for `bento` and `material-expressive`, plus `corpus/briefs/`, `corpus/log.md` and `corpus/wiki/status.md`.

## Files you must NOT touch

- `src/content/library.ts`, `posts.ts`, `images.ts`, `public/images/`, other themes, the seam, other sites, other repos.

## Steps

1. Wire both themes and build both feeds.
2. Take shots of `/bento/` and `/material-expressive/` at 1280 × 800 and 390 × 844 (one browser, closed after).
3. **Owner look stop** on both feeds at once. Commit, leave the ticket In Progress with a comment naming the shots'
   folder and the command (`npm run design-study:dev`, then the two feeds), and report BLOCKED until the owner answers.
   A change the owner asks for is made before step 4.
4. The posts and the library pages, with shots.
5. The dossiers and the docs wiring. `npm run design-study:docs` must build.
6. Checks, the end move, the closeout.

## Acceptance

- [ ] Both styles have a feed, twelve posts and a library page. On a 390 px phone, each differs from its nearest
      neighbour by more than colour.
- [ ] Each face loads only on its own theme's pages.
- [ ] Both dossiers exist with every section and two dated sources.
- [ ] `npm run check` exits 0; `npm run design-study:build` exits 0 with 239 pages; `npm run design-study:docs` exits 0;
      one `<h1>` per page; no horizontal overflow at 390 and 1440 px; the measured pairs hold; motion stops under
      reduced motion.
- [ ] The owner's look at step 3 is recorded in the outcome.

## Owner steps

- Step 3's look.
- After the brief: `node cli.ts design-study deploy` from the vps-deploy checkout.

## Owner decisions

- Asked 2026-12-02 (owner): "You can add some more popular style if you want. Do a small research about it."
- Controller's calls (owner may overrule):
  - the two styles;
  - their faces, palettes and structures.

## Outcome (2026-12-05)

Done, Ready for deploy (`node cli.ts design-study deploy`). The owner's look at step 3 was not taken. The owner told the
session to go full auto, so the shots were sent in the session and the look moved to the pull request's review.

- **Commits.** `06592bd` both themes (feeds, posts, libraries); `0585744` both dossiers and the docs wiring; plus the
  close.
- **Bento Grid.** Flat white tiles, radius 24px, gap 12px, on `#f2f2f4`; four columns from 64rem, two below,
  `grid-auto-flow: dense`. The pattern lives in `Feed.astro` (`big`, `text`, `text`, `wide`, by index). One deviation:
  the count tile sits after the grid, beside a 3 × 1 tile holding the pager, not inside the post pattern. Four posts
  per page fill two rows of four exactly, so a count tile inside the pattern would leave three holes on every page.
  The 1 × 1 text tiles stretch the title link over the tile. The 2 × 2 tile carries its title on a white tile inside
  the photo, and the carousel's controls sit on a white chip over the photo. The post page: the carousel tile beside
  the title tile, the byline as the dark tile and the tags as a small tile, the body across the grid. The library: the
  heading is the dark tile; the sheet is two columns from 64rem with the buttons across both; the landing is a bento,
  with the hero and the photo side by side, the features as tiles and the quote dark.
- **Material 3 Expressive.** The tonal scheme as given, plus four roles the fixture needed: outline `#79747e`, a higher
  container `#ece6f0`, and the error pair `#b3261e` and `#f9dedc` with `#410e0b`. The large app bar has no card. Cards
  sit at a 28px radius, one column on phones and two from 64rem. The photos cycle through four shapes: the cookie (a
  12-lobe polar curve) and the clover (four circles joined with softened notches), both the theme's own paths used as
  CSS masks, then a pill and a 22% soft square. One `linear()` spring at 350 ms drives every transition; pressed
  buttons, tabs, pager pages and toolbar items morph to 12px. The floating toolbar is a pill at
  `inset-block-end: calc(3rem + 1rem)`, with the current page filled. The library draws:
  - filled, tonal and text buttons;
  - the outlined field;
  - a switch whose thumb grows and carries a check;
  - a segmented button for every tablist;
  - a wavy determinate progress bar: the value masked by an SVG wave over a flat 4px track;
  - a thick-track slider with a narrow bar handle;
  - the dialog on a scrim. The scrim is scoped with `:has(> .m3-lib__dialog)`, because the shared markup's `__solo`
    wrapper also holds the badges, alerts and progress.
- **The fonts.** `@fontsource-variable/geist` 5.3.0 (`wght.css`) and `@fontsource-variable/google-sans-flex` 5.3.2.
  The package ships `rond.css`, with the weight and roundness axes, so headings set `"ROND" 100`. The lockfile took only
  the two fonts' entries, as in brief 36, because the container's npm drops the `libc` fields.
- **Checks run.**
  - `npm run check` exit 0.
  - `npm run design-study:build` exit 0, 239 pages.
  - `npm run design-study:docs` exit 0, 21 pages synced.
  - Both feeds, all twelve posts each and both library pages at 390 and 1440: one `<h1>` each, no horizontal overflow,
    no duplicate id, no untyped button, no page error.
  - Both library pages' text is identical to Bohemian's.
  - Fonts: `/swiss/` loads Inter only and `/claymorphism/` Nunito only. `/bento/` loads Geist. `/material-expressive/`
    loads Google Sans Flex: latin, plus the math and symbols subsets for the carousel's arrows.
  - Under reduced motion the M3 transitions compute to 1e-6 s; without it, 0.35 s on the spring.
  - At 390, Bento, Claymorphism, Glassmorphism and M3 Expressive side by side differ in structure, not only colour.
  - Contrast from the tokens. Bento: quiet on ground 5.72, accent on tile 5.52, white on accent 5.52. Disabled ink was
    darkened to `#61646b` (4.88 on its fill). M3: on-variant on the container 8.13, primary on surface 7.0, white on
    primary 7.37, the containers' pairs 13.23 and 13.25, error on surface 6.2, outline on surface 4.32 (it carries no
    text).
- **Checks skipped.** Firefox and Safari (not installed): the masks, `linear()` and `:has()` are in both, untested
  here. Contrast was computed from the tokens, not sampled from the pixels.
- **Owner steps.** The look: shots sent in the session (both feeds at 1280 × 800, and the 390 strip beside the
  neighbours). Then `node cli.ts design-study deploy`.

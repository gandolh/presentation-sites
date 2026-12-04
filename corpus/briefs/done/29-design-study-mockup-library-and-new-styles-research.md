# Task 29: design-study, research for a mockup library per style and the styles to add

**Depends on:** nothing.

**Builder:** Opus, on an agent with web search and fetch. The brief-builder agent has no web tools, so the controller
runs this one on a general-purpose agent. Research only: it changes no site code. It ends by filing the build briefs.

**Before you start:** run `brief-board guide`, then `brief-board show 29`.

## Context

The owner, 2026-12-02: "Improve the work on the Fourteen Renderings. Re-read and think more deeply. Act as a mockup
library for each style, you can add giblish and go further from the base example. You can add some more popular style
if you want. Do a small research about it."

"Fourteen Renderings" is `sites/design-study` ([README](../../../sites/design-study/README.md),
[PRODUCT.md](../../../sites/design-study/PRODUCT.md), [DESIGN.md](../../../sites/design-study/DESIGN.md)). It renders
*Ratio*, a fictional studio journal, fourteen times. The same twelve posts and eighteen placeholder photographs appear
in each of Minimalism, Swiss, Brutalism, NeoBrutalism, Maximalism, Surrealism, Bohemian, Ethereal, Skeuomorphism,
Neumorphism, Claymorphism, Glassmorphism, Liquid Glass and Spatial UI.

Each style is a theme folder, `src/themes/<slug>/`, holding `Shell`, `Feed`, `Post`, `meta.ts` and `theme.css`, all
scoped under `.ds-page`. Each has two route files under `src/pages/<slug>/`. A dossier per style lives in
`docs/styles/` ([design-styles.md](../../wiki/design-styles.md)). `scripts/check-routes.mjs` fails the build when a
style in `src/content/styles.ts` lacks a file. The neutral Switcher steps between styles and keeps the reader's place.

"The base example" is the blog: a feed and a post page. "A mockup library for each style" means each style also shows
what an interface built in it looks like beyond a blog: components and screens.

Facts this brief starts from (2026-12-02):

- **Five of the styles one might suggest already exist:** NeoBrutalism, Swiss, Glassmorphism, Claymorphism,
  Skeuomorphism. The research looks past them.
- **"Fourteen" is written in several places:**
  - `src/content/site.ts` (`description`, `studyName`, `studyDescription`);
  - `src/components/Switcher.astro` ("Fourteen renderings of one blog");
  - `src/pages/index.astro`'s title, the README, PRODUCT.md and DESIGN.md (which also counts "183 pages");
  - `docs-site/`;
  - vps-deploy's `design-study` stack title and description, in another repo.
- **design-study is typechecked, not linted or formatted, and has no Playwright project** in `e2e/`. A build brief's
  checks are `astro check` (in `npm run check`), `npm run design-study:build` (whose `prebuild` runs
  `check-routes.mjs`) and a short walk.

## Decisions

All settled. None of them is open.

- **Every style gets the same mockup set, on one shared fixture.** This is the study's control variable, carried over
  from the posts: a shared content file (say `src/content/library.ts`) holds the words and data every library page
  renders, and no style changes them. The research decides what the set holds. It may not give styles different sets.
- **The mockup set has two parts,** as UI kits do. The research sizes both from evidence:
  - a component sheet: the controls in their states;
  - a few screens built from them, as *Ratio* would have them: for example a subscription landing, a sign-in, pricing,
    account settings, and one phone screen.
- **One library page per style,** at `/<slug>/library/`, through the same theme seam: a `Library.astro` in each theme
  folder and a thin route file. The Switcher keeps the reader's place on a library page as it does on a post.
- **PRODUCT.md changes in three places.** The research writes the new lines into its page, and the pilot brief applies
  them:
  - "What it must do": "Render the same twelve posts and the same eighteen photographs in all fourteen themes" gains
    the mockup set and the new count;
  - "The control variables" gains a fourth, the mockup fixture;
  - "No on-page commentary" calls the site "a skin gallery"; it becomes "a skin gallery and a mockup library" (the
    README says the same and changes with it).

  "No on-page commentary" stands: a library page labels what it shows ("Buttons", "Pricing") and explains nothing.
  "Keep each theme's cost to itself" stands.
- **The Ghibli-like style.** "giblish" is read as Ghibli-ish: a painterly, hand-drawn look inspired by the studio's
  background art, the watercolour and gouache skies and greenery. The rules:
  - no characters, logos, film titles, frames or recognisable scenes;
  - the 18 shared photographs are treated in CSS or inline SVG only, as every other theme treats them (filters,
    displacement, posterising, paper texture), never replaced;
  - decoration such as skies, clouds and grass is CSS or SVG;
  - one self-hosted font family, loaded only by this theme.

  Its public name is a Controller's call (owner may overrule): "Painterly Anime". The dossier credits the studio's
  background art as the inspiration in its text. A name that puts the studio's mark in the title, such as "Ghibli
  Style", is the alternative.
- **A few more popular styles.** The research picks three to five more by evidence of popularity in 2025 and 2026,
  plus the painterly one: six additions at most. Each new style must be visually distinct from all fourteen and from
  the others added.
- **The name follows the count.** Controller's call (owner may overrule): the study is renamed for its new number
  ("Twenty Renderings", if twenty), in every place listed above in this repo. The alternatives are to keep "Fourteen
  Renderings" as a proper name, or to drop the number. vps-deploy's stack title is another repo: the rename brief lists
  it as an owner step.
- **"Think more deeply" covers the fourteen too.** Before anything is added, the research re-reads every existing
  rendering against its own dossier and names the weakest ones with concrete fixes. Those fixes ride along in the build
  brief that gives that style its library page.

## Files you OWN

- `corpus/wiki/research-design-study-library.md` (new, 200 body lines or fewer)
- `corpus/briefs/todo/` (the follow-up briefs it files), `corpus/wiki/status.md`, `corpus/log.md`
- shots and notes in the run's scratch folder, outside git

## Files you must NOT touch

- anything under `sites/` (research only), other repos, `churchix/`

## Steps

1. **Re-read the fourteen.** Build and preview the study (`npm run design-study:build`, then `design-study:preview`).
   Take shots of each style's feed and one post at 1280 × 800, and of each feed at 390 × 844. Score each rendering
   against its dossier's "Defining traits". List the three to five weakest, with what is wrong and the fix, and the
   pairs that look too alike: five styles share Inter, so check Minimalism, Swiss, Glassmorphism, Liquid Glass and
   Spatial against each other.
2. **What a mockup library holds.** Read what these kits ship and note the screens and components common to most:
   - shadcn/ui's blocks;
   - Tailwind Plus (marketing and application UI);
   - Untitled UI;
   - Material 3's component list;
   - Apple's HIG UI kits;
   - two or three of the most-duplicated UI kits in the Figma community, public files only, opened without the Figma
     connector.

   Then fix the set: the component sheet's controls and states, and three to five screens plus one phone screen, all
   fed by one fixture of *Ratio* content.
3. **Which styles are popular.** For each candidate not already in the fourteen, gather at least two independent
   sources from 2025 or 2026. Look at:
   - design trend reports: Figma, Webflow, Awwwards, Dribbble, Behance;
   - articles: NN/g, Smashing Magazine;
   - Google Trends over the 24 months to 2026-11.

   Candidates to weigh, from searches such as "UI design trends 2026", "web design trends 2025" and "<style> UI":
   bento grid, Y2K and Frutiger Aero, Memphis, Material 3 Expressive, retro-futurism, the dark "glow" SaaS look,
   editorial serif, pixel art and 8-bit, aurora or mesh gradients, kinetic typography. Pick three to five. For a
   pixel-art pick, note that sprite-gen's `pixel-draw` (the owner's tool, used in brief 24) can draw its sprites as an
   owner step.
4. **The painterly style.** Gather references on the studio's background art (Kazuo Oga's backgrounds, the art-book
   palette notes). Turn them into the dossier's sections the way the existing dossiers are written: palette, type,
   surface, layout, motion, image treatment, prompt descriptors, accessibility. Check that the image treatment works on
   the 18 placeholders in CSS or SVG, with a quick prototype in the scratch folder.
5. **Write the page** `corpus/wiki/research-design-study-library.md`:
   - the verdict;
   - the fourteen's weak spots and their fixes;
   - the mockup set and its fixture;
   - each added style, with its sources and one line on how it differs from its nearest neighbour;
   - the PRODUCT.md and DESIGN.md lines to change;
   - the new name;
   - the brief plan.
6. **File the build briefs** into `corpus/briefs/todo/`, numbered in run order, each with its board ticket
   (`brief-board create`) and no open question:
   - **the pilot, first:**
     - the library seam (`Library.astro` per theme, the route file, the fixture, the Switcher, `check-routes.mjs`
       requiring the new files);
     - the PRODUCT.md and DESIGN.md lines;
     - two existing styles far apart, say Swiss and Claymorphism;
     - an owner look stop on the first library page before the second;
   - **the other twelve existing styles,** three or four per brief, each with its fidelity fixes from step 1;
   - **each new style as a full theme** (`Shell`, `Feed`, `Post`, `Library`, `meta.ts`, `theme.css`, route files, the
     dossier), one or two per brief, the painterly style first, each with an owner look stop on its first page;
   - **the rename,** last, with vps-deploy's stack title as an owner step.
7. A status line, a log entry, the Outcome.

## Acceptance

- [ ] The wiki page exists, under 200 body lines, with every section of step 5.
- [ ] Each added style has at least two dated sources from 2025 or 2026 on the page.
- [ ] The mockup set is the same for every style and the page names its fixture.
- [ ] The follow-up briefs are in `briefs/todo/` with board tickets. The pilot comes first and has an owner look stop.
      No brief leaves a question open.
- [ ] No file under `sites/` changed. `bash corpus/lint.sh` passes.

## Owner steps

- None for the research. The build briefs it files end with `node cli.ts design-study deploy` from the vps-deploy
  checkout.

## Owner decisions

- Asked 2026-12-02 (owner): "Act as a mockup library for each style, you can add giblish and go further from the base
  example. You can add some more popular style if you want. Do a small research about it."
- Controller's calls (owner may overrule):
  - the same mockup set for every style;
  - the painterly style's public name, "Painterly Anime";
  - the study renamed for its new count;
  - six added styles at most.

## Outcome (2026-12-04)

Done, research only. The page is [research-design-study-library.md](../../wiki/research-design-study-library.md);
nothing under `sites/` changed.

- **Re-read.** `npm run design-study:build` exited 0 with 183 pages. 56 shots: each feed and `borrowed-light` at
  1280 × 800, each feed at 390 × 844.
  - Six styles share one card-grid skeleton, and Glassmorphism and Liquid Glass are the closest pair.
  - The five weakest, each with its fix in a build brief: Liquid Glass (its chrome is plain blur) and Spatial UI (cards,
    not a window) in brief 35; Skeuomorphism (no desk material) in 34; Claymorphism (white surfaces hide the puff) and
    Swiss (single stacked phone feed) in 31.
  - Minimalism and Swiss passed the Inter check.
- **Mockup set.** Twelve components (buttons, text field, select, checkbox, radio group, switch, slider, tabs, badges
  and avatars, alerts, progress, dialog) in five states, and five screens (landing, pricing, sign-in, account settings, a
  phone reading list), from `src/content/library.ts`. Read from shadcn/ui, Tailwind Plus (through a third-party listing:
  login-gated), Untitled UI, Material 3 (the Compose list) and Apple Design Resources.
- **Styles added:**
  - Bento Grid: Bubble 2026-07-30, Netguru 2026-10-16;
  - Pixel Art: GoDaddy 2026-02-17, DEV 2026-02-11;
  - Painterly Anime: University of Sydney 2025-04-03, Axios 2025-03-26;
  - Y2K Chrome: Adobe 2026-08-20, Setproduct 2026-06-05;
  - Material 3 Expressive: Google 2025-05-13, Dezeen 2025-05-28.
  - Left out: Frutiger Aero, editorial serif, dark glow, aurora, kinetic type, Memphis, collage.
- **Painterly prototype.** Luminance-only posterising over a turbulence displacement, with a deckled edge and paper
  grain, worked on all eighteen placeholders. Posterising each channel banded the hues. Kiwi Maru, Klee One and Zen Maru
  Gothic lack ș, ț and ă, so M PLUS Rounded 1c was chosen.
- **Name.** "Nineteen Renderings" (Controller's call). Code counts come from `styles.length` from brief 31 on.
- **Briefs filed**, with tickets presentation-sites-31 to 39: 31 the seam and the Swiss/Claymorphism pilot (owner look
  stop); 32 to 35 the other twelve, three each; 36 Painterly Anime; 37 Bento Grid and Material 3 Expressive; 38 Y2K
  Chrome and Pixel Art; 39 the rename.
- **Gaps.** Google Trends (HTTP 429) and the Figma community (HTTP 403) refused one fetch each.
- **Owner calls** recorded as Controller's calls in the briefs: the name, "Painterly Anime", the five styles, and the
  Liquid Glass and Spatial rebuilds.

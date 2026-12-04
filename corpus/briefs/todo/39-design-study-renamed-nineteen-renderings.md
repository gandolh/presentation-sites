# Task 39: design-study, renamed "Nineteen Renderings"

**Depends on:** brief 38 (the nineteenth style).

**Builder:** Sonnet ([routing.md](../../routing.md)): a rename across docs and a few strings.

**Before you start:** run `brief-board guide`, then `brief-board show 39`.

## Context

`sites/design-study` started as "Fourteen Renderings". Briefs 36 to 38 add five styles: Bento Grid, Pixel Art, Painterly
Anime, Y2K Chrome and Material 3 Expressive. Each style now has a feed, twelve posts and a library page, which makes 267
pages. Since brief 31, the counts in code (the Shells' "All N styles", the Switcher's sheet title, the landing's
`<title>`) come from `styles.length`. What still says "fourteen" is the name and the prose.

[Brief 29](../done/29-design-study-mockup-library-and-new-styles-research.md) settled the name
([research-design-study-library.md](../../wiki/research-design-study-library.md), "The name").

## Decisions

All settled.

- **The name** is "Nineteen Renderings" (Controller's call, owner may overrule; the alternatives are to keep "Fourteen
  Renderings" as a proper name, or to drop the number). The tagline is "One blog, nineteen design languages." Where
  prose lists the styles, it lists all nineteen in `styles.ts` order.
- **Pages:** 267. DESIGN.md has said "every page" since brief 31. `docs-site/docs/index.mdx` states the number, and it
  becomes 267.
- **What changes** (from a grep on 2026-12-04; re-run it, since briefs 31 to 38 may have moved lines):
  - `src/content/site.ts`: `description`, `studyName`, `studyDescription`;
  - `src/pages/index.astro`: its title;
  - `README.md`, `PRODUCT.md`, `DESIGN.md`;
  - `docs/styles/README.md` ("fourteen in all");
  - `docs-site/docusaurus.config.ts`, `docs-site/package.json`'s description, `docs-site/sidebars.ts` ("The fourteen"
    becomes "The nineteen"), `docs-site/docs/index.mdx`;
  - the corpus: `wiki/design-styles.md` (its summary, intro, the retrieval-budget line and "The fourteen" list),
    `wiki/overview.md`'s table row and `wiki/status.md`'s design-study row;
  - the root `README.md`'s caption ("one blog in 14 styles") and its image's alt text.
- **What stays.**
  - `docs/styles/glassmorphism.md`'s "Fourteen blurred panels" counts panels, not styles.
  - Post text (`posts.ts`) is a control variable: dates and image names that contain 14 stay.
  - `docs-site` slugs and URLs stay.
- **The grep is the acceptance.** Run it from the repo root:

  ```bash
  grep -rniE 'fourteen|\b14 (styles|design|renderings|themes|per-style)|all 14|\b183\b' sites/design-study README.md \
    --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=.astro --exclude-dir=.docusaurus \
    --exclude-dir=wiki --include='*.md' --include='*.mdx' --include='*.ts' --include='*.astro' --include='*.json' \
    --include='*.mjs'
  grep -rniE 'fourteen|\b14 (styles|design|renderings|themes|per-style)|all 14|\b183\b' corpus/wiki
  ```

  `--exclude-dir=wiki` skips the generated `docs-site/docs/wiki/`. The first run returns only `glassmorphism.md`'s
  panel line. The second returns only the dated history in `research-design-study-library.md`.
- **The root README's screenshot** (`docs/images/design-study-home.webp`) shows the old title. Brief retakes are off
  the table (no README image retakes in builder runs), so the retake is an owner step with `docs/images/shots.md`'s
  recipe.

## Files you OWN

- the files listed under "What changes", plus `corpus/briefs/`, `corpus/log.md` and `corpus/wiki/status.md`.

## Files you must NOT touch

- `src/content/posts.ts`, `library.ts`, any theme's code, `docs/images/`, other sites, other repos (vps-deploy is an
  owner step).

## Steps

1. Re-run the grep and rename every hit it lists that isn't in "What stays".
2. `npm run design-study:build` (267 pages) and `npm run design-study:docs`.
3. Checks, the end move, the closeout.

## Acceptance

- [ ] The two grep runs return only the lines "What stays" names.
- [ ] The landing reads "Nineteen Renderings"; every Shell's "All 19 styles" link and the Switcher's sheet title read
      19 (from `styles.length`).
- [ ] `npm run check` exits 0; `npm run design-study:build` exits 0 with 267 pages; `npm run design-study:docs` exits 0;
      `bash corpus/lint.sh` exits 0.

## Owner steps

- In vps-deploy, `stacks/design-study.ts`: set the `title` to "Nineteen Renderings", the `description` to "Nineteen
  Renderings — one blog in 19 design languages", and the `routeNotes` "14" to "19". Commit it there.
- Retake the root README's design-study screenshot with the recipe in `docs/images/shots.md`.
- `node cli.ts design-study deploy` from the vps-deploy checkout.

## Owner decisions

- Controller's call (owner may overrule): "Nineteen Renderings".

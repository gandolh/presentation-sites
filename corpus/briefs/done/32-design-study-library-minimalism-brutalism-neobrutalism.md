# Task 32: design-study, library pages for Minimalism, Brutalism and NeoBrutalism

**Depends on:** brief 31 (the seam, the fixture and the pattern the owner looked at).

**Builder:** Sonnet ([routing.md](../../routing.md)): three library pages built on a seam and a pattern that already
exist.

**Before you start:** run `brief-board guide`, then `brief-board show 32`.

## Context

Brief 31 built the library seam: `src/content/library.ts`, a `Library.astro` per theme, the route
`src/pages/<slug>/library.astro` and the `library: true` rollout flag in `styles.ts`. It also built the pages for Swiss
and Claymorphism, with the owner's look in its outcome. Read that outcome, the two pages' code, and
[research-design-study-library.md](../../wiki/research-design-study-library.md). This brief adds three more styles.
[Brief 29's](../done/29-design-study-mockup-library-and-new-styles-research.md) re-read found all three faithful to
their dossiers, so there is no fix to carry.

## Decisions

All settled.

- **The same content, drawn three ways.** Each `Library.astro` renders the whole fixture in brief 31's order: the twelve
  sheet entries with their states, then the five screens. A theme draws them; it doesn't add, drop or reword anything.
  Each theme states its controls with its own rules (`docs/styles/<slug>.md`):
  - **Minimalism**: one column, no boxes. Space separates the entries. Controls are underlines and text, with one
    weight.
  - **Brutalism**: browser default controls left unstyled, as the dossier's position ("browser defaults, untouched").
    Hover, focus and pressed are the UA's own. `data-demo-state` gets the plainest rule that shows the same thing (an
    outline for focus, the visited colour for pressed). The frames are 1px boxes with their file names printed as text
    (`landing.html`).
  - **NeoBrutalism**: 3px black outlines and zero-blur offset shadows; a pressed control moves into its shadow. Small
    rotations on badges only.
- **States** use `data-demo-state` exactly as brief 31 does. **Photos** use `ds-lib__photo` with each theme's existing
  treatment.
- **Each theme's Shell** shows its Library link once `library: true` is set.

## Files you OWN

- `sites/design-study/src/themes/{minimalism,brutalism,neo-brutalism}/` (`Library.astro` new, `theme.css`, `Shell.astro`
  only if its Library link needs styling)
- `sites/design-study/src/pages/{minimalism,brutalism,neo-brutalism}/library.astro` (new)
- `sites/design-study/src/content/styles.ts` (the three flags)
- the three dossiers' "How it's built here" sections in `docs/styles/`, one line each about the library page
- `corpus/briefs/`, `corpus/log.md`, `corpus/wiki/status.md`

## Files you must NOT touch

- `src/content/library.ts`, `posts.ts`, `images.ts`, the seam (`Document.astro`, `Switcher.astro`, `routes.ts`,
  `check-routes.mjs`), other themes, `docs-site/`, other sites, other repos.

## Steps

1. Build the three pages in style order. After each one, run `npm run design-study:build` and take shots of its library
   page at 1280 × 800 (the top and each frame) and at 390 × 844, with one browser at a time, closed after. Check the
   shots against the dossier's defining traits.
2. Checks, the end move, the closeout.

## Acceptance

- [ ] `/minimalism/library/`, `/brutalism/library/` and `/neo-brutalism/library/` show all twelve entries in their states
      and all five screens, every word from `library.ts`.
- [ ] The Switcher moves between library pages across all five styles that have one.
- [ ] `npm run check` exits 0; `npm run design-study:build` exits 0 with 188 pages; one `<h1>` per page; no horizontal
      overflow at 390 and 1440 px; text at 4.5:1 or more (3:1 for large text and control edges).

## Owner steps

- `node cli.ts design-study deploy` from the vps-deploy checkout.

## Owner decisions

- Asked 2026-12-02 (owner): "Act as a mockup library for each style".
- Controller's call (owner may overrule): Brutalism's controls stay browser defaults.

## Outcome (2026-12-04)

Done, Ready for deploy (`node cli.ts design-study deploy`). One commit, `d66057e`.

- **Pages.** `/minimalism/library/`, `/brutalism/library/` and `/neo-brutalism/library/`, each a `Library.astro` plus
  a route and the `library: true` flag. The fixture check finds every word of `library.ts` on each page, one `<h1>`,
  no duplicate ids and no untyped button.
- **Minimalism.** One column, no boxes; controls are underlines and text at one weight. The phone keeps a hairline.
- **Brutalism.** Controls are the browser's own; focus is an outline and pressed the visited colour. The frames are
  1px boxes headed by `landing.html`, `pricing.html`, `sign-in.html`, `settings.html` and `saved.html`, printed from a
  `data-file` attribute.
- **NeoBrutalism.** 3px outlines, zero-blur shadows, pressed controls move into the shadow; only badges rotate.
- **Checks.** `npm run check` exit 0. `npm run design-study:build` exit 0 with 188 pages. No horizontal overflow at
  390, 1280 and 1440 px and one `<h1>` on each page. A contrast probe over every text node found nothing under 4.5:1
  (3:1 large); its one hit on Minimalism is the hidden fallback text inside `<progress>`. The Switcher lists all five
  library pages. Shots are in the run's scratch folder, `ps32/`.

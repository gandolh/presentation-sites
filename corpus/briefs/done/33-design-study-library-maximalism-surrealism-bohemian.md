# Task 33: design-study, library pages for Maximalism, Surrealism and Bohemian

**Depends on:** brief 32.

**Builder:** Sonnet ([routing.md](../../routing.md)): three library pages built on a seam and a pattern that already
exist.

**Before you start:** run `brief-board guide`, then `brief-board show 33`.

## Context

As brief 32: the seam, the fixture `src/content/library.ts` and the pattern come from brief 31 (read its outcome and the
Swiss and Claymorphism pages). The research is
[research-design-study-library.md](../../wiki/research-design-study-library.md).
[Brief 29's](../done/29-design-study-mockup-library-and-new-styles-research.md) re-read found Maximalism, Surrealism and
Bohemian faithful, so there is no fix to carry.

## Decisions

All settled.

- **The same content, drawn three ways.** Each `Library.astro` renders the whole fixture in brief 31's order. Each theme
  draws it by its own dossier (`docs/styles/<slug>.md`):
  - **Maximalism**: the deep ground, two typefaces that never share a job, frames that tilt and overlap. The reading
    measure rule (64ch, 1.6) holds in the screens' text.
  - **Surrealism**: calm serif grammar, and the screens' photos seen through shapes (circle, arch, keyhole). Shadows
    fall upward. At most one element per screen escapes its frame, and no control does, so every control stays
    usable.
  - **Bohemian**: paper grain, arch silhouettes on the photos and the primary buttons, earth colours only (no blue,
    including focus rings: use the dossier's clay colour, measured at 3:1 against its ground).
- **States** use `data-demo-state` as brief 31 does. **Photos** use `ds-lib__photo` with each theme's treatment.

## Files you OWN

- `sites/design-study/src/themes/{maximalism,surrealism,bohemian}/` (`Library.astro` new, `theme.css`, `Shell.astro`
  only for the Library link's styling)
- `sites/design-study/src/pages/{maximalism,surrealism,bohemian}/library.astro` (new)
- `sites/design-study/src/content/styles.ts` (the three flags)
- the three dossiers' "How it's built here" sections, one line each
- `corpus/briefs/`, `corpus/log.md`, `corpus/wiki/status.md`

## Files you must NOT touch

- `src/content/library.ts`, `posts.ts`, `images.ts`, the seam, other themes, `docs-site/`, other sites, other repos.

## Steps

1. Build the three pages in style order. After each one, run `npm run design-study:build` and take shots of its library
   page at 1280 × 800 (the top and each frame) and at 390 × 844, with one browser at a time, closed after.
2. Checks, the end move, the closeout.

## Acceptance

- [ ] The three library pages show all twelve entries in their states and all five screens, every word from
      `library.ts`.
- [ ] `npm run check` exits 0; `npm run design-study:build` exits 0 with 191 pages; one `<h1>` per page; no horizontal
      overflow at 390 and 1440 px; text at 4.5:1 or more (3:1 for large text and control edges).

## Owner steps

- `node cli.ts design-study deploy` from the vps-deploy checkout.

## Owner decisions

- Asked 2026-12-02 (owner): "Act as a mockup library for each style".
- Controller's call (owner may overrule): in Surrealism, no control escapes its frame.

## Outcome (2026-12-04)

Done, Ready for deploy (`node cli.ts design-study deploy`). Three commits: `abd10ec`, `ac8df71`, `e76b910`.

- **Pages.** `/maximalism/library/`, `/surrealism/library/` and `/bohemian/library/`, each a `Library.astro`, a route and
  the `library: true` flag. The fixture check finds every word of `library.ts` on each page, one `<h1>`, no duplicate ids
  and no untyped button.
- **Maximalism.** Plum boxes with hard offset shadows that tilt under a degree and overlap; Playfair Display italic for
  headings, Archivo for controls; screen text holds 64ch and 1.6.
- **Surrealism.** Arch panels, photos through a circle, an arch or a keyhole, every shadow falls upward. The one escaping
  element is a decorative orb on the landing frame; no control leaves its frame. Focus is an ink ring.
- **Bohemian.** Paper grain, arches on photos, primary buttons and tabs, earth colours only. Focus is the clay ring
  (3.7:1 on the sand ground); filled buttons use a deeper clay (`#8f4425`) because white on `#b5623c` is 4.4:1.
- **Checks.** `npm run check` exit 0. `npm run design-study:build` exit 0 with 191 pages. No horizontal overflow at 390,
  1280 and 1440 px, one `<h1>` on each page, and a contrast probe over every text node found nothing under 4.5:1 (3:1
  large). Shots are in the run's scratch folder, `ps33/`.

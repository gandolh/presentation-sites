# Task 34: design-study, library pages for Ethereal, Skeuomorphism and Neumorphism, and Skeuomorphism's desk

**Depends on:** brief 33.

**Builder:** Opus ([routing.md](../../routing.md)): Skeuomorphism's fix changes the look of an existing theme.

**Before you start:** run `brief-board guide`, then `brief-board show 34`.

## Context

The seam, the fixture `src/content/library.ts` and the pattern come from brief 31 (read its outcome). The research is
[research-design-study-library.md](../../wiki/research-design-study-library.md). [Brief 29's](../done/29-design-study-mockup-library-and-new-styles-research.md)
re-read found a fix for Skeuomorphism.

Its dossier (`docs/styles/skeuomorphism.md`) says "Cards on a desk", with materials, stitching and gloss. The built
theme has a stitched leather header. The desk, though, is a flat grey ground, and the cards are plain off-white panels.
That is the card grid shared by five other styles, with one material on top. On a phone it reads as a warm
Neumorphism.

## Decisions

All settled.

- **Skeuomorphism's desk.** Controller's call (owner may overrule; the alternative is green baize):
  - the ground becomes a walnut desk, in CSS only: layered `repeating-linear-gradient` grain over a warm brown, plus a
    fine noise from an inline SVG `feTurbulence` data URI;
  - the cards become paper, an off-white with a fibre noise, a 1px lighter top edge and the dossier's raised shadow;
  - the pager becomes a physical toggle: two glossy buttons in a recessed track, with the hard 50% gloss cut;
  - the dossier's light stays top-left;
  - text keeps its contrast on the paper (measure it), and nothing sits on the wood but the cards and the header;
  - the dossier's "Layout and composition" line says "Cards on a walnut desk".
- **The same content, drawn three ways.** Each `Library.astro` renders the whole fixture in brief 31's order:
  - **Ethereal**: thin serif, bloom, soft washes. Its floor holds: no text paler than 4.9:1, and only decorative type
    glows. Focus is visible (a soft ring at 3:1 against its ground).
  - **Skeuomorphism**: the era's controls:
    - glossy buttons with the 50% cut;
    - a recessed text field;
    - a toggle switch with an ON/OFF label;
    - a slider with a metal knob;
    - grouped table rows for the settings screen;
    - letterpress text on light, engraved text on dark.
  - **Neumorphism**: the style's home. Raised controls push out of the surface and pressed ones press in. The theme's
    recorded departures hold: body text at 7.2:1 and a visible focus ring on every control. The disabled state is
    flat, with no shadow, and its text stays at 4.5:1.
- **States** use `data-demo-state` as brief 31 does. **Photos** use `ds-lib__photo` with each theme's treatment.

## Files you OWN

- `sites/design-study/src/themes/{ethereal,skeuomorphism,neumorphism}/` (`Library.astro` new, `theme.css`, and for
  Skeuomorphism its `Feed.astro` and `Shell.astro` as the desk needs)
- `sites/design-study/src/pages/{ethereal,skeuomorphism,neumorphism}/library.astro` (new)
- `sites/design-study/src/content/styles.ts` (the three flags)
- `docs/styles/skeuomorphism.md` (the desk) and the three dossiers' "How it's built here" lines
- `corpus/briefs/`, `corpus/log.md`, `corpus/wiki/status.md`

## Files you must NOT touch

- `src/content/library.ts`, `posts.ts`, `images.ts`, the seam, other themes, `docs-site/`, other sites, other repos.

## Steps

1. Skeuomorphism's desk first.
   - Take shots of `/skeuomorphism/` and one post at 1280 × 800, and the feed at 390 × 844, before and after (one
     browser, closed after).
   - Compare the after shots with `/neumorphism/` at 390 × 844. On the phone, the two must differ by more than colour.
2. The three library pages in style order, with the same shots of each library page.
3. Checks, the end move, the closeout.

## Acceptance

- [ ] Skeuomorphism's feed and posts sit on a walnut desk, with paper cards and the toggle pager. The dossier says so.
- [ ] The three library pages show all twelve entries in their states and all five screens, every word from
      `library.ts`.
- [ ] `npm run check` exits 0; `npm run design-study:build` exits 0 with 194 pages; one `<h1>` per page; no horizontal
      overflow at 390 and 1440 px; contrast as each theme's floor states.

## Owner steps

- `node cli.ts design-study deploy` from the vps-deploy checkout.

## Owner decisions

- Asked 2026-12-02 (owner): "Re-read and think more deeply."
- Controller's call (owner may overrule): a walnut desk, not green baize.

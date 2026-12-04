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

## Outcome (2026-12-04)

Done, Ready for deploy (`node cli.ts design-study deploy`). Four commits: `f123370` the desk, `629fc95` Ethereal,
`cacf53d` Skeuomorphism, `d4868d2` Neumorphism.

- **The desk.** Skeuomorphism's ground is walnut in CSS: four `repeating-linear-gradient` grain layers over `#5b3a21`, a
  fine `feTurbulence` noise and a warm top-left wash. `.sk-raised` became paper: `#f6f2e8` with a fibre noise, a lighter
  top edge, 3px corners and the dossier's raised shadow, so the feed cards, the article and the footer are paper. The
  pager is a track recessed into the desk with Newer and Older as glossy buttons with the 50% cut, and the page numbers
  engraved between them, the current one lit blue. On a phone the wood shows in the gutters and between the cards, and
  the paper's square corners, fibre and the leather header set it apart from Neumorphism's smooth 26px plastic. The
  dossier's layout line reads "Cards on a walnut desk". Shots: `ps34/desk-before/` and `ps34/desk-after/`.
- **Ethereal.** Every component and screen floats on a mist veil whose edge is its own glow; controls are pills of
  lavender wash, dissolving hairlines or plain text; hover and focus bloom, pressing tightens it, disabled loses it and
  takes a dashed hairline. The focus ring is `#8a76b0` (3.6:1 on mist). Photos feather to nothing at their edges. Only the
  landing's wordmark glows.
- **Skeuomorphism.** Paper cards on the desk (the title and section heads too), glossy buttons, tabs and badges with the
  50% cut, a recessed text field, an iOS switch printing ON and OFF from CSS, a slider with a brushed-metal knob, grouped
  table rows on the settings and sign-in screens, a navy alert-view dialog with engraved text, and each screen in a window
  with a brushed title bar.
- **Neumorphism.** Rest pushes out, hover pushes further, pressed and selected press in; fields, tracks and tab trays are
  pressed wells. Disabled is flat, with no shadow and a hairline in the dark tone, and its text holds 4.6:1.
- **Contrast fixes beyond the pages.** Measured against the pixels under the text, three theme colours missed their
  recorded floors, so the tokens changed and every page of the theme follows: Ethereal's quiet `#6f6880` → `#655e76`
  (4.83:1 on mist, about 4.5 over the washes; now 5.6 and 4.9 or more), Neumorphism's quiet `#656d82` → `#5f677c` (4.24
  → 4.64) and accent `#5b6b9c` → `#556491` (4.28 → 4.76). Skeuomorphism's quiet went `#6b6459` → `#615a50` because the
  fibre took the deks to 4.2, and the carousel counter on the photo well is `#1f1a15`. The dossiers' palette rows and
  "How it's built here" lines say so.
- **Checks.** `npm run check` exit 0. `npm run design-study:build` exit 0 with 194 pages. The fixture check finds every
  word of `library.ts` on each page, one `<h1>`, no duplicate ids and no untyped button. No horizontal overflow at 390,
  1280 and 1440. A pixel probe measured every text run against the pixels under it, disabled text included: Ethereal 4.9:1
  or more at 390, 1280 and 1440; Skeuomorphism and Neumorphism 4.5:1 or more at 1280 (the colour probe found nothing at
  all three widths). Shots are in the run's scratch folder, `ps34/`.
- **Left as found.** The feeds' disabled carousel and pager arrows keep their old recipes (Ethereal opacity 0.25 at
  1.4:1, Neumorphism's pressed `--nu-dark`, Skeuomorphism's 0.45 opacity); disabled controls are outside WCAG's floor and
  the brief's floors are the library's. Bohemian's Shell prints "indexLibrary" without a space. The design-study docs
  site keeps its older copies of the dossiers.

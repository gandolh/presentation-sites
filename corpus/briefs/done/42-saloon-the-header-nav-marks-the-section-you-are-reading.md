# Task 42: saloon, the header nav marks the section you are reading

**Depends on:** nothing (briefs 25 and 26 are built; this one edits the header nav they already restyled).

**Builder:** Sonnet ([routing.md](../../routing.md)): one component, one small script and one test.

**Before you start:** run `brief-board guide`.

## Why

The critique pass of brief 26 found that the header nav never shows where you are on the one-page site. It was a feature,
outside that brief's fence, so it was not built. The board asked the owner whether the nav should mark the section you
are reading. The owner, 2026-12-11: "yes".

## What is there today (read 2026-12-11)

- `sites/saloon/src/components/Nav.astro` renders five links in `.site-header__nav`: `#despre`, `#servicii`, `#galerie`,
  `#intrebari`, `#contact`. The list is the `links` array at the top of the file. The nav is hidden under 900 px
  (`@media (max-width: 900px)`); the phone menu (`MobileMenu.tsx`) is a separate component and is not part of this brief.
- The targets, in page order (`src/pages/index.astro`): `#acasa` (the hero, which has no nav link; the wordmark links to
  it), then `#servicii` (the menu card inside the hero, `Services.astro`), `#despre`, `#igiena`, `#galerie`, `#loialitate`,
  `#intrebari`, `#programari`, `#contact`. Four of the nine have no nav link: they never mark anything.
- The link's hover style is `color: var(--color-on-surface)` on a `--color-surface-container` pill, fading over
  `--dur-quick` (`Nav.astro`, `.site-header__nav a:hover`). Brief 26 made `--dur-quick` `0s` under
  `prefers-reduced-motion: reduce` (`global.css`).
- `html` has `scroll-padding-top: 5.25rem` (5rem under 900 px), the header's reserve, and `scroll-behavior: smooth` only
  under `no-preference` (`global.css`).
- No `aria-current` exists in the saloon site yet.

## Decisions

All settled. None is open.

- **The owner's:** the nav marks the section you are reading. The well-known pattern: an `IntersectionObserver` over the
  link targets, and `aria-current` on the active link.
- **The attribute:** `aria-current="true"` on the active link, removed from the others. (tavi's chapter nav in this repo
  uses the same value; `location` would also be valid, but one value keeps the estate's pattern.) At most one link has it
  at a time.
- **The look is the hover look, reused.** The active link takes exactly the hover rules: `--color-on-surface` text on the
  `--color-surface-container` pill. The selector is `.site-header__nav a[aria-current="true"]` next to `a:hover`, with no
  new token, colour or shape. That keeps the brief-26 fence (no new look) and its contrast: those colours are already
  measured in the hover state.
- **Reduced motion:** the mark is not a motion. It switches by the same `background-color` and `color` transition as hover,
  which is instant under reduced motion because the durations are `0s`. The script adds no scrolling and no animation, and
  must not call `scrollIntoView` or change `scroll-behavior`.
- **Which section is active.** An observation band: `rootMargin: "-84px 0px -60% 0px"` (the header's 5.25 rem reserve at
  the top, the lower 60 % of the viewport cut off), threshold `0`. Observe the elements the five links point to. Keep the
  set of targets that intersect the band; the active link is the last one of them in page order. If the set is empty
  nothing is marked: the top of the page above the menu card, and the gaps between sections, mark nothing.
- **The two edges:** (1) at the bottom of the page (`scrollY + innerHeight >= scrollHeight - 2`), `#contact` is marked, because
  a short last section may never reach the band; (2) the menu card `#servicii` sits inside the hero, so it is marked
  while the card is in the band and not otherwise.
- **Where the code lives:** a small `<script>` in `Nav.astro` (Astro bundles it as a module; no new file, no dependency).
  It reads the links from the DOM (`.site-header__nav a[href^="#"]`), so the `links` array stays the one list.
- **No JavaScript, or no `IntersectionObserver`:** nothing is marked and the nav is as today.
- **A click** needs no handler: the target scrolls under the band and the observer marks it. Do not set the attribute from
  the click.
- **The phone menu** (`MobileMenu.tsx`) and the other sites are untouched.

## Files you OWN

- `sites/saloon/src/components/Nav.astro`
- `sites/saloon/DESIGN.md` (Interaction & Motion: one line for the nav's current-section mark)
- `e2e/saloon.spec.ts`
- corpus: `wiki/status.md`, `log.md`

## Files you must NOT touch

- `sites/saloon/src/styles/global.css` unless the mark cannot be done in `Nav.astro`'s own styles (then say why in the Outcome)
- `MobileMenu.tsx`, `ui/Drawer.tsx`, the section components, copy in `src/content/*`
- other sites, `churchix/`, `sites/saloon/marketing/`

## Steps

1. Add the script and the `[aria-current="true"]` rule to `Nav.astro` as decided.
2. **Test** in `e2e/saloon.spec.ts`, at 1280 × 800, in Chromium, once with motion allowed and once under reduced motion:
   - at the top of the page no nav link has `aria-current`;
   - after `#galerie` is scrolled to the top (`scrollIntoViewIfNeeded` is not enough: scroll its top to the header line), the
     `Galerie` link, and only it, has `aria-current="true"`; the same for `#intrebari` and for `#despre`;
   - scrolled to the bottom, `Contact` is marked;
   - clicking `Servicii` ends with `Servicii` marked;
   - with JavaScript disabled no link has the attribute and the nav still renders.
3. The existing state test (the contrast of every state, brief 25) must still pass. Add the marked link to its list of
   states if it enumerates states by hand; otherwise the hover rule it already measures is the same rule.
4. `DESIGN.md`: the one line.
5. Shots at 1280 × 800: the nav with `Galerie` marked and with nothing marked (top of the page).
6. Record: Outcome, a status line, a log entry.

## Acceptance

- [ ] While a section with a nav link is in the reading band, its link has `aria-current="true"` and the hover look; no other
      link has the attribute. At the top of the page none has it; at the bottom `Contact` has it.
- [ ] Under `prefers-reduced-motion: reduce` the mark works and nothing animates; the script does not scroll.
- [ ] The marked link's text and pill pass the contrast spec's thresholds (the hover pair).
- [ ] No new token, colour, copy or section; the phone menu is unchanged.
- [ ] `npm run check` exits 0. `SITES=saloon npx playwright test -c e2e` passes, the Floor specs and the new tests with it.
      `bash corpus/lint.sh` passes.

## Outcome (2026-12-11)

Built in 849ed1d, Ready for deploy, as decided, with one rule added. On a window taller than about 870 px the menu card
(346 px from the top) already reaches the band at scroll 0, so the band rule alone marked `Servicii` at the top of the
page, against the acceptance. The top is now an edge like the bottom: within 2 px of it nothing is marked.

The edges need a scroll listener beside the observer; it only compares the edge it is at and re-marks when that changes.
Tests (`e2e/saloon.spec.ts`): the marks with motion and under reduced motion, the hover colours on the marked link, the
bottom, a click, a 1920 × 1080 window and a page without JavaScript; three of the four failed on the old nav. The state
test's `header nav` rows measure the same rule, so it has no new row. `npm run check` exits 0 and the saloon's whole
suite passes.

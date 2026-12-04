# Task 35: design-study, library pages for the glass trio, Liquid Glass and Spatial UI rebuilt, the library required

**Depends on:** brief 34.

**Builder:** Opus ([routing.md](../../routing.md)): two existing themes get a new structure, and Liquid Glass's
refraction moves onto the chrome.

**Before you start:** run `brief-board guide`, then `brief-board show 35`.

## Context

The seam, the fixture `src/content/library.ts` and the pattern come from brief 31 (read its outcome). The research is
[research-design-study-library.md](../../wiki/research-design-study-library.md). [Brief 29's](../done/29-design-study-mockup-library-and-new-styles-research.md)
re-read found the glass trio the weakest part of the study:

- Glassmorphism, Liquid Glass and Spatial UI are all Inter on a dark ground, and all three use the same centred header
  card and the same `minmax(19rem, 1fr)` card grid (21rem in Spatial). On a phone, Glassmorphism and Liquid Glass look
  nearly the same.
- **Liquid Glass's** chrome is a frosted blur (`--lg-frost: blur(28px) saturate(180%)` in `theme.css`). That is
  Glassmorphism. The `feDisplacementMap` refraction lives only on the photo inside `Carousel.tsx`.
  - Apple describes the material as translucent, one that "reflects and refracts its surroundings", with controls as "a
    distinct functional layer that sits above apps". Its tab bars "shrink to bring focus to the content" on scroll
    ([Apple newsroom, 2025-06-09](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/)).
  - The dossier's own traits ask for refraction strongest at the edges, specular highlights that track scroll, edge
    lensing with dispersion, morphing chrome and concentric radii.
- **Spatial UI** is a page of cards. visionOS arranges one window, with ornaments (a tab bar, a toolbar) floating off
  its edges.
- **Glassmorphism** is the canonical 2020 card grid and keeps it. Once the other two move, it is the only dark frosted
  card grid in the study.

## Decisions

All settled. Controller's calls (owner may overrule) on both rebuilds; the alternative is to keep today's layouts and
fix only the surfaces.

**Liquid Glass, rebuilt.**

- **Ground.** Light and photo-forward. A pale cool ground (`#eef1f6`, light scheme). The feed is a single column of
  photos edge to edge within a 44rem measure, each with its title and dek on the ground below it. No frosted card
  around them: in Apple's model, glass is for controls and content is content.
- **Chrome.** Two floating capsules, and nothing else is glass.
  - **The top toolbar** holds the wordmark, "Library" and "All N styles". Its height is 3.25rem and its radius half
    that.
  - **The bottom tab bar** holds the pager on the feed and the carousel's dots on a post. It floats 1rem above the
    neutral Switcher (`inset-block-end: calc(3rem + 1rem)`) and shrinks from full width to a compact capsule as the page
    scrolls down, then grows back on scroll up. Use a scroll-driven animation, with a small script fallback where
    `animation-timeline` is unsupported (the dossier's existing rAF scroll listener).
  - The header card goes.
- **The lens.** The capsules refract what scrolls under them.
  - An inline SVG filter (`feTurbulence` at low frequency into `feDisplacementMap`, strongest at the edges through a
    radial mask, and a 1 to 2 px hue split for the rim's dispersion) applied as `backdrop-filter: url(#lg-lens)`.
  - The plain `blur(12px) saturate(180%)` is the default on every engine. The lens is opt-in: a small script sets
    `.lg-lens` on the root only where `CSS.supports("backdrop-filter", "url(#lg-lens)")` is true, and only that class
    switches to the url filter.
  - If an engine sets the class but draws nothing, the capsule's opaque tint floor still holds the text's contrast.
  - Check Chromium (the lens draws) and Firefox (the blur stays). Record Safari as untested here (no Apple device).
    Write all three into the dossier's "How it's built here".
- **Specular highlight.** The existing `--lg-sweep` now moves across the two capsules, not the photo. The photo keeps a
  plain, untouched rendering: a refraction on content would contradict Apple's model.
- **Morphing and radii.** The selected pager dot stretches into a capsule, as today. Nested radii are concentric (inner
  radius = outer minus padding).
- **Type.** Inter stays, as the stand-in for SF.
- **Contrast.** Text on a capsule keeps 4.5:1 over the lightest and the darkest photo under it. Use an opaque tint
  floor, as Glassmorphism does, and record it in the dossier.

**Spatial UI, rebuilt.**

- **The window.** The feed sits inside one window at the resting level of the existing depth ladder, max 60rem,
  centred, holding the posts as a two-column list (photo left, title and dek right). The post page is the same window
  with the 3D carousel and the body. The header card goes.
- **The tab-bar ornament.** A vertical capsule at the lifted level, floating 1rem off the window's leading edge,
  vertically centred, holding "Feed", "Library" and "All N styles" as icon-and-label buttons at least 2.75rem tall. At
  48rem or narrower it moves under the window as a horizontal ornament, above the Switcher.
- **The toolbar ornament.** A horizontal capsule at the lifted level, centred under the window's bottom edge and
  overlapping it by half its height, holding the pager.
- **The room.** The dim room gradient stays. Hover lifts toward the viewer, as the dossier says. The depth ladder stays
  at three levels.
- The dossier's layout section describes the window and the two ornaments.

**The library pages.** Each `Library.astro` renders the whole fixture in brief 31's order, in its theme's rules.
- In Liquid Glass, the controls are the glass: buttons are capsules, the switch thumb is a glass lozenge, and the
  slider's thumb lenses the track.
- In Spatial, the screens sit in windows, with their nav as ornaments.
- In Glassmorphism, the screens are frosted panes over the orbs.
- **States** use `data-demo-state`; **photos** use `ds-lib__photo`.

**The library becomes required.** With these three flagged, every style has a library page.
- Remove the `library` flag from `styles.ts` and its type.
- `check-routes.mjs` requires `Library.astro` and `library.astro` for every style.
- The Switcher drops the fallback to a feed.
- Every Shell shows its Library link unconditionally.

## Files you OWN

- `sites/design-study/src/themes/{glassmorphism,liquid-glass,spatial}/` (all files, including `Carousel.tsx` and
  `PostCarousel.astro` where the rebuild needs them)
- `sites/design-study/src/pages/{glassmorphism,liquid-glass,spatial}/library.astro` (new)
- `sites/design-study/src/content/styles.ts`, `scripts/check-routes.mjs`, `src/components/Switcher.astro` (the flag's
  removal only), every `src/themes/*/Shell.astro` (the Library link's condition only)
- `docs/styles/liquid-glass.md`, `docs/styles/spatial.md`, and the glassmorphism dossier's "How it's built here" line
- `corpus/briefs/`, `corpus/log.md`, `corpus/wiki/status.md`

## Files you must NOT touch

- `src/content/library.ts`, `posts.ts`, `images.ts`, `base.css`, other themes' `Feed`, `Post`, `Library` and
  `theme.css`, `docs-site/`, other sites, other repos.

## Steps

1. Take shots of today's `/glassmorphism/`, `/liquid-glass/` and `/spatial/` feeds and one post each, at 1280 × 800
   and 390 × 844 (one browser at a time, closed after).
2. Rebuild Liquid Glass, then Spatial. Take the same shots after each. At 390 px, all three must differ by more than
   colour: put the three phone shots side by side in one image and look at it.
3. The three library pages. Take shots of each at 1280 × 800 (the top and each frame) and 390 × 844.
4. The flag's removal and the required library.
5. Checks, the end move, the closeout.

## Acceptance

- [ ] Liquid Glass is light, its only glass is the two capsules, the capsules lens their backdrop in Chromium and blur
      it in Firefox, and the tab bar shrinks on scroll.
- [ ] Spatial's feed is one window with a tab-bar ornament and a toolbar ornament; on a phone the tab bar sits under the
      window.
- [ ] The two dossiers describe what was built, including Liquid Glass's browser support.
- [ ] All fourteen styles have a library page. check-routes requires it of every style, and no `library` flag is left.
- [ ] `npm run check` exits 0; `npm run design-study:build` exits 0 with 197 pages; one `<h1>` per page; no horizontal
      overflow at 390 and 1440 px; text at 4.5:1 or more on the capsules over any photo.

## Owner steps

- `node cli.ts design-study deploy` from the vps-deploy checkout.

## Owner decisions

- Asked 2026-12-02 (owner): "Re-read and think more deeply."
- Controller's calls (owner may overrule):
  - Liquid Glass rebuilt light with floating chrome;
  - Spatial rebuilt as one window with ornaments;
  - Glassmorphism kept as the card grid.

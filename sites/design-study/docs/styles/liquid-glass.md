---
summary: Liquid Glass — refraction rather than blur, glass only on the controls (two floating capsules over a light, photo-forward page), the backdrop lens built from feTurbulence and feDisplacementMap, its browser support (Chromium lenses, Firefox blurs, Safari untested), and the opaque tint floor that holds the capsules' contrast.
updated: 2026-12-04
---

# Liquid Glass

**Apple, WWDC 2025.** The design language introduced across iOS 26, iPadOS,
macOS Tahoe and visionOS. The first system-wide Apple redesign since iOS 7
retired [skeuomorphism](skeuomorphism.md).

## The idea, stated precisely

| | |
|---|---|
| Glassmorphism | blur + translucency + a hairline |
| **Liquid Glass** | **refraction + specular highlight + edge lensing, all responding in real time to motion** |

Refraction is the load-bearing difference. A blur says *there is something
behind this*; a displacement says *this is a physical object with a thickness*.
Everything else — the capsules, the morphing chrome, the concentric radii —
follows from treating the panel as a lens rather than a filter.

The second half of the idea is *where* the glass goes. Apple describes the
material as one that "reflects and refracts its surroundings", and the controls
as "a distinct functional layer that sits above apps"
([Apple newsroom, 2025-06-09](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/)).
Glass is for controls; content stays content. A glass card around a photo is
Glassmorphism with a new name.

## Defining traits

- **Refraction.** Content behind the panel is displaced, not just blurred, and
  the displacement is strongest at the edges.
- **Specular highlights that track motion.** On device, tilt. On the web there
  is no tilt, so the honest analogue is **scroll** — same causal story (the
  light stays put, the glass moves).
- **Edge lensing with chromatic dispersion.** A slight hue split at the rim.
  This is what stops a glass effect reading as a plain blur.
- **Morphing chrome.** Controls change shape rather than colour — a dot
  stretches into a capsule when selected, and the tab bar shrinks to bring
  focus to the content as the page scrolls.
- **Concentric radii.** Inner radius = outer radius − padding, so nested
  corners stay parallel instead of drifting.

## Layout and composition

**A light page of photos under two floating capsules.** Nothing else is glass.

- **The ground** is a pale cool grey. The feed is one column, 44rem at most:
  each photo runs edge to edge across the column, with its title, dek and byline
  on the ground below it. The post page is the same column, photo first.
- **The top toolbar** is a capsule 3.25rem tall (radius 1.625rem), fixed 1rem
  from the top. It holds the wordmark, Library and All 14 styles.
- **The bottom tab bar** is a capsule of the same height, floating 1rem above
  the switcher. On the feed it holds the pager; on a post it holds the
  carousel's arrows and dots. It is full column width at the top of the page
  and shrinks to a compact capsule over the first 12rem of scroll (19rem wide
  on the feed, 11rem on a post), growing back as the page returns to the top.
- **Concentric radii.** Items inside a capsule are 2.5rem tall with a 1.25rem
  radius: the capsule's 1.625rem radius minus its 0.375rem padding.
- **Morphing.** The selected carousel dot stretches from 7px to a 20px capsule,
  and the current page grows from a 2.5rem circle into a 3.5rem ink capsule.

## Palette

Light, so the photos carry the colour and the glass reads as a material over
them.

| Role | Value |
|---|---|
| Ground | `#eef1f6` |
| Ink | `#10131a` (16.4:1 on the ground) |
| Quiet | `#4f5869` (6.3:1 on the ground) |
| Blue | `#0a5bc0` (5.7:1 on the ground, 6.4:1 under white text) |
| Hairline | `rgb(16 19 26 / 0.12)` |
| Capsule tint floor | `rgb(248 250 253 / 0.62)` |

## Typography

SF Pro, with Inter as the substitute. 700 for headings at −0.04em tracking;
body 17px/1.62 at −0.011em. Apple's optical-size behaviour means display type
tracks much tighter than body — the two tracking values are not decorative.

## Image treatment

**None, on purpose.** The photos render plain: no filter, no fringe, no
highlight, only a 1.25rem radius. A refraction on content would contradict
Apple's model, where the lens belongs to the controls above it. Every effect
lives on the two capsules.

**The lens.** One inline SVG filter in `Shell.astro`, applied to the capsules
as a backdrop filter:

```html
<filter id="lg-lens" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
  <!-- a low-frequency noise field, made opaque -->
  <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="7" result="noise"/>
  <feColorMatrix in="noise" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0 1" result="field"/>
  <!-- a radial mask: black in the middle, white at the rim -->
  <feImage href="data:image/svg+xml,…radialGradient…" preserveAspectRatio="none" result="edge"/>
  <!-- 0.5 + mask × (noise − 0.5): no displacement in the middle, full at the rim -->
  <feComposite in="field" in2="edge" operator="arithmetic" k1="1" k2="0" k3="-0.5" k4="0.5" result="warp"/>
  <!-- green and blue bend by 60, red by 67: a 1–2px hue split where the bend is strongest -->
  <feDisplacementMap in="SourceGraphic" in2="warp" scale="60" xChannelSelector="R" yChannelSelector="G" result="bent"/>
  <feDisplacementMap in="SourceGraphic" in2="warp" scale="67" xChannelSelector="R" yChannelSelector="G" result="bent-red"/>
  <!-- keep red from one, green and blue from the other, add them, saturate -->
  …
  <feColorMatrix in="split" type="saturate" values="1.8"/>
</filter>
```

```css
/* every engine: a plain frost */
.capsule { backdrop-filter: blur(12px) saturate(180%); }
/* only where a script found url() support: the lens */
.lg-lens .capsule { backdrop-filter: url("#lg-lens"); }
```

The dispersion falls out of the mask: the two displacement scales differ by 7,
so the red channel parts from green and blue only where the mask lets the
noise through, which is at the rim. The middle of a capsule shows the backdrop
unbent and unblurred: clear glass, not frost.

**The specular highlight** is the old `--lg-sweep` band, now a background layer
on both capsules. `--lg-sweep` is a registered `<number>` animated from 0 to 1
by a scroll-driven animation on the root scroller, so the light stays put and
the band crosses the glass as the page moves under it.

**For generating images in this style:** a bright, airy scene seen through
clear optical glass; refraction bending what sits behind a rounded capsule;
a thin chromatic fringe at the rim; a soft specular streak; light grey and
white ground; photographic content with natural colour; no frost, no heavy
blur.

## Prompt descriptors

`clear optical glass` · `floating capsule controls` · `refraction bending the
background` · `chromatic fringe at the rim` · `specular streak highlight` ·
`light airy ground` · `photo-forward` · `concentric rounded corners` ·
`content under glass, not glass around content`

## Accessibility

1. **The capsules float over body copy.** That is the layout Apple ships, so
   the text on a capsule needs a floor that no backdrop can break: an opaque
   tint, `rgb(248 250 253 / 0.62)`, painted over whatever the lens or the blur
   produces. Neither a displacement nor a blur can make a pixel darker than
   black or lighter than white, so the floor's worst cases are pure black
   (the tint alone gives `#9a9b9d`, ink at 6.7:1) and pure white (ink at
   18:1). Measured on the pixels, with the lens on, scrolling every photo of
   the three feed pages (at 1280 and 390 px) and two posts under both
   capsules: every enabled label holds 7.1:1 or more (the lowest pixel read
   7.18:1) over backdrops from near-black to near-white. A disabled arrow sits at 40% opacity and reads about 2:1, which
   WCAG exempts.
2. **The travelling highlight and the shrinking tab bar are motion.** Both are
   tied to scroll rather than running on their own, and
   `prefers-reduced-motion` switches both animations off: the highlight rests
   mid-capsule and the tab bar stays full width.

Cost is real: an SVG backdrop filter re-renders whatever passes under the
capsule on every scrolled frame. Two capsules are the budget; nothing else on
the page is glass.

## Browser support

| Engine | What the capsules do |
|---|---|
| Chromium | Lens. `CSS.supports("backdrop-filter", "url(#lg-lens)")` is true, the script adds `.lg-lens`, and the capsules refract (checked in Chrome 156: the capsule pixels differ from the blurred version, and the hue split shows at the rim). |
| Firefox | Blur. The script skips Gecko outright (`CSS.supports("-moz-appearance", "none")`), because `CSS.supports` alone may report the url() value as supported where it does not draw, so the default `blur(12px) saturate(180%)` stays. Not run here: no Firefox on the build machine. |
| Safari | Untested (no Apple device). If it reports url() support, it takes the lens; if it then draws nothing, the tint floor still holds the text. |

The scroll-driven animations (`animation-timeline: scroll(root)`) run where
`@supports (animation-timeline: scroll())` passes; elsewhere a small rAF-throttled
scroll listener in `Shell.astro` sets `--lg-sweep` and `--lg-shrink` on the root
instead.

## How it's built here

`src/themes/liquid-glass/` uses the shared carousel island. `Shell.astro` holds
the lens filter, the toolbar and the script that sets `.lg-lens` and, without
scroll-driven animations, drives the two custom properties. `theme.css` draws
both capsules from one rule (`.lg-bar`, the pager and a post's carousel
controls, which become the fixed tab bar), and the tab bar's width is
`full − (full − compact) × --lg-shrink`.

The library page (`src/themes/liquid-glass/Library.astro`) makes the controls
the glass. Buttons are capsules: clear glass with a bright rim and a soft drop
shadow, primary tinted blue, and pressing swells the capsule and clears it, the
way iOS 26 controls flex under a finger. The switch thumb is a glass lozenge
that grows and turns clear while pressed. The slider's thumb lenses the track:
inside the lozenge the 4px track shows as a 6px band with a red and a cyan
fringe. The segmented control's selection is a white lozenge on a grey track.
The screens are opaque white content surfaces; on them the landing's nav is a
glass toolbar capsule and the reading list's bottom bar floats as a glass tab
bar over the list.

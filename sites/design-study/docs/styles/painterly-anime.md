---
summary: Painterly Anime — hand-painted animation background art as an interface (poster-colour skies, flat meadow greens, paper, a rounded Japanese sans), with the SVG paint-and-deckle image recipe and prompt descriptors that name no studio or artist.
updated: 2026-12-05
---

# Painterly Anime

**Animation backgrounds, 1980s — ongoing.** Inspired by Studio Ghibli's
background art, above all Kazuo Oga's. Oga was art director on *My Neighbor
Totoro* (1988) and *Princess Mononoke* (1997)
([Wikipedia](https://en.wikipedia.org/wiki/Kazuo_Oga)). He paints in Nicker
poster colour, with about 21 colours, on wet paper for the gradations, loosely
and impressionistically
([Animation Obsessive](https://animationobsessive.substack.com/p/what-kazuo-oga-thinks-about-when),
2022-11-21).

## The idea

Hand-painted animation background art as an interface. The world is painted:
sky, cloud, meadow and paper. The interface sits in it quietly, in calm
rounded type, and never competes with the landscape. The style came back in
March 2025, when a flood of AI images "in the style of" the studio started an
argument about copying an artist's style. This study borrows the painting
technique and leaves out everything that belongs to the films: no characters,
logos, titles, frames or recognisable scenes.

## Defining traits

- **Skies as soft vertical gradients** with heaped cumulus: the sky is darkest
  at the top and pales towards the horizon.
- **Greenery in two or three flat greens.** A meadow is a band of one green
  over a band of another, not a texture.
- **Shapes painted, not outlined.** A cloud is a mass of colour with a shaded
  underside, never a line drawing.
- **Edges that wobble slightly.** Nothing is cut with a ruler: photo frames,
  control edges and quote blocks all deckle a little.
- **Paper texture under everything.**
- **Calm, rounded type.**
- **No gloss, no glass, no hard shadow.**

## Palette

| Role | Value | Contrast and use |
|---|---|---|
| Sky, top | `#6fa8d6` | the top of the sky band |
| Sky, middle | `#9cc7e3` | |
| Sky, low | `#cfe6ef` | the horizon; the cloud shade; hover fills |
| Cloud | `#fbf8ef` | clouds, panels, control bodies |
| Meadow | `#6f9a4a` | decoration only (2.86:1 on paper) |
| Meadow, deep | `#3f6b35` | links and focus: 5.43:1 on paper; white on it 6.13:1 |
| Paper | `#f4efe2` | the ground under the content |
| Ink | `#2e3a2f` | text: 10.38:1 on paper |
| Sky ink | `#1f3a5a` | the wordmark: 4.55:1 on sky top (large text only), 6.46:1 on sky middle, 10.92:1 on cloud |
| Quiet | `#5a6b5c` | secondary text: 4.95:1 on paper |
| Roof red | `#b5523b` | 4.32:1 on paper: large text, badges and control edges only |

The palette works like a poster-colour box: a few mixed tones, laid flat. Blue
and green carry the page; roof red is the one warm note, used sparingly.

## Typography

M PLUS Rounded 1c, a Japanese rounded gothic (OFL-1.1), at 400 and 700. Body
18px with a line height of 1.7; headings at 700. Only the latin and latin-ext
subsets load, because latin-ext carries ș, ț and ă. Kiwi Maru, Klee One and
Zen Maru Gothic were rejected because they lack those letters. The wordmark is
set large in sky ink on the sky; metadata is small, bold, tracked uppercase in
meadow deep.

## Surface and depth

Flat. Depth comes from the landscape, as in a painted background: sky behind
the clouds, two meadows in front of the hills, paper in front of everything.
Panels are cloud colour on paper with a faint 1px edge, and their corners are
uneven (`22px 28px 20px 26px / 26px 20px 28px 22px`) rather than shadowed. The
paper itself is a faint `feTurbulence` grain multiplied into the page colour.

## Layout and composition

The Shell opens with a sky band: the gradient, four cumulus heaps and two
meadow bands along its bottom edge, ending in a wobbling paper edge. The
wordmark sits in the sky's middle. The navigation sits on a small cloud,
because sky ink on the sky top is only safe for large text.

The feed is one column of wide entries: the photo left at 4:5, the text right,
both on one last baseline, stacking under 48rem. Each entry carries one small
landscape motif cycling by `:nth-child`: a grass tuft, a pebble path or a
telegraph pole and its wire. These are generic landscape elements: no animal,
spirit, vehicle or building from any film. A post shows the carousel first, in
the same painted frame, with the body on paper in a 38rem measure.

## Motion

The cloud drift only: the cloud layer moves sideways 2% over 60 s and back.
Under `prefers-reduced-motion: reduce` it stays still.

## Image treatment

**The reusable recipe.** The photograph is repainted, not filtered: it is
displaced by low-frequency turbulence so its edges wobble, softened, and
posterised on luminance only so the colour comes in flat washes. Posterising
each channel on its own bands the hues into stripes, so only luminance is
stepped, then blended back under the original hue. A fine bristle pass and a
deckled frame finish it.

```html
<svg width="0" height="0" aria-hidden="true">
  <filter id="pa-paint" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="noise" />
    <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G" result="wobble" />
    <feGaussianBlur in="wobble" stdDeviation="0.8" result="soft" />
    <feColorMatrix in="soft" type="matrix" result="luma"
      values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0" />
    <feComponentTransfer in="luma" result="steps">
      <feFuncR type="discrete" tableValues="0.14 0.30 0.46 0.62 0.78 0.92" />
      <feFuncG type="discrete" tableValues="0.14 0.30 0.46 0.62 0.78 0.92" />
      <feFuncB type="discrete" tableValues="0.14 0.30 0.46 0.62 0.78 0.92" />
    </feComponentTransfer>
    <feBlend in="steps" in2="soft" mode="luminosity" result="poster" />
    <feColorMatrix in="poster" type="saturate" values="1.12" result="painted" />
    <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="1" result="bristle" />
    <feDisplacementMap in="painted" in2="bristle" scale="2.5" xChannelSelector="R" yChannelSelector="B" />
  </filter>
  <filter id="pa-deckle">
    <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" result="noise" />
    <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G" />
  </filter>
</svg>
```

```css
.image   { filter: url(#pa-paint); }
.frame   { filter: url(#pa-deckle); border-radius: 6px; }
.slide::after {                      /* paper grain */
  background-image: url("data:image/svg+xml,…feTurbulence…");
  mix-blend-mode: multiply;
  opacity: 0.35;
}
```

The clouds use the same idea at a larger scale: SVG ellipses through
`feTurbulence` (fractalNoise, 0.012, 4 octaves), `feDisplacementMap` at 70 and
`feGaussianBlur` at 2.5, a sky-low shade layer under a cloud layer.

**For generating images in this style:** a landscape painted in gouache-like
poster colour on paper; a late-morning sky in soft vertical gradation with
heaped cumulus; meadows in two or three layered greens; foliage loose and
impressionistic; flat painted shapes with soft, slightly wobbling edges; no
characters and no text.

## Prompt descriptors

Describe the painting; never name the studio or an artist. "In the style of"
prompts are what the 2025 dispute was about.

`hand-painted animation background` · `poster colour on paper` · `soft cumulus
clouds` · `layered meadow greens` · `late-morning light` · `loose
impressionistic foliage` · `no characters, no text` · `flat painted shapes` ·
`4:5`

## Accessibility

- **Contrast.** The table above holds: every text pair clears 4.5:1 except sky
  ink on sky top (4.55:1, kept to the large wordmark) and roof red on paper
  (4.32:1, kept to large text, badges and control edges). Meadow is decoration
  only.
- **Decoration** (the clouds, the meadow, the entry motifs, the filter
  definitions) is `aria-hidden` or drawn in CSS.
- **Motion.** The drift stops under reduced motion.
- **Photos.** The posterised photos are decorative treatments of images that
  keep their alt text.
- **Controls.** The deckle wobbles control edges only, never their labels:
  each painted control draws its body in a `::before` behind the text. Focus
  is a 3px meadow-deep ring offset by 3px.

## Nearest neighbours

- [Bohemian](bohemian.md): warm paper and a serif, but no blue anywhere.
- [Ethereal](ethereal.md): soft, but pale and without texture.

## How it's built here

`src/themes/painterly-anime/`. The Shell holds the four SVG filters once, in a
hidden inline `<svg>` (`#pa-cloud`, `#pa-paint`, `#pa-deckle` and
`#pa-deckle-light`, the deckle at scale 2 for control edges), then the sky band.
The feed's motifs are CSS background SVGs on the text column's `::before`. The
carousel's viewport takes `#pa-deckle` and each slide the paper grain.

The library page (`src/themes/painterly-anime/Library.astro`) paints its
controls as flat shapes with a 2px ink outline and uneven corners, the
light deckle on the body behind the label. Primary buttons are meadow deep with
paper text, the phone frame's app bar is a strip of sky, and the photos take
`#pa-paint` and `#pa-deckle` together.

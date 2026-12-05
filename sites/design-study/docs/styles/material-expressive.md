---
summary: Material 3 Expressive — Google's 2025 refresh as a style: a tonal scheme of flat containers, photos cut into a shape set (cookie, clover, pill, soft square), one overshooting spring for every transition, a pressed button that morphs its corners, Google Sans Flex with the roundness axis, and a floating toolbar.
updated: 2026-12-05
---

# Material 3 Expressive

**Google, 2025.** Announced on 2025-05-13 for Android and Wear OS: a
refresh of Material 3 whose three headline words were springy motion, shape
morphing and emphasised type.
Google Sans Flex, the face behind it, was released as open source on
2025-11-18.

## The idea

Colour, shape and motion carry the hierarchy. Where Material 3 was calm and
even, Expressive turns every dial up a notch: bigger and bolder headings, tonal
containers in more than one hue, shapes beyond the rounded rectangle, and
motion that overshoots and settles like a spring. It is still a system: the
colours are roles from one tonal scheme, and the shapes come from a fixed set.

## Defining traits

- **Tonal colour, flat fills.** Containers in tints of the primary and
  tertiary hues, with no shadow and no gradient. The role names
  (`primary container`, `on primary container`) carry the contrast.
- **The shape set.** Photos and accents are cut into shapes beyond the
  rectangle: a 12-point scallop ("cookie"), a four-leaf clover, a pill and a
  soft-cornered square, cycling through the feed.
- **Shapes that morph.** A pressed button's corners go from fully round to
  12px, on the spring.
- **Springy motion.** One overshoot curve drives every transition.
- **Emphasised type.** Display sizes at 700, rounder letterforms in headings.
- **A floating toolbar.** The main navigation is a pill that floats above the
  content, not a bar fixed to an edge.

## Palette

A tonal scheme from one purple primary (measured 2026-12-04):

| Role | Value | Contrast |
|---|---|---|
| Surface | `#fdf7ff` | |
| Surface container | `#f3edf7` | |
| On surface | `#1d1b20` | 16.2:1 |
| On surface variant | `#49454f` | 8.87:1 on surface, 8.13:1 on container |
| Primary | `#5b3fb8` | 7.0:1 on surface; white on it 7.37:1 |
| Primary container | `#e8ddff` | on it `#22005d`, 13.23:1 |
| Tertiary container | `#ffd8e4` | on it `#3e001d`, 13.25:1 |

Four more roles fill gaps in the scheme: an outline `#79747e` (4.32:1 on
surface, for field and chip edges), a higher container `#ece6f0` and an error
pair, `#b3261e` (6.2:1 on surface) with its container `#f9dedc` and
`#410e0b` on it (12.77:1).

## Typography

Google Sans Flex (OFL-1.1, carries ș), from the package's `rond.css`, which
ships the weight and roundness (`ROND`) axes. Headings set
`font-variation-settings: "ROND" 100`; body text keeps the default roundness.
The emphasised scale: the wordmark at up to 9rem and 700, the feed's titles at
2rem or more, a post's title at up to 4.5rem. Body 17px with a line height of
1.6.

## Surface and depth

Flat. Elevation is shown by tone, not shadow: the page is surface, cards are
surface container, and hovered cards step to the higher container. The dialog
sits on a scrim (`on surface` at 32%) rather than casting a shadow.

## Layout and composition

- **A large top app bar** with no card: a tonal chip naming the style, then
  the wordmark at display size in primary.
- **The feed** is container cards at a 28px radius, one column on phones and
  two from 64rem. Each card holds the photo in its shape, the date, a heavy
  title and the dek.
- **The post** puts the carousel first, in a container, beside the text from
  64rem (sticky as the text scrolls), above it on phones. Tags are outlined
  chips; the quote is a tertiary container; the aside a primary container.
- **The floating toolbar** (Feed, Library, All N styles) is a pill fixed 1rem
  above the study's Switcher, the current item filled in primary.

## Motion

One spring for every transition, a CSS `linear()` curve that overshoots to
about 1.16 and settles, over 350 ms:

```css
--m3-spring: linear(0, 0.009, 0.035 2.1%, 0.141, 0.281 6.7%, 0.723 12.9%,
  0.938 16.7%, 1.017, 1.077 20.4%, 1.121, 1.149 24.3%, 1.159, 1.163 27%,
  1.154, 1.129 32.8%, 1.051 39.6%, 1.017 43.1%, 0.991, 0.977 51%,
  0.975 57.1%, 0.997 69.8%, 1.003 76.9%, 1);
--m3-motion: 350ms var(--m3-spring);
```

It drives the corner morph of pressed buttons, tabs and pager pages, the
carousel's current dot stretching into a pill, the switch's thumb, and a card
photo's 1.03 scale on hover. Under `prefers-reduced-motion: reduce` all of it
is still.

## Image treatment

**The reusable recipe.** The photograph keeps its colour and is cut into a
shape. The cookie and the clover are this theme's own SVG paths (a 12-lobe
polar curve, and four circles joined with softened notches), used as a CSS
mask; the pill and the soft square are border radii.

```css
.card:nth-child(4n + 1) .viewport { mask: url(cookie.svg) center / contain no-repeat; }
.card:nth-child(4n + 2) .viewport { mask: url(clover.svg) center / contain no-repeat; }
.card:nth-child(4n + 3) .viewport { border-radius: 999px; }
.card:nth-child(4n)     .viewport { border-radius: 22%; }
```

**For generating images in this style:** bright, clean colour photography or
illustration with one clear subject in the centre, so a round or scalloped
crop keeps it; soft daylight; tonal backgrounds that sit well on lavender and
pink containers; nothing important near the corners.

## Prompt descriptors

`tonal colour palette` · `flat colour containers` · `scalloped circle crop` ·
`four-leaf clover shape` · `pill shapes` · `bold rounded sans-serif` ·
`springy playful motion` · `centred subject` · `soft daylight` · `no shadows`

## Accessibility

- **Contrast.** The table above holds; the lowest text pair is the outline
  colour, which carries no text.
- **Shapes.** The masks are decorative crops of images that keep their alt
  text.
- **Motion.** Everything stops under reduced motion; the corner morph is a
  pressed-state cue, not the only one (the state layer darkens too).
- **Focus.** A 3px primary ring offset by 2px. The outlined text field also
  thickens its edge to primary.
- **The toolbar** is a `<nav>` with `aria-current` on the page it names, and
  the page leaves 9rem at its foot so the toolbar never covers the end.

## Nearest neighbours

- [Claymorphism](claymorphism.md): soft and colourful too, but its depth is
  puffy inner and outer shadows. M3 Expressive is flat tonal fills, shaped
  photos, heavy type and a floating toolbar.
- [Glassmorphism](glassmorphism.md): its neighbour on the other side, all
  blur and translucency where M3 Expressive is opaque.

## Sources

- [Google, "Android and Wear OS are getting a big refresh"](https://blog.google/products/android/material-3-expressive-android-wearos-launch/)
  (2025-05-13): "springy animations", "shape-morphing elements",
  "emphasized typography".
- [Dezeen](https://www.dezeen.com/2025/05/28/google-ushers-in-age-of-expressive-interfaces-with-material-design-update/)
  (2025-05-28), on the update as a turn towards expressive interfaces.

## How it's built here

`src/themes/material-expressive/`. The Shell carries the app bar and the
floating toolbar; the shapes and the spring are custom properties on
`.ds-page`.

The library page (`src/themes/material-expressive/Library.astro`) draws M3's
own components where the fixture has them: filled, tonal and text buttons;
the outlined text field; a switch whose thumb grows and carries a check; the
tabs as a segmented button with a check on the selected segment; a wavy
determinate progress indicator (the value masked by an SVG wave over a flat
track); the slider as a thick track and a narrow bar handle; the dialog on a
scrim. The phone's reading list cuts every other thumbnail into the cookie.

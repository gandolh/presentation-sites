---
summary: Pixel Art — everything on a grid of square pixels: Pixelify Sans for all text with smoothing off, GrafxKid's Sweetie 16 as the only colours, 4px stepped edges drawn with hard box-shadows, a dialogue-box feed with a pause-menu cursor, hand-drawn 12 × 12 icons, and photos pixelated by an SVG filter at 6px cells and posterised to four levels.
updated: 2026-12-05
---

# Pixel Art

**1980s consoles, revived 2026.** The look of 8-bit and 16-bit games, when a
screen was a few hundred pixels across and every colour came from a fixed
palette. It lived on in indie games and the demoscene, and in 2025–26 it came
back to the web as a deliberate choice: GoDaddy called it "The Pixel Effect",
and pixel fonts turned up on SaaS landing pages and dashboards.

## The idea

The grid shows. Every edge steps in 4px pixels, every colour is one of
sixteen, and the type is a bitmap face. Nothing is smoothed: no radius, no
blur, no gradient, no soft shadow. The constraint is the point, a page drawn
as if the machine could do no better.

## Defining traits

- **Sixteen colours.** Every colour the theme draws comes from one palette,
  Sweetie 16.
- **A bitmap face** for all text, with font smoothing turned off.
- **Stepped edges.** A 4px edge drawn as four hard box-shadows, so each corner
  notches in by one pixel. Photo frames are cut with `clip-path` polygons in
  4px steps.
- **Dither.** A 2 × 2 checker blends navy into blue along the header's foot.
  It is the theme's only gradient.
- **Pixelated photos,** resampled into 6px cells and posterised.
- **A game's furniture.** The feed's posts are dialogue boxes, and the menu
  has a cursor arrow, like a pause menu.

## Palette

[Sweetie 16](https://lospec.com/palette-list/sweetie-16) by GrafxKid, from
Lospec:

`#1a1c2c` `#5d275d` `#b13e53` `#ef7d57` `#ffcd75` `#a7f070` `#38b764`
`#257179` `#29366f` `#3b5dc9` `#41a6f6` `#73eff7` `#f4f4f4` `#94b0c2`
`#566c86` `#333c57`

| Role | Value | Contrast |
|---|---|---|
| Ground | `#1a1c2c` | |
| Box | `#29366f` | |
| Body | `#f4f4f4` | 15.32:1 on ground, 10.31:1 on box |
| Quiet | `#94b0c2` | 7.42:1 on ground, 5.0:1 on box |
| Yellow (titles, accents) | `#ffcd75` | 11.43:1 on ground, 7.69:1 on box; ground on it 11.43:1 |
| Cyan (links) | `#73eff7` | 12.37:1 on ground, 8.33:1 on box |
| Blue (secondary buttons) | `#3b5dc9` | white on it 5.31:1 |
| Red (wordmark shadow, errors) | `#b13e53` | white on it 5.18:1 |
| Plum (the aside) | `#5d275d` | white on it 9.98:1 |
| Green, sky (badges) | `#38b764`, `#41a6f6` | ground on them 6.52:1, 6.43:1 |
| Disabled | `#333c57` | quiet on it 4.80:1 |
| Slate | `#566c86` | 3.12:1 on ground: borders and decoration only |

The theme's own colours, in its CSS, its SVG filter and its icons, are only
these sixteen. A script that read every colour literal in
`src/themes/pixel/` found none outside them (2026-12-05). The photographs
under the filter aren't held to the palette.

## Typography

Pixelify Sans (OFL-1.1, carries ș) for everything, from
`@fontsource-variable/pixelify-sans`. Body 18px with a line height of 1.6;
headings at 700; the wordmark up to 5.5rem, yellow, with a 4px hard red
shadow. Nothing is smaller than 14px. `-webkit-font-smoothing: none` keeps
the edges hard on macOS. `font-variant-ligatures: none` turns off the face's
"fi" ligature, which reads as an "A" at text sizes.

## Surface and depth

Flat fills. A box is navy inside a 4px white edge:

```css
.box {
  margin: 4px;
  background: #29366f;
  box-shadow:
    0 -4px 0 0 #f4f4f4,
    0 4px 0 0 #f4f4f4,
    -4px 0 0 0 #f4f4f4,
    4px 0 0 0 #f4f4f4;
}
```

Four unblurred shadows, each offset by 4px on one side, leave each corner
pixel empty, so the corner steps. Depth is a second hard shadow in another
colour, never a blur: the wordmark's red, a primary button's orange.

## Layout and composition

- **One column, 40rem wide,** like a dialogue box on a console screen. The
  library is the exception at 60rem, because its sheet needs three state
  columns side by side.
- **The header box:** the style's name with a star, the wordmark, and a menu
  of plain items. The current and the hovered item carry the arrow cursor.
  A dithered band runs along the box's foot.
- **The feed:** each post a box. From 40rem the photo sits on the left like a
  speaker's portrait (13.5rem), with the date, a yellow title and the dek
  beside it; stacked on phones.
- **The pager:** boxed Newer and Older buttons, the page numbers plain between
  them, the current one yellow.
- **The post:** the carousel in a boxed frame, the head and the body in boxes;
  headings yellow and cyan, list bullets yellow squares, the quote marked by a
  yellow bar, the aside a plum box with a red edge.
- **The footer:** "sixteen colours, one grid, no smoothing."

## Motion

None. Hover changes colour at once and the cursor appears at once. The theme
adds no transition and no animation.

## Image treatment

**The reusable recipe.** An SVG filter, applied to the `<img>` with
`filter: url(#pix-pixelate)`:

```html
<filter id="pix-pixelate" x="0" y="0" width="100%" height="100%"
        color-interpolation-filters="sRGB">
  <!-- flatten onto paper, so transparent pixels don't sample as black -->
  <feFlood flood-color="#f4f4f4" result="paper" />
  <feComposite in="SourceGraphic" in2="paper" operator="over" result="flat" />
  <!-- one 2 × 2 sample dot in every 6 × 6 cell -->
  <feFlood x="2" y="2" width="2" height="2" flood-color="#f4f4f4" />
  <feComposite width="6" height="6" />
  <feTile result="dots" />
  <feComposite in="flat" in2="dots" operator="in" />
  <!-- grow each dot back over its whole cell -->
  <feMorphology operator="dilate" radius="2" />
  <!-- a little saturation back, then four levels per channel -->
  <feColorMatrix type="saturate" values="1.25" />
  <feComponentTransfer>
    <feFuncR type="discrete" tableValues="0.10 0.36 0.69 0.94" />
    <feFuncG type="discrete" tableValues="0.10 0.36 0.69 0.94" />
    <feFuncB type="discrete" tableValues="0.10 0.36 0.69 0.94" />
  </feComponentTransfer>
</filter>
```

The four levels come from Sweetie 16's own channel values, so the photos read
as the palette without being mapped to it. The tables are the same for all
three channels, because unequal tables shifted the hues (a green sphere, pink
skies). The flatten onto paper keeps a photo's transparent areas from turning
black. The settings were chosen on a contact sheet of all eighteen
placeholders.

**For generating images that are already pixel art:** sprite-scale art 64 to
128 pixels across, scaled up with nearest-neighbour; sixteen colours at most;
hard edges with no anti-aliasing; flat shading in two or three steps, with
ordered dithering where a gradient would be; simple silhouettes that read at
small sizes.

## Prompt descriptors

`pixel art` · `16-colour palette` · `8-bit console graphics` ·
`nearest-neighbour scaling` · `no anti-aliasing` · `ordered dithering` ·
`stepped corners` · `bitmap font` · `dialogue box` · `flat two-tone shading`

## Accessibility

- **Contrast.** The table above holds; the lowest text pair is the disabled
  state, 4.80:1. Slate never carries text.
- **Size.** Nothing under 14px, checked on the feed, a post and the library at
  390 and 1440.
- **Focus.** A 4px yellow ring that steps. On boxes it is eight hard shadows
  outside the edge, the corners filled. On links it is a yellow block with
  ground-coloured text. Elsewhere it is a 4px yellow outline offset by 4px.
  The ring is a custom property registered with `inherits: false`, so a
  focused box doesn't ring every box inside it.
- **Icons** are `aria-hidden`; the text beside them carries the meaning.
- **The pixelated photos** keep their alt text. They are harder to read than
  the originals, which is the style's cost.
- **Smoothing.** Windows ignores `-webkit-font-smoothing`; the face reads
  either way.

## Nearest neighbours

- [Brutalism](brutalism.md): raw too, but with browser Times, blue links and a
  dot screen on the photos. Pixel Art has a bitmap face, sixteen colours,
  stepped corners and pixelated photos.
- [NeoBrutalism](neo-brutalism.md): its neighbour in the order, with hard
  outlines and offset shadows on flat colour, but a vector face and no pixel
  grid.
- [Maximalism](maximalism.md): its other neighbour, two clashing faces and
  layered excess, where Pixel Art is one face, one grid and sixteen colours.

## Sources

- [GoDaddy, digital design trends](https://www.godaddy.com/resources/skills/digital-design-trends)
  (2026-02-17): "The Pixel Effect", pixelation as a deliberate graphic tool.
- [DEV, "Why pixel fonts still slap in 2026"](https://dev.to/hestia_00/why-pixel-fonts-still-slap-in-2026-5bjo)
  (2026-02-11): pixel fonts on SaaS landing pages and dashboards.
- The palette: [Sweetie 16](https://lospec.com/palette-list/sweetie-16) by
  GrafxKid, on Lospec.

## How it's built here

`src/themes/pixel/`. The Shell holds the filter in a hidden SVG and sets the
icon masks as custom properties on `.ds-page`. The four icons (arrow, check,
star, bookmark) are 12 × 12 grids written as strings in `icons.ts`, "#" for a
lit pixel. `Icon.astro` draws each row's runs as one `<rect>`, and
`iconMask()` turns the same grid into a data URI for CSS masks: the carousel's
arrows, the checks and the stars. No sprite-gen.

The library page (`src/themes/pixel/Library.astro`) draws every control as a
box:

- buttons: the primary yellow with an orange shade, the secondary blue, the
  quiet one cyan text;
- fields as boxes with a grey edge, an orange edge in error, and the error
  message white on red;
- checkboxes and radios as notched squares: the checkbox turns yellow with a
  check, the radio yellow around a navy square;
- the switch as a box track with a square thumb, the slider as a slate bar
  with a yellow block;
- the selected tab yellow with a check;
- badges in yellow, green and blue, and avatars in red, teal and plum with
  stepped corners;
- alerts edged in their tone, progress as yellow blocks, the dialog edged in
  yellow on a dithered scrim;
- the phone's reading list with a yellow bookmark on each saved item.

The phone's edge is an inset outline, because the box's 4px margin would
break the shared frame's centring at 390.

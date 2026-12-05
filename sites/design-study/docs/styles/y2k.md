---
summary: Y2K Chrome — millennium optimism in silver: chrome bars and pills with two hard highlights, holographic foil panels, bubbly lilac buttons with a top gloss, four-point sparkles, Unbounded for display over a Verdana body with no webfont, and photos in a chrome bezel with a foil sheen dodged over them.
updated: 2026-12-05
---

# Y2K Chrome

**c. 1998 — 2004, revived 2026.** The look of the millennium's consumer tech:
silver media players, translucent hardware in candy colours, chrome logos,
holographic stickers and the portal home pages of the dot-com years. It came
back through fashion and music graphics, and in 2026 Adobe filed it under
"Digital Real", a return to the technological optimism of the early internet.

## The idea

The future as it looked in 2000: shiny, metallic and pleased with itself.
Every surface is a material, chrome or foil, and every button looks like it
would click into a plastic shell. Skeuomorphism copies real objects so a
screen feels familiar. Y2K Chrome invents a material that was never in the
room, a liquid silver, and puts it on everything.

## Defining traits

- **Chrome.** Silver in many stops, with two hard highlights where a reflected
  horizon cuts across the metal. On the header and footer bars, the rail, the
  pills and the photo frames.
- **Chrome type.** The wordmark is dark metal with one bright horizon line
  through it, set in a wide techno face.
- **Holographic foil.** A pastel conic sheen (cyan, lilac, pale yellow) behind
  the panels, washed with white so text stays readable.
- **Bubbly bevels.** Pill buttons with a white gloss over the top half; the
  current page is a lilac bubble.
- **Sparkles.** Four-point stars with a lilac glow, at the ends of the header
  and on every other post.
- **A portal page.** A centred column under a chrome bar, a rail of buttons
  on the left, and the content in bevelled panels.

## Palette

The ground is a silver gradient from `#e9ecf2` at the top to `#c9cfdb` at the
foot, under a lilac and a cyan haze. Measured 2026-12-04; the panel and the
states 2026-12-05:

| Role | Value | Contrast |
|---|---|---|
| Ground, light end | `#e9ecf2` | |
| Ground, dark end | `#c9cfdb` | |
| Panel (foil under 74% white) | about `#f7f8fb` | |
| Ink | `#14161c` | 15.28:1 light end, 11.57:1 dark end, 17.03:1 on panel |
| Quiet | `#4a5160` | 6.73:1 light end, 5.09:1 dark end, 7.5:1 on panel |
| Link blue | `#1d4ed8` | 6.31:1 on panel, 5.66:1 light end, **4.29:1 dark end** |
| Lilac | `#b18cff` | ink on it 6.94:1 |
| Chrome, darkest stop | `#8e97a7` | ink on it 6.14:1 |
| Foil stops | `#b8f3ff` `#e2c7ff` `#fff3b0` | decoration only |
| Edge | `#6b7385` | borders only |

The link blue fails on the ground's dark end, so links sit only on panels.
Sampled from the rendered library, every pixel behind its links gives 5.77:1
or more. The library's states add three pairs: disabled
`#5c6270` on `#dfe3ea` (4.75:1), error `#8a1230` on `#ffe0e6` (7.72:1) and
success `#0d5c3a` on `#dff7ea` (7.14:1).

## Typography

Unbounded (OFL-1.1, carries ș), from `@fontsource-variable/unbounded`, for the
display: the wordmark at 800 and up to 4rem, post titles at 600, and pills,
buttons and tabs at 600 and 13px. The body loads no webfont:
`Verdana, Tahoma, "DejaVu Sans", sans-serif` at 16px with a line height of 1.6,
the screen faces of the era. Dates are 13px bold capitals tracked 0.1em.

## Surface and depth

Every surface is a material:

- **Chrome.** A nine-stop `linear-gradient` with two hard highlights, at 48%
  and 86%. Two stops at the same position make the cut.
- **Foil.** A `conic-gradient` through the three pastels: bare on the rail,
  under a 74% white wash on the panels.
- **Gloss.** A white radial ellipse over the top half of every pill.
- **Bevel.** A white inner line at the top, a dark one at the foot, and one
  soft drop shadow.

Corners are round: 28px on the bars, 22px on panels and frames, and pills
fully round.

## Layout and composition

- **The portal.** A centred column up to 60rem. The chrome header bar holds
  the wordmark and the style's name, with a sparkle at each end.
- **The rail.** From 64rem, a sticky foil column 11.5rem wide holding the
  pills Feed, Library and All N styles. Below 64rem the pills wrap in a row
  under the header.
- **The feed.** Each post is a foil panel. From 48rem the photo sits on the
  left in its bezel (15rem), with the date, title and dek on the right;
  stacked below that. Every other panel carries a sparkle on its top edge.
  The pager is two chrome pills, Newer and Older, around round chrome beads
  for the page numbers, the current one lilac.
- **The post.** The photo in its bezel, centred and at most 30rem wide; the
  head in a panel with a sparkle; the body in a panel. The quote is a lilac
  bubble and the aside a chrome plate.
- **The footer** is a chrome bar: "best viewed at 1024 × 768, in silver."

## Motion

Pills and pager buttons brighten on hover and press 1px down, over 150 ms;
the press swaps the chrome for an inverted gradient. Nothing else moves.
Under reduced motion every transition is off.

## Image treatment

**The reusable recipe.** The photo sits in a chrome bezel, punched up, with
the foil dodged over it:

```css
.bezel {
  padding: 7px;
  border-radius: 22px;
  background: var(--chrome);
}
.bezel .viewport {
  border-radius: 15px;
  background: #eef0f4;
}
.bezel .slide {
  position: relative;
  isolation: isolate;
}
.bezel .slide::after {
  content: "";
  position: absolute;
  inset: 0;
  background: conic-gradient(from 210deg at 70% 30%,
    #b8f3ff, #e2c7ff, #fff3b0, #b8f3ff, #e2c7ff, #fff3b0, #b8f3ff);
  mix-blend-mode: color-dodge;
  opacity: 0.18;
}
.bezel .image {
  filter: contrast(1.08) saturate(1.25);
}
```

The viewport needs its opaque background: a photo with transparent areas
would otherwise show the chrome through as a band. `isolation` keeps the
dodge on the photo.

**For generating images in this style:** glossy objects with reflective
surfaces (chrome, translucent coloured plastic, glass beads, compact discs,
holographic film); cool studio light with crisp specular highlights; pale
silver, lilac and aqua backgrounds; a slightly over-saturated finish, like an
early digital camera.

## Prompt descriptors

`liquid chrome` · `holographic foil` · `iridescent pastel sheen` ·
`translucent candy plastic` · `glossy bubble buttons` · `four-point sparkles`
· `silver gradient background` · `specular highlights` · `wide techno
lettering` · `year 2000 optimism`

## Accessibility

- **Contrast.** The table above holds; the lowest text pair is the disabled
  ink, 4.75:1. Links sit only on panels.
- **Chrome type.** The wordmark's metal is `background-clip: text` inside an
  `@supports` block. A browser without it shows plain ink, 15.28:1. The bright
  horizon line crosses the letters, and the dark metal around it carries the
  contrast.
- **Sparkles** are `aria-hidden` SVGs and carry nothing.
- **Focus.** A 3px link-blue outline offset by 3px.
- **Motion.** Only the pills' 150 ms hover and press, off under reduced
  motion.

## Nearest neighbours

- [Liquid Glass](liquid-glass.md): light and shiny too, but clear glass that
  bends what is behind it. Y2K Chrome is opaque: metal and foil, with nothing
  showing through.
- [Skeuomorphism](skeuomorphism.md): gloss and bevels, but on real materials,
  leather and paper, with a humanist sans. Y2K Chrome's material is invented,
  and its display face is wide and technical.
- [Ethereal](ethereal.md): its neighbour in the order, pale washes and a
  light serif, with no edge and no metal.

## Sources

- [Adobe Express, "Digital Real"](https://www.adobe.com/express/learn/blog/microtrend-digital-real)
  (2026-08-20): Y2K's technological optimism, "chrome finishes",
  "holographic gradients".
- [Setproduct, Y2K UI trends 2026](https://setproduct.com/blog/retro-brutalist-ui-design-2026)
  (2026-06-05): chrome gradients, glossy buttons, metallic text, lens flares.

## How it's built here

`src/themes/y2k/`. The chrome, the foil, the gloss and the bevel are custom
properties on `.ds-page`, and the sparkle is one SVG path in `Sparkle.astro`.
The Shell carries the header bar, the rail and the footer.

The library page (`src/themes/y2k/Library.astro`) draws every control in the
same materials:

- buttons: the primary a lilac bubble, the secondary a chrome pill, the quiet
  one an underlined link;
- fields as white wells under a chrome rim;
- checkboxes and radios as chrome beads that turn lilac when checked;
- the switch and the slider as grooves with a chrome ball;
- the tabs as a chrome strip, the selected tab a lilac bubble;
- the dialog as a window with a chrome title bar, on a grey scrim;
- the plan's features marked with lilac sparkles, the featured plan on foil
  with a lilac ring.

Each frame's caption is a chrome bar, and the phone has a 36px radius.

---
summary: Bento Grid — everything in flat tiles of mixed sizes on one dense grid, tile size set by position, one dark tile per screen, Geist at tight tracking, and photos edge to edge with no treatment at all.
updated: 2026-12-05
---

# Bento Grid

**c. 2022 — ongoing.** Product pages and feature overviews, then portfolios,
dashboards and phone home screens. Named after the Japanese lunch box with its
compartments of different sizes. The pattern spread through product landing
pages, where a page of features became a box of tiles.

## The idea

Everything in tiles. One dense grid holds tiles of mixed sizes, one idea per
tile, and the biggest tile goes to the biggest idea. The grid sets the
hierarchy by area rather than by type size or colour. A reader takes in the
whole box at once, then reads it tile by tile.

## Defining traits

- **Tiles, not cards.** Flat white rectangles at a 24px radius, 12px apart on a
  pale grey ground. No border, no shadow, no gradient: the gap is the only
  edge.
- **Mixed sizes by position.** A 2 × 2 tile, 1 × 1 tiles and a 2 × 1 tile.
  The size comes from the tile's place in the grid, never from its content.
- **A dense grid.** `grid-auto-flow: dense` closes the holes, so the box always
  looks packed.
- **One dark tile per screen.** A single near-black tile with white text is the
  accent, used once: a number, a byline, a quote.
- **Numbers as content.** A tile that holds one large number ("12 posts") is
  typical of the pattern.
- **Hover raises nothing.** The photo scales 1.02 inside its clip; the tile
  stays put.

## Palette

| Role | Value | Contrast |
|---|---|---|
| Ground | `#f2f2f4` | |
| Tile | `#ffffff` | |
| Ink | `#111214` | 18.74:1 on tile, 16.76:1 on ground |
| Quiet | `#5c5f66` | 6.40:1 on tile, 5.72:1 on ground |
| Accent | `#2f5bea` | 5.52:1 on tile; white on it 5.52:1 |
| Dark tile | `#111214` | white on it 18.74:1 |

## Typography

Geist (OFL-1.1, carries ș), as a variable font. Body 17px with a line height of
1.55. Display at 600 with tight tracking (−0.03em to −0.06em): the wordmark,
the post titles and the count tile's number. Small labels, dates and metadata
are 13–14px in the quiet grey. Numbers are tabular.

## Surface and depth

None. Depth would compete with the grid. The tiles sit flat on the ground, and
the 12px gap does all the separating. The only contrast in surface is the one
dark tile.

## Layout and composition

The feed is a dense grid of four columns from 64rem and two columns below it.
Each page of four posts is one pattern:

- the first post is a 2 × 2 photo tile, its title on a small white tile inside
  the photo;
- the second and third are 1 × 1 text tiles, the date at the top and the title
  at the bottom;
- the fourth is a 2 × 1 tile, the photo on the left half and the title, dek and
  date on the right.

Four posts fill two rows of four exactly, so each page of the pager is one
whole pattern and the grid has no holes. Below it, a dark 1 × 1 tile counts the
posts and a 3 × 1 tile holds the pager. On a 390px phone the grid keeps two
columns, so the 2 × 2 tile still dominates.

The post is a tile grid too: the carousel as a two-column tile, the title in a
wide tile beside it, the byline in the dark tile and the tags in a small tile,
then the body across the whole grid. The header is three tiles: the wordmark,
the style's name, and the links.

## Motion

Almost none: the photo scales 1.02 inside its tile on hover, over 300 ms. Under
reduced motion it doesn't move.

## Image treatment

**None.** As with Swiss's grayscale, the treatment is a decision: the photo
fills its tile edge to edge, cropped by the tile, and takes the tile's radius.

```css
.tile .image {
  inline-size: 100%;
  block-size: 100%;
  object-fit: cover;
  border-radius: inherit;
}
```

**For generating images in this style:** clean product or still-life
photography on plain grounds; one subject per image, centred, with room for
the crop to land anywhere; soft even studio light; neutral and saturated
colour both work, because the tile frames the image rather than the image
setting the mood.

## Prompt descriptors

`modular tile layout` · `mixed tile sizes` · `flat white panels` · `pale grey
ground` · `rounded corners` · `one dark accent tile` · `product still life` ·
`even studio light` · `centred subject` · `no shadows`

## Accessibility

- **Contrast.** The table above holds; the lowest text pair is quiet on ground,
  5.72:1.
- **Tile links.** The 1 × 1 text tiles stretch their title link over the whole
  tile, so the target is the tile, while the accessible name stays the title.
- **Focus.** A 3px accent ring offset by 3px.
- **Order.** `grid-auto-flow: dense` can move a tile visually ahead of its
  place in the source. Here the pattern fills two rows exactly, so the visual
  order matches the reading order.

## Nearest neighbours

- [Claymorphism](claymorphism.md) and [Glassmorphism](glassmorphism.md): grids
  of cards, but uniform, one size, with shadows or blur.
- [Swiss](swiss.md): a grid that drives the page, but drawn as hairlines, with
  no tiles.

## Sources

- [Bubble, "Web Design Trends 2026"](https://bubble.io/blog/web-design-trends/)
  (2026-07-30): bento grids as an established trend, "a modular layout of
  differently sized panels".
- [Netguru, "Web design trends 2026"](https://www.netguru.com/blog/top-web-design-trends)
  (updated 2026-10-16): bento grids rated "Adopt".

## How it's built here

`src/themes/bento/`. The feed's tile sizes come from a fixed pattern in
`Feed.astro` (`big`, `text`, `text`, `wide`) indexed by position. The carousel
stretches to the tile's height, and its controls sit on a white chip over the
photo.

The library page (`src/themes/bento/Library.astro`) makes every sheet entry
and every screen a tile. The heading is the page's one dark tile. From 64rem
the sheet is a two-column bento with the buttons' tile across both. The
landing screen is a bento of its own: the hero and the photo side by side, the
features as tiles under them, the quote in the dark tile.

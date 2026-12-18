# Direction B: the install as the sign at the door

**The idea.** The page reads like station signage: the install is the first thing on it, three numbered commands and
the address on an ink plate under the name, and the measured costs follow on an ink board. It speaks to someone who
came to run the thing, and it doesn't look like the OS, which keeps the page and the product apart.

![Sketch B, first screen](sketch-b-1280x800.png)

## Tokens

Hallmark's Wayfind theme, dealt 1 of 3 for this prompt on 2026-12-18 (`sketch-b/tokens.css`):

| Token | Value | Use |
| --- | --- | --- |
| `--color-paper` | `oklch(95.5% 0.006 250)` | The page, a cool grey |
| `--color-ink` | `oklch(16% 0.014 262)` | Text, the bar, the plate, the board, the footer |
| `--color-muted` | `oklch(47% 0.016 260)` | Captions, notes |
| `--color-accent` | `oklch(51% 0.22 264)` | The copy button, links, focus (cobalt) |
| `--color-accent-2` | `oklch(81% 0.16 82)` | Step numbers and figures on ink (amber) |

Lowest text contrast measured: 5.97:1 (`floor.md`).

## Type

- Chivo Mono for every glyph, the theme's one face: heavy for heads, regular for text, tabular figures throughout.
- The h1 is the name, set large: one line from 390 px up, two at 320 px. The board’s figures are amber on ink at section size.

## The page, top to bottom

1. **Bar**: an ink slab with the wordmark and three anchors.
2. **Hero, Counter**: the name, the line, then the plate: the three commands numbered 1 to 3, step 4 the address, and
   the copy button. The real desktop capture beside, framed. The repository link sits under the plate as a fill slot.
3. **What it takes, measured**: an ink board, a table of five measured needs (runs on, image, at rest, one Linux
   app, first build), then the first-visit line.
4. **The tab only draws the screen**: the Terminal capture beside three facts.
5. **What the machine shows**: four framed captures.
6. **It opens on its own computer first**: a table of three ways, each with the doc that covers it.
7. **What it isn't**: a table of five rows.
8. **Footer**: a colophon block with the name's joke, the status, the licence, the links and the checked-on line.

## Hallmark stamp, in short

Theme Wayfind (dealt), shape Station Sequence, genre modern-minimal, posture committed, hero Counter. Waivers: 64 (mono
is the theme's material and the page's install is code), 44c and 79 (the hero hands straight to the board, whose head
stays in view at 1440 x 900). Dismissed: 23 (amber figures on ink are the theme's own rule). Self-critique weakest
point: two dense tables in five sections, kept apart by putting the board on ink and the rows on paper.

## What the site build needs

- Chivo Mono self-hosted: `@fontsource-variable/chivo-mono` 5.3.1, with the latin-ext subset so `îmbătrânim` renders in
  the page's face.
- The captures retaken in step 7, and the repository address once the owner gives it.
- On a phone the two row tables keep their columns, so the first column (Way, and the board's terms) runs to three
  short lines. The site restacks each row under 40rem: the head on its own line, the text and the doc under it.

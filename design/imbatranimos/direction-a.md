# Direction A: the machine's own look

**The idea.** The page wears ImbatranimOS's own Apricot desktop: the same cream paper, clay accent, Solway heads and
Figtree text. Someone who opens the page and then the machine sees one thing, not a brochure and a product.

![Sketch A, first screen](sketch-a-1280x800.png)

## Tokens

Taken from Apricot's own `apps/core/src/index.css` at `d0ef96a3`, in OKLCH (`sketch-a/tokens.css`):

| Token | Value | Use |
| --- | --- | --- |
| `--color-paper` | `oklch(96.8% 0.015 71)` | The page |
| `--color-paper-2` | `oklch(93.2% 0.025 69)` | The install band |
| `--color-paper-3` | `oklch(99.4% 0.006 85)` | The command box |
| `--color-ink` | `oklch(27.6% 0.028 52)` | Text, the footer |
| `--color-muted` | `oklch(45.8% 0.043 53)` | Labels, notes |
| `--color-accent` | `oklch(51.4% 0.125 44)` | The one filled button, links, focus |
| `--color-accent-soft` | `oklch(79.5% 0.104 51)` | Links and focus on the ink footer |

Lowest text contrast measured: 4.87:1 (`floor.md`).

## Type

- Solway 700 for heads and the footer's line; Figtree (variable) for everything else; the system mono for the commands.
- The h1 is the name, `clamp(2.5rem, 3.4vw + 0.5rem, 4rem)`, so "ImbatranimOS" stays on one line from 320 px up.

## The page, top to bottom

1. **Nav**: the OS's wordmark (`Imbatranim` in ink, `OS` in clay) and three anchors.
2. **Hero, Stage**: the name, the line and two actions on five columns; the real desktop capture on seven, bleeding
   off the right edge, with its caption.
3. **The tab only draws the screen**: a split, the Terminal capture beside three facts (a real shell, real files, one
   container).
4. **What the machine shows**: a bento of four captures (Files, Marketplace, Firefox from Nix, a phone).
5. **Run it on your computer**: the band at the page's centre. The three commands with a copy button, the address,
   and five measured needs beside them.
6. **It opens on its own computer first**: the head beside three rows (open it to the network, a proxy, the Browser
   app), each naming the doc that covers it.
7. **What it isn't**: five rows.
8. **Footer**: the name's joke large on ink, the status, the licence, the links and the checked-on line.

## Hallmark stamp, in short

Custom direction (the brief pins A to Apricot), genre modern-minimal, posture restrained, hero Stage. Waiver 65 (the
warm cream, slab-serif look is Apricot's own). Self-critique weakest point: the split hero is the common reach, kept
because the desktop is the strongest thing the project has.

## What the site build needs

- Figtree and Solway self-hosted through Fontsource: `@fontsource-variable/figtree` 5.3.1 with its latin-ext subset,
  and `@fontsource/solway` 5.3.1 (700), which ships latin only. The footer's `îmbătrânim` has an `ă` Solway lacks: set
  the word in Figtree, or accept the fallback glyph.
- The captures retaken in step 7, at the sizes the bento uses, and the repository address once the owner gives it.

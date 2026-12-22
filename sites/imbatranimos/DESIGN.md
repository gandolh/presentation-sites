# Design: the ImbatranimOS page

The locked system, written from what shipped. Change it on purpose; the file is the rule. It started from sketch A
(`design/imbatranimos/direction-a.md`), which the owner picked on 2026-12-22. Where the page differs from the sketch,
the last section says how and why. Where this file and the code disagree, the code wins.

## System

- Genre: modern-minimal.
- Shape of the page: a product page with the install at its centre. Hero, split, bento, band, two lists, footer.
- Theme: custom (vibe: "warm, plain, honest, a computer you own"). It is Apricot, ImbatranimOS's default theme, so the
  page and the desktop in its pictures look like one thing. When Apricot changes, this page changes with it.
- Axes: light / slab serif / warm accent · posture: restrained.
- Light only: `color-scheme: light` and one `theme-color`. Apricot has a dark version too. The page stays light because
  its captures are, and a light desktop on a dark page would lose the likeness.

## Tokens

`src/styles/global.css` is the source of truth: Tailwind 4's `@theme`, with Tailwind's own palette, type scale and
radii reset. The colour values are Apricot's, in OKLCH.

| Token | Value | Job |
| --- | --- | --- |
| `--color-paper` | `oklch(96.8% 0.015 71)` | the page |
| `--color-paper-2` | `oklch(93.2% 0.025 69)` | the install band, hovers, a pressed button |
| `--color-paper-3` | `oklch(99.4% 0.006 85)` | the command box |
| `--color-ink`, `-2` | `oklch(27.6% 0.028 52)`, `oklch(38% 0.035 53)` | heads and the footer's ground, body text |
| `--color-muted` | `oklch(45.8% 0.043 53)` | captions, the labels in the needs list |
| `--color-rule`, `--color-edge` | `oklch(84.7% 0.04 65)`, `oklch(60.4% 0.051 56)` | hairlines, control borders |
| `--color-frame` | `oklch(27.6% 0.028 52 / 0.1)` | the 1px line drawn over each capture's edge |
| `--color-accent`, `-ink` | `oklch(51.4% 0.125 44)`, `oklch(99.4% 0.006 85)` | clay: the one filled button, links, `OS` in the wordmark; text on it |
| `--color-accent-soft` | `oklch(79.5% 0.104 51)` | hovered links and the focus ring on the footer |
| `--color-ink-rule`, `--color-on-ink-2` | `oklch(45% 0.03 52)`, `oklch(86% 0.022 65)` | the footer's hairline and its small text |
| `--color-focus` | `oklch(51.4% 0.125 44)` | the 2px focus ring, offset 2px |

### Type

- Solway 700 (`--font-display`): the wordmark, h1, h2, the measured figures and the footer's line.
- Figtree (`--font-body`): everything else, h3 included.
- The system's monospace (`--font-code`): the commands and the names of the docs.
- `îmbătrânim` in the footer is set in Figtree. Solway has no `ă`, and one letter from another font looks like a fault.
- The h1 is the name and never breaks. Beside the picture it is sized from the window's width, up to 3.85rem; stacked,
  it is `--text-display`.
- Heads are at most 18 characters wide and balanced. Prose stops at 65 characters, the lead at 44.

### Space and shape

- Spacing goes from `--space-2xs` (4px) to `--space-3xl` (96px). Sections are 120 to 176px apart on a desktop and 56 to
  96px on a phone, uneven on purpose, with the most air after the install band.
- Radii: 10px on controls, 16px on captures and the command box. No shadows: the ones you see are in the captures.
- The page is at most 1440px wide. The desktop capture alone runs to the window's right edge, at every width.
- Two breakpoints: under 60rem the columns stack, and under 40rem the header keeps only "Run it" and the rows stack.

## Controls

- Primary: clay fill, 10px radius, 48px tall. One on the page, "Run it".
- Secondary: a 1px `--color-edge` outline, same radius and height. "The repository".
- Small button: outline, 44px tall. "Copy the three lines" and "Pause". Pause keeps its word and shows `aria-pressed`
  with the darker paper.
- Links are underlined, except in the header.

## Motion

- Character: still. The one moving thing is the recording of the desktop in the hero, 7.8 s, looped and silent.
- The recording lies over its still and appears once it plays. Its last frame matches the still, so the loop doesn't
  jump.
- Pause stops it. With reduced motion the browser never asks for the file, and the button isn't shown.
- Hovers change colour in 120 ms. Nothing reveals on scroll.

## Imagery

Real captures only, from a running ImbatranimOS ([docs/shots.md](docs/shots.md)). In the tour each fills a fixed frame
from its top left corner; on a phone it shows whole, up to 520px tall. No icons and no illustrations.

## Exports

The tokens are in `src/styles/global.css`, under `@theme`.

## Where the page differs from sketch A

| Sketch A | The page | Why |
| --- | --- | --- |
| A still in the hero | The recording over the still, with a Pause under it | The brief asks for the desktop in motion, and anything that moves for over five seconds needs a stop |
| Captures from `d0ef96a3` | Captures from `2e39f040` | The OS has new app icons |
| Firefox's welcome page | A text file from the home folder | The owner's answer |
| File Manager at 816 x 360 | 860 x 440, with the preview pane on | The caption names the preview pane, and the frame cut the window's right edge |
| The repository as a dashed slot, and a placeholder in the clone line | A solid outline button, and the real address | The owner's answer |
| Doc names as plain text | Links to the docs in the repository | They exist, so a reader can open them |
| The desktop capture stops at the 1440px column | It runs to the window's edge | At 1920px the picture was cut square in the middle of the page |
| The h1 at `--text-display` everywhere | Sized to its column beside the picture | "ImbatranimOS" broke before its last letter at 961px and at 1920px |
| Memory "96 MB" and "1.1 GB" | "Up to 110 MB" and "Up to 1.2 GB" | Measured again, and the readings vary |
| "Drop that prefix" | "Drop the 127.0.0.1: prefixes in the compose file" | The row is read on its own, and the file has two ports to change |
| "The first visit sets up the machine" | "The first visit asks you for a name and a password" | It says what happens |
| Latin fonts only | Figtree's latin-ext file too, for one word | The `ă` |

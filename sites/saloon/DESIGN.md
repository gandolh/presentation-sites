# Design

Visual system for Ana Saloon, rewritten on 2026-11-13 from what shipped in the
redesign "Menu beside the work". The tokens live in
[`src/styles/global.css`](src/styles/global.css) (Tailwind v4 `@theme`, Material
You color roles); [docs/tokens.md](docs/tokens.md) lists them. Identity
preservation wins: Fraunces and Manrope, Ana's photographs, WhatsApp green on
every booking action and the one light look all stay.

## Theme

Light, warm, boutique. A blush-cream ground (`#f5e8e2`) lit like daylight in a
calm studio, never sterile white, never dark. There is one look and no theme
switch. Surfaces separate by role, not by decoration: the **ground**, the
**band** (`#efdcd4`, which separates neighbouring sections), the **card**
(`#fffcfb`, always raised with a 1 px `outline-variant` edge and `--shadow-card`)
and the **well** (`#f3ddd5`, behind a picture). The footer stays dark
(`--color-inverse-surface`). Gold stays a thin accent: the rule, the notice's
foot, the signature underline, the focus ring in its text-safe shade.

## Color

| Role | Token | Hex |
|---|---|---|
| Ground | `--color-background` / `--color-surface` | `#f5e8e2` |
| Band | `--color-surface-container-low` | `#efdcd4` |
| Card | `--color-surface-container-lowest` | `#fffcfb` |
| Well | `--color-surface-container-high` | `#f3ddd5` |
| Ink / muted ink | `--color-on-surface` / `-variant` | `#241914` / `#4f4442` |
| Brand (rose-brown) | `--color-primary` | `#705955` |
| Blush (menu head, loyalty panel, header pill) | `--color-blush` | `#f4d6d0` |
| Blush deep (hover only) | `--color-blush-deep` | `#e8a6a0` |
| Gold (rule, never text) | `--color-gold` | `#c9a961` |
| Gold ink (prices, numerals, focus ring, the menu foot link's underline) | `--color-gold-ink` | `#7a6118` |
| Subtitles | `--color-secondary` | `#6f561a` |
| Notice band | `--color-secondary-container` / `on-` | `#f6e4bd` / `#5a4512` |
| WhatsApp | `--color-whatsapp` / `-deep` (hover) / `on-whatsapp` | `#118040` / `#0b6a31` / `#fffcfb` |
| Footer | `--color-inverse-surface` and its `inverse-on-surface*`, `-wash`, `-line` | `#3b2e28` |

**Rules.** Gold is never text; `gold-ink` carries text and the ring. Blush deep
is a hover colour, not a text colour. Green is the booking action everywhere,
and the only filled button on the page; the call button and Instagram are
outlined; the loyalty panel's button is rose-brown because green would clash on
blush. No gradient text, no side-stripe borders, no glassmorphism, no grain.

### Contrast

Minimums: 4.5:1 for text under 24 px (18.66 px bold), 3:1 for larger text, icons,
control edges and the focus ring. Gold ink is text (and the menu card's foot-link
underline) on the card and the ground only: on the band it is 4.47:1 and on blush 4.33:1, so there it is the focus ring
and nothing else. The light look is the only theme; there is no dark mode to
check.

Measured with the built page (`e2e/saloon.spec.ts`, "contrast holds in every
state the floor spec skips", at 1280 × 800 and 390 × 844, reduced motion, no
transition caught halfway). Each cell is the lowest ratio of that kind across
the states named.

| Pair | Ratio | Where |
|---|---|---|
| ink on ground, band, card, blush | 14.31, 12.95, 16.80, 12.56 | body, headings |
| muted on ground, band, card, blush | 7.83, 7.09, 9.19, 6.87 | ledes, answers, help card |
| gold ink on card | 5.79 | prices, hygiene numerals |
| secondary on card, band | 6.81, 5.25 | menu subtitles, "Bun de știut" |
| rose-brown on card | 6.33 | FAQ plus (icon), signature |
| `#fffcfb` on WhatsApp green, rest and hover | 4.91, 6.59 | green buttons, the dock, the booking card's lines |
| WhatsApp card icon on green | 3.68 rest, 4.63 hover | icon, needs 3:1 |
| ink on blush-deep (pill hover) | 8.49 | header pill |
| inverse text on footer, rest, focus, hover | 11.52 | footer links |
| footer social icon on its hover wash | 8.37 | icon |
| `.btn-line` edge on card or band | 3.41 rest and focus, 12.95 hover | Instagram, Sună-mă |
| `.call-wide` edge | 3.77 rest and focus, 14.31 hover | booking call button |
| `.btn-line`, `.call-wide` label on the hover fill (ground) | 14.31, muted number 7.83 | |
| open FAQ answer (muted on card) | 9.19 | all six answers |
| FAQ question on its hover tint (ground), plus icon | 14.31, 5.39 | desktop |
| FAQ plus icon, open | 6.33 | needs 3:1 |
| FAQ help card text, link | 6.87, 12.56 | |
| header nav links, rest, hover and current section (on the `surface-container` pill) | 7.83, 13.30 | desktop |
| phone menu links, drawer, close icon | 12.56, 13.16 | 390 px |
| docked bar label and icon | 4.91 | 390 px |
| focus ring (gold ink) on ground, card, blush | 4.94, 5.79, 4.33 | every control |
| focus ring in the phone menu | 4.54 | drawer surface |
| focus ring on the footer (inverse text) | 11.52 | footer links, social |

No pair fell under its minimum in any state. The hover green deepened from `#0e7a37` to `#0b6a31` on 2026-12-04 so
the hover shows (1.34:1 from rest; it was 1.08); the lowest ratios stayed where they were.

## Typography

Fraunces (`--font-display`, variable, `@fontsource-variable/fraunces` 5.3.0, the
`opsz` file) and Manrope (`--font-body`, `@fontsource/manrope` 5.3.0), both
self-hosted. Sentence case everywhere: no uppercase, no tracked capitals.

| Step | Class | Size / line | Notes |
|---|---|---|---|
| Display | `.heading-xl` (h1) | 64/68, weight 440 | phone `min(40px, 10vw)`; from 901 px `opsz` 96; runs on one line at 1280 |
| Heading | `.heading-lg` (h2) | 32/38, weight 440 | phone 28/34 |
| Title | `.heading-md` (h3), prices, steps, signature | 24/30, weight 500 | |
| Lead | `.copy-lead` | 18/28 | phone 16/24 |
| Body | | 16/24 | |
| Label | `.label-md` | 14/20, weight 600 | subtitles, notice, foot, legal |

The `--text-*` tokens in `@theme` carry these sizes. The Fraunces file has no
`SOFT` axis, so `"SOFT" 30` has no effect; optical size follows the font size.
`text-wrap: balance` on h1-h3 and `pretty` on paragraphs and list items, so
`WhatsApp.` never orphans. Ranges take the figure dash U+2012 with no spaces
(`Luni‒Vineri`, `10:00‒16:00`); no em or en dash in copy; the legal pages' text
is the exception.

## Layout

- **Container:** `.container-page`, 1200 px, gutters 32, 20 under 761 px, 16 under 381 px.
- **Sections:** `.section` 80 px (48 on phones), `.section--tight` 56 (40). The page alternates ground and band: hero (ground), About (band), Hygiene (ground), Gallery (band), Loyalty (ground), FAQ (band), Booking (ground), Contact (band), footer (dark).
- **Breakpoints:** 1040, 900, 760 and 380 px, written as media queries. At 901 and up the header nav shows; at 900 and under the menu button; the header pill shows from 761 px.
- **First screen is the offer.** The Services menu card sits in the hero beside the photograph (`#servicii` is the card, so `/#servicii` lands on it). At 1280x800 all three price rows are whole above the fold; on a phone the photo is short (46vw, 40vw under 381 px) so the first price row clears the dock. A header is 68 px at 901 and up, 64 below, and anchors take `scroll-padding-top` of the header plus 16.
- **Cards and rows.** Hygiene and the FAQ are each one raised card with ruled rows; Ana's island sits on a band, mirrored (text left, portrait right) with the gold rule and the signature; the Contact columns are balanced; the price never clips (`/ unghie` wraps to a second line).
- **Notice band:** in flow above the sticky header, pale gold with a gold foot, no dot.
- **Layers** are named: `--z-index-header` 20, `--z-index-dock` 30; the menu Drawer is above both.

## Interaction & Motion

- **Focus ring:** `2px solid var(--color-gold-ink)` at a 3 px offset on `:focus-visible`, declared with `:where(...)` (specificity 0); on the footer the ring takes `inverse-on-surface`. Never `outline: none`. No container clips it: the FAQ card has no `overflow: hidden`, its first and last rows round their own corners instead.
- **Targets:** 44 px and up on every control, 52 px on buttons.
- **Touch:** `touch-action: manipulation` and no tap highlight; the 1 px press gives the feedback. Keep the pair together.
- **One curve, three durations.** Custom properties on `:root` in `global.css`: `--ease-house: cubic-bezier(0.22, 1, 0.36, 1)`; `--dur-quick` 160 ms for colour, underline and background on hover; `--dur-base` 240 ms for buttons, icons and the arrow; `--dur-slow` 320 ms for the FAQ answer, the dock slide and the menu Drawer. Every transition uses them. Five designed motions keep their own timing on the house curve: the scroll reveal (600 ms, 70 ms stagger), the signature underline in About (900 ms after 250 ms), the phone menu's links (420 ms, 45 ms stagger), the dock's 200 ms fade under reduced motion, and the gallery zoom (500 ms). In Tailwind class strings write `duration-(--dur-quick) ease-(--ease-house)`, never a bare `transition-colors`, whose default duration and ease are neither.
- **Reduced motion.** Under `prefers-reduced-motion: reduce` the three durations are `0s`, so colour changes are instant, and nothing moves: no reveal, no smooth scroll, no zoom, no arrow slide, no lift or press, the answers open at full height; the dock fades instead of sliding.
- **The FAQ.** Native `<details>`, no script. `::details-content` with `interpolate-size: allow-keywords` on `.faq__item`: closed, the answer is `block-size: 0`, `opacity: 0`, `overflow: clip`; open, `auto` and `1`. Height and `content-visibility` (with `allow-discrete`, so closing animates too) run over `--dur-slow`, opacity over `--dur-base`. Chromium animates both ways; Firefox and Safari fade and snap the height; a browser without `::details-content` toggles at once (MDN, read 2026-12-04: `::details-content` Chrome 131, Firefox 143, Safari 18.4; `interpolate-size` Chrome 129, Safari preview only, Firefox none). Find-in-page still opens a matching answer. Several answers may be open. The plus turns 45° over `--dur-base`; the question row tints to `--color-surface` on hover (hover-capable pointers only, so a tap leaves no tint) over `--dur-quick`.
- **Buttons.** Green (`.btn-whatsapp`, and the booking card `.wa-card`): hover to `--color-whatsapp-deep`, the glow grows to `--shadow-glow-hover`, and a 1 px lift on hover-capable pointers, all over `--dur-base`. Outlined (`.btn-line`, `.call-wide`, the dock's call): hover inks the edge and fills with `--color-surface` over `--dur-quick`; the dock's call only on hover-capable pointers, since the dock is a phone control. Rose-brown `.btn-primary` hovers to the footer brown, the header pill to blush deep, over `--dur-base`. Press: a 1 px drop on every button, over `--dur-base`. Focus: the ring.
- **Links.** `.link` fades its underline from `outline-variant` to ink over `--dur-quick`, and its arrow nudges 2 px over `--dur-base`. The header nav fades in a `--color-surface-container` pill and ink text; the link of the section being read (`aria-current="true"`, set by the script in `Nav.astro`) keeps that hover look, and at the very top of the page no link has it. Footer, Contact and the legal header's back link fade an underline in from transparent; the social icons fade their wash. Links inside a sentence (the menu card's foot, Bun de știut, the legal text) are underlined at rest.
- **Gallery:** the photo zooms to 1.02 over 500 ms only under `(hover: hover) and (pointer: fine)`, so a tap never leaves it zoomed.
- **The dock** slides out and back over `--dur-slow`, and `visibility` rides the same transition, so it hides at the end of the slide, not before it.
- Scroll reveals use `IntersectionObserver` and enhance an already visible default; `Base.astro` force-reveals after 2.5 s so a bot never captures a blank page.

## Shape & Elevation

Radii 8, 16, 24 and full (`--radius`, `-lg`, `-xl`, `-full`). Buttons and the pill are full; cards are 24 (20 on phones) except the help card and small panels at 16. Elevation is `--shadow-card` (cards, menu, islands, FAQ, header pill, dock) and `--shadow-glow` (the green booking buttons), which grows to `--shadow-glow-hover` on hover.

## Components

- **`.btn`:** 52 px pill, sentence case, Manrope 600 16/20. Variants: `.btn-whatsapp` (green, glow), `.btn-line` (outlined, for a call and Instagram), `.btn-primary` (rose-brown, on blush), `.btn-pill` (the header's blush Programează-te, 48 px).
- **`.link`:** underlined text link with an arrow icon 6 px after the words (never a glued `→`).
- **`.card`:** raised surface with a 1 px edge. **`.slot`:** the picture well (a gradient with the photograph over it; a failed picture never draws its alt text).
- **`.gold-divider`:** 48x2 px gold rule, kept for Ana's intro, the loyalty panel and the legal titles. **`.wordmark`:** italic Fraunces.
- **`MobileBookingBar`** (`#mobile-booking-bar`, 760 px and under, `z-index-dock`): docked from the first paint; the WhatsApp pill and a round `tel:` call button; no in-hero button on phones. No-JS default visible. The inline script only hides it while the menu is open or while the Booking card's or Contact's own button (`data-booking-cta`) is on screen. Reduced motion fades instead of sliding.
- **Menu Drawer** (`MobileMenu.tsx`): full height, wordmark and close, links in Fraunces 32/38, the blush pill.
- **Legal pages** (`LegalLayout.astro`): a plain header (wordmark and an arrow link back), the title with the gold rule, and the text on one raised card.

## Iconography & Imagery

Imagery is the brand: Ana's photographs (`public/images/real/*`, `PUBLIC_IMAGE_SOURCE=real`), SVG mocks as the committed fallback. One icon family, Phosphor: `astro-icon` in `.astro` files, named `@phosphor-icons/react` imports at `weight="light"` in the island. Never hand-roll icon paths.

## Parked

Testimonials stay commented out until Ana has real reviews. The facts pair (`3+ ani de experiență`, `1 la 1`) is not rendered while `site.stats.years` is a placeholder; to bring it back, render `site.stats.years` and the `1 la 1` line in About's text column under the signature.

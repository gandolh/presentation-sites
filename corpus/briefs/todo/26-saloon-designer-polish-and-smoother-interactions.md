# Task 26: saloon, a designer's polish and smoother interactions, the FAQ first

**Depends on:** brief 25 (both edit `global.css`; this one also reads its contrast table).

**Builder:** Opus ([routing.md](../../routing.md)): a critique pass and motion across the whole page.

**Before you start:** run `brief-board guide`, then `brief-board show 26`.

## Context

The owner, 2026-12-02: "For presentation saloon can you also re-check the contrast and unslop it. It looks good but I
feel like it needs some designer touch. Also smoother transitions on intrebari frecvente and other interactions."

"Întrebări frecvente" is `src/components/Faq.astro`: six native `<details>` rows in one raised card, beside a blush
help card. Today an answer appears and disappears at once. Only the plus icon moves: it turns 45° over a bare
`transition: transform 300ms`, on the browser's default ease rather than the site's curve.

The rest of the page's interactions, read 2026-12-02:

| Control | File | Today |
|---|---|---|
| Green booking buttons | `src/styles/global.css` `.btn-whatsapp` | Hover goes from `#118040` to `#0e7a37`, 1.08:1 apart, so the hover barely shows. 240 ms on the house curve. |
| Outlined buttons | `.btn-line`, `Booking.astro` `.call-wide` | Hover darkens the border only. `.call-wide` has no transition. |
| Text links | `.link` | The underline colour snaps on hover. The arrow nudges 2 px over 200 ms on `cubic-bezier(0.2, 0, 0, 1)`, a second curve. |
| Header nav | `Nav.astro` `.site-header__nav a` | Full pill radius and padding, but hover only changes the text colour, with no transition. |
| Footer, contact and legal links | `Footer.astro`, `Contact.astro` `a.big`, `LegalLayout.astro` | The underline appears at once. The social icons' background snaps. |
| Gallery | `Gallery.astro` | The photo zooms to 1.02 over 500 ms on hover, also on touch, where a tap can leave it stuck. |
| Phone menu | `MobileMenu.tsx`, `ui/Drawer.tsx` | The menu button uses Tailwind's default `transition-colors`. The drawer runs `duration-300` on the default ease, while its links stagger on the house curve. |

DESIGN.md ("Interaction & Motion") already says "One motion curve: `cubic-bezier(0.22, 1, 0.36, 1)`". The strays
above break it.

## Decisions

All settled. None of them is open.

**The direction stays.** "Menu beside the work", approved on the board on 2026-11-13, is the fence. The polish may not
change any of these:

- the controller's rulings 1 to 11 in `design/estate-redesign/saloon/critiques/saloon-controller.md`;
- the three reopened lines in `design/estate-redesign/saloon/README.md`: the docked phone bar, sentence case with the
  arrow icon, the gold-ink focus ring;
- the DESIGN.md rules: one light look; green on every booking action and the only filled button; gold never text; no
  gradient text, side stripes, glassmorphism or grain; Fraunces and Manrope; Ana's photographs as the imagery; the
  section order and the menu card in the hero.

It adds no section, no copy and no feature.

**The motion system.** Three durations and the one curve, as custom properties on `:root` in `global.css`:

- `--ease-house: cubic-bezier(0.22, 1, 0.36, 1)`;
- `--dur-quick: 160ms` for colour, underline and background on hover;
- `--dur-base: 240ms` for buttons, icons and the arrow;
- `--dur-slow: 320ms` for the FAQ answer and the dock slide.

Every transition in `sites/saloon/src` uses these, except four designed motions that keep their timing and move only
onto `--ease-house` where they use another curve:

- the scroll reveal, 600 ms with its stagger;
- the signature underline in `About.astro`, 900 ms after a 250 ms delay;
- the phone menu's links in `MobileMenu.tsx`, 420 ms, staggered by 45 ms;
- the dock's 200 ms fade under reduced motion in `MobileBookingBar.astro`, today on `ease-out`.

Every motion has a `prefers-reduced-motion: reduce` path where nothing moves and colour changes are instant (the dock's
fade is that path already).

**The FAQ technique.** `::details-content` with `interpolate-size: allow-keywords`:

- the closed answer has `block-size: 0` and `opacity: 0`, with `overflow: clip`;
- open, it is `block-size: auto` and `opacity: 1`;
- transitions: `block-size var(--dur-slow)`, `opacity var(--dur-base)`, and `content-visibility var(--dur-slow)
  allow-discrete`, so closing animates too.

It stays a native `<details>`. It needs no script, works without JavaScript, and the browser's find-in-page still
opens a matching answer. Chromium 131 and later animates both ways, which covers the owner's Android phone. Recent Firefox and
Safari support `::details-content` but not `interpolate-size` (check the versions on MDN when building): there the height snaps and the opacity fades. A browser
without `::details-content` keeps today's instant toggle. `interpolate-size` is set on `.faq__item`, not on `:root`,
so nothing else changes.

The grid-rows trick was rejected. On a native `details` it can animate the opening only, and closing would snap unless
the rows became scripted buttons.

Several answers may stay open, as today. The owner asked for smoother, not one-at-a-time.

**The five fixed polish items.** Each has its timing.

1. **FAQ.** Open and close as above. The plus turns 45° over `--dur-base` on the house curve. The question row tints
   to `--color-surface` on hover over `--dur-quick`, and the focus ring stays the global one.
2. **Buttons.**
   - Green hover: `background` to a new `--color-whatsapp-deep: #0b6a31` (1.34:1 from rest; its label is 6.59:1), a
     1 px lift, and a slightly larger glow. All over `--dur-base`, the lift only under `(hover: hover)`.
   - `.btn-line` and `.call-wide` hover: the border goes to ink and the fill to `--color-surface`, over `--dur-quick`.
   - Press: today's 1 px drop, kept for every variant.
3. **Links.**
   - `.link`: the underline colour fades over `--dur-quick`; the arrow nudge moves onto `--ease-house`.
   - Header nav: a `--color-surface-container` pill on hover, fading in with the colour over `--dur-quick`.
   - Footer, contact and legal links: the underline fades in through `text-decoration-color` from transparent.
   - Footer social: the background fades.
4. **Gallery.** The zoom only under `(hover: hover) and (pointer: fine)`. 500 ms on the house curve stays: a slow
   zoom suits photographs.
5. **One curve.** The phone menu button, the Drawer and any other stray move to `--ease-house` and the three
   durations.

**The critique adds at most three items.** So no more than eight in all. Each must name the line of impeccable's
critique rubric it answers, and stay inside the fence above. One candidate the reading already saw, for the critique to
weigh:

- the blush help card on the band is 1.03:1 and leans on its shadow (ruling 8 asked for that shadow).

A finding outside the fence is written in the Outcome as an owner question, not built.

## Files you OWN

- `sites/saloon/src/styles/global.css`
- the component styles in `sites/saloon/src/components/*.astro`, `src/layouts/*.astro`, and `MobileMenu.tsx`,
  `ui/Drawer.tsx` (class strings for motion only)
- `sites/saloon/DESIGN.md` (Interaction & Motion, and the token table if `whatsapp-deep` changes),
  `sites/saloon/docs/tokens.md`
- `e2e/saloon.spec.ts`
- corpus: `wiki/status.md`, `log.md`

## Files you must NOT touch

- copy in `src/content/*` and in the components (brief 25 owns the words), `src/content/site.local.ts`
- `sites/saloon/marketing/`, `public/images/real/`, other sites, `churchix/`

## Steps

1. **Critique.** `npm run saloon:build:mock`, preview it, and take shots at 1280 × 800 and 390 × 844 (light, the only
   look). Run impeccable's critique (the `impeccable` skill) on the home page, both widths. Write its findings, then
   pick at most three that pass the fence. Put the list in the Outcome before building.
2. **Motion tokens** in `global.css`, then the five items in the order above, then the critique's picks.
3. **FAQ check.** In Chromium at 1280 × 800, click a question and read the `details` element's height at 0, 160 and
   400 ms. It should rise and then settle. Close it and read the same three times. Under reduced motion the answer is
   at full height at 0 ms. Put the numbers in the Outcome.
4. **Tests.**
   - `e2e/saloon.spec.ts`: under reduced motion, opening a question shows the whole answer at once (the clip check
     already opens every `details` under `REDUCED`, and that path must stay instant).
   - Brief 25's state test must still pass with the new hover colours.
   - `floor-motion.spec.ts` must still find no long or looping animation.
5. **DESIGN.md.** Interaction & Motion lists the three durations, the FAQ's open and close, and each control's hover,
   focus and press, as built.
6. **Shots.** The home page at 1280 × 800 and 390 × 844, before and after. Add a close shot of an open FAQ row and of a
   hovered green button.
7. **Record.** The Outcome (the critique's findings, the picks and the rejects with their reasons, the FAQ numbers), a
   status line, a log entry.

## Acceptance

- [ ] Opening and closing a FAQ answer animates its height and opacity in Chromium. It is instant under reduced
      motion. It still works with scripts off. In Chrome, find-in-page opens a matching answer.
- [ ] Every transition in `sites/saloon/src` uses `--ease-house` and one of the three durations, or is one of the four
      kept motions: `git grep -n -e transition -e "duration-" -e "ease-" -- sites/saloon/src` shows no other curve,
      and no other duration outside those four.
- [ ] The green button's hover is visible: `--color-whatsapp-deep` is `#0b6a31`, and its label is 4.5:1 or more on
      it.
- [ ] No more than eight polish items are built. Each critique pick names its rubric line. None breaks the fence.
- [ ] `SITES=saloon npx playwright test -c e2e` passes after `npm run saloon:build:mock`, on both projects.
- [ ] `npm run check` exits 0. `bash corpus/lint.sh` passes.

## Owner steps

- After the build: `node cli.ts saloon deploy` from the vps-deploy checkout. Open the FAQ on the Android phone. End
  move: `ready_for_deploy`.

## Owner decisions

- Asked 2026-12-02 (owner): "it needs some designer touch. Also smoother transitions on intrebari frecvente and other
  interactions."
- Controller's calls (owner may overrule):
  - several FAQ answers may stay open, as today; the alternative is one at a time, through the `name` attribute;
  - the hover lift on the green button; the alternative is a colour change only;
  - the critique adds no more than three items.

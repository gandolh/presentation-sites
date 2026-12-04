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

## Outcome (2026-12-04)

Built, Ready for deploy. Eight polish items: the five fixed ones and three critique picks. The FAQ answers open and
close smoothly, every transition runs on one curve and three durations, and the green hover shows. Commits `4e870cc`
(the motion and the eight items), `ca9bb1c` (the FAQ tests), `e736e5f` (DESIGN.md, tokens.md), `8b45381` (the dock's
call hover behind `(hover: hover)`, and DESIGN.md's browser versions and gold-ink underline).

### Step 1: the critique, written before building

DEGRADED: single-context (no sub-agent tool in the builder's session, and the detector ran before the design review
was written). impeccable's critique of the home page, built with mocks, at 1280 × 800 and 390 × 844, light. Snapshot
not persisted into the repo (`.impeccable/` is outside this brief's files); this list is the record.

**Heuristics** (Persuade surface: 5 and 9 are n/a, the page has no input to get wrong; 7 is n/a on a landing page):
1 Visibility of system status 3 (the FAQ's focus ring loses its sides; the dock blinks out when it hides);
2 Match with the real world 4; 3 User control 3; 4 Consistency and standards 2 (five curves and six durations outside
the designed motions, two inline links that lost their underline, a booking card that neither fades nor presses);
6 Recognition rather than recall 3 (those two links read as bold text beside `24 de ore`); 8 Aesthetic and minimalist
design 3; 10 Help 3. Total 21/28 (75 %, Good).

**Design specificity:** authored for this salon. The menu card beside the photograph, Ana's signed island, the
numbered hygiene card and the green WhatsApp dock could not be lifted onto another product unchanged. What reads as
generic is the motion: snaps, a browser-default ease on the FAQ plus, and hovers that barely show.

**Detector** (`detect.mjs` over `src/components`, `layouts`, `pages`: 0 findings; the browser detector injected into the
built page: 14 at 1280, 13 at 390):

| Finding | Ruling |
|---|---|
| `gpt-thin-border-wide-shadow` × 10 (every `.card`) | Reject: the card system (1 px edge plus `--shadow-card`) is DESIGN.md's and ruling 8's; the critic called the islands' elevation fine. |
| `cream-palette` (ground `#f5e8e2`) | Reject: DESIGN.md's ground. |
| `low-contrast` 2.9:1 on the signature | False positive: the gold is a 2 px underline drawn as a background image, not a fill behind the text. |
| `cramped-padding` on `.btn` | False positive: the buttons are a fixed 52 px tall. |
| `cramped-padding` on `.faq__list` | False positive: ruled rows meet the card's edges by design; the summaries carry the inset. |
| `gradient-text` on `body` | False positive: the built CSS has no `background-clip` at all. |

**Findings, own review:**

1. The FAQ's keyboard focus ring shows only its top and bottom lines: `.faq__list { overflow: hidden }` cuts its sides
   (shot `faq-focus-1280.png`).
2. `Întreabă-mă pe WhatsApp` (the menu card's foot) and `Termeni și condiții` (Bun de știut) compute
   `text-decoration-line: none`: Tailwind's preflight sets `a { text-decoration: inherit }`. The approved twin
   underlines both (the foot link in gold ink at 3 px, the terms link in ink), and the foot rule still sets the colour
   and offset for a line that never draws. Today the terms link looks like the bold `24 de ore` beside it.
3. The docked bar slides in but vanishes in one frame when it hides: `visibility: hidden` applies at 0 ms, so the
   320 ms slide runs invisibly (measured: hidden at 0 ms, opacity 0.47 at 100 ms).
4. The help card is 1.03:1 on its band and leans on its edge and shadow.
5. The header nav does not mark the section on screen.
6. Three looks for "Programează-te" (blush pill, green, rose-brown) (the critic's note of 2026-11-13).
7. The gallery photos zoom on hover but open nothing.
8. The motion strays and the green hover the brief already lists (items 1 to 5).

**Picks (three, inside the fence):**

- **A. The FAQ ring keeps its sides.** Rubric: heuristic 1, Visibility of system status (the keyboard's current
  location must show; Sam, the keyboard persona). The card stops clipping (`overflow` back to visible) and the first and
  last rows round their own corners, so the global ring draws whole, unchanged.
- **B. The two inline links get their underline back.** Rubric: heuristic 4, Consistency and standards (platform
  convention: a link inside a sentence is underlined). This restores the approved twin's look; the foot link's line
  fades to ink on hover like `.link`.
- **C. The dock slides out as it slides in.** Rubric: heuristic 1, Visibility of system status (the bar should show
  where it went). `visibility` joins the dock's transition, so it turns hidden at the end of the slide (and of the
  200 ms fade under reduced motion).

**Rejects:** 4, ruling 8 asked for the card shadow and the shots show the help card reads as an island at both widths;
6, the colours are DESIGN.md's rules (green the only filled button, rose-brown on blush); 7, this brief's item 4 keeps
the zoom on fine pointers; 5 is a feature (a scroll spy), outside the fence, so it goes to the owner as a question.

Questions skipped: a builder run, with the brief settling the scope (at most three picks, inside the fence); the one
finding outside the fence goes to the owner on the board.

### What was built (step 2)

- **Motion tokens** on `:root` in `global.css`: `--ease-house`, `--dur-quick` 160 ms, `--dur-base` 240 ms, `--dur-slow`
  320 ms. Under reduced motion the three durations become `0s`, so colour changes are instant. Lifts, presses, the
  arrow and the zoom sit behind `no-preference`.
- **1. FAQ.** `::details-content` with `interpolate-size: allow-keywords` on `.faq__item`, as the brief sets it. The
  plus turns over `--dur-base`, and the row tints to `--color-surface` over `--dur-quick`. The tint applies only under
  `(hover: hover)`, so a tap on the phone leaves no stuck tint.
- **2. Buttons.** `--color-whatsapp-deep` is `#0b6a31` (1.34:1 from rest; the label measures 6.59:1). Hover also brings a
  1 px lift on hover-capable pointers and `--shadow-glow-hover`. The booking card (`.wa-card`, a `.btn-whatsapp`
  without `.btn`) gets the same hover, fade and press. Before, it snapped and did not press. `.btn-line`, `.call-wide`
  and the dock's round call button ink their edge and fill with `--color-surface` (the dock's call only under
  `(hover: hover)`, since a tap would leave it stuck). Every button drops 1 px when pressed.
- **3. Links.** `.link` fades its underline, and its arrow moved to the house curve. The header nav fades in a
  `surface-container` pill (1.08:1 on the header; it reads in the hover shot). Footer, Contact `a.big` and the legal
  back link fade an underline in from transparent. The legal text's links fade their colour, and the social icons fade
  their wash.
- **4. Gallery.** The zoom happens only under `(hover: hover) and (pointer: fine)`, still 500 ms, now on
  `var(--ease-house)`.
- **5. One curve.** The menu button and its close button use `duration-(--dur-quick) ease-(--ease-house)`. The Drawer
  moves from `duration-300` and the default ease to `--dur-slow` on the house curve. The menu links' stray
  `color_150ms` became `--dur-quick`, and the menu's pill gets its background fade back. The kept motions now read `var(--ease-house)` and keep their timing.
- **Picks A to C** as listed above. The FAQ card's `overflow: hidden` is gone and its first and last rows round their
  own corners, so the ring draws whole. `.menu__foot a` and `.good a` are underlined again, as the twin draws them.
  The dock's `visibility` joins its transition: at 100 ms into the hide it is still visible at opacity 0.22, and it
  turns hidden at the end.

The acceptance grep (`git grep -n -e transition -e "duration-" -e "ease-" -- sites/saloon/src`) shows only the tokens
and these timings: the four kept motions, the gallery's 500 ms (the brief's item 4) and the Drawer's
`data-swiping:duration-0` (the panel follows the finger while it is being swiped).

### The FAQ check (step 3)

Chromium 153 at 1280 × 800, the second question ("Cât rezistă manichiura semipermanentă?"). The heights of the
`details` element were read inside one `page.evaluate`, at 0, 160 and 400 ms after the click:

| | 0 ms | 160 ms | 400 ms |
|---|---|---|---|
| Open, motion | 65 | 150.2 | 157 |
| Close, motion | 157 | 69.5 | 65 |
| Open, reduced motion | 157 | 157 | 157 |
| Close, reduced motion | 65 | 65 | 65 |

The answer rises fast and then settles, both ways. With scripts off, a click opens the answer (157 px). Find-in-page
was tested through a text-fragment link (`/#:~:text=Plata%20se%20face`), which opened only the last answer. Real
Ctrl+F was not automated and is the owner's look on the phone. At 390 a tap leaves the row untinted.

MDN's compat data, read 2026-12-04: `::details-content` ships in Chrome 131, Firefox 143 and Safari 18.4.
`interpolate-size` ships in Chrome 129, is in Safari's preview only, and is absent from Firefox. So Firefox and Safari
fade the answer and snap its height, as the brief expected.

### Checks (step 4)

- `e2e/saloon.spec.ts` has three new tests in "the FAQ answers". Under reduced motion the full answer shows in the
  same frame as the click. With motion, the answer starts at the question's height. Without scripts, a question still
  opens.
- `SITES=saloon npx playwright test -c e2e` after `npm run saloon:build:mock`: 39 passed and 267 skipped (other
  sites), exit 0, after the last change. Before the change: 33 passed. Brief 25's state test passes with the new hovers, and
  `floor-motion.spec.ts` finds no long or looping animation.
- Lowest ratios are unchanged: text 4.91, icon 3.68, edge 3.41, ring 4.33. The new hover rows: green label 6.59, its
  card icon 4.63, the nav pill 13.30, the FAQ row 14.31 with its plus at 5.39.
- `npm run check` exit 0, after the last change. The impeccable detector finds nothing in the source. In the built page it finds the same 14 and 13
  findings as before (the rulings table above), and nothing new.

### Shots (step 6)

Before and after, kept in the builder's scratch folder: the home page's first screen and full page at 1280 × 800 and
390 × 844 (light). Also an open FAQ row at both widths, the hero's green button at rest and hovered, the nav pill, the
FAQ row tint, the outlined button's hover, the two inline links and the FAQ focus ring. At rest the page is unchanged,
apart from the two restored underlines, and the full page keeps its height (6327 px at 1280).

### For the owner

- **Deploy:** `node cli.ts saloon deploy` from the vps-deploy checkout. Then open the FAQ on the Android phone: an
  answer should grow open and fold shut. While there, tap a green button and come back. If it stays dark green (a
  touch screen keeps the hover), say so and the green hover moves behind `(hover: hover)` like the FAQ tint.
- **Question:** should the header nav mark the section you are reading (a scroll spy)? The critique's finding 5 is a
  feature, so it was not built.

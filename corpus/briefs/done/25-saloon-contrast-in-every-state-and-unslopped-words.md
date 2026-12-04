# Task 25: saloon, the contrast re-checked in every state and the copy unslopped

**Depends on:** nothing.

**Builder:** Sonnet ([routing.md](../../routing.md)): one site's measured checks and a fixed list of copy rows.

**Before you start:** run `brief-board guide`, then `brief-board show 25`.

## Context

The owner, 2026-12-02: "For presentation saloon can you also re-check the contrast and unslop it. It looks good but I
feel like it needs some designer touch. Also smoother transitions on intrebari frecvente and other interactions."

This brief takes the contrast re-check and the words. The designer touch and the transitions are brief 26, which
builds on this one.

**The look has one theme.** The saloon is light only by decision ([DESIGN.md](../../../sites/saloon/DESIGN.md),
"Theme"; brief 06's owner answer of 2026-11-10). The only dark surface is the footer (`--color-inverse-surface`).
There is no dark mode to check.

**What was measured before.** Brief 06 scripted the built pages on 2026-11-13: text 4.91:1 at the lowest, icons
3.68:1, the focus ring at 3:1 or more. `e2e/floor-contrast.spec.ts` checks every text and icon pair on every page the
home page links to, at rest. It does not hover, focus or press anything, open a FAQ answer, open the phone menu, or look
at the docked bar's states.

**The tokens, computed for this brief (2026-12-02, WCAG 2.x formula, from `src/styles/global.css`).** Every text pair
the page draws passes AA:

| Pair | Ratio | Where |
|---|---|---|
| ink `#241914` on ground, band, card, blush | 14.31, 12.95, 16.80, 12.56 | body, headings |
| muted `#4f4442` on ground, band, card, blush | 7.83, 7.09, 9.19, 6.87 | ledes, answers, the FAQ help card |
| gold-ink `#7a6118` on card | 5.79 | prices (24 px), the hygiene numerals |
| secondary `#6f561a` on card, band | 6.81, 5.25 | menu subtitles, "Bun de știut" |
| rose-brown `#705955` on card | 6.33 | the FAQ plus (icon, needs 3:1) and the signature |
| `#5f4743` on blush | 6.23 | the loyalty heading |
| `#fffcfb` on WhatsApp `#118040`, on its hover `#0e7a37` | 4.91, 5.33 | the green buttons |
| inverse text `#ffede7`, `#dccbc4` on the footer `#3b2e28` | 11.52, 8.33 | footer |
| ink on blush-deep `#e8a6a0` | 8.49 | the header pill's hover |
| control edge `#86726e` on card, band | 4.43, 3.41 | `.btn-line`, `.call-wide` (needs 3:1) |

Pairs that would fail but aren't drawn: gold-ink as text on the band (4.47) or on blush (4.33). gold-ink lands there
only as the focus ring, which needs 3:1. Pairs that need no ratio: the card edge `outline-variant` (1.26 on the band,
1.64 on the card) sits beside `--shadow-card`; the blush help card on the band is 1.03:1 and the card shadow separates
it, which ruling 8 of `design/estate-redesign/saloon/critiques/saloon-controller.md` asked for. The WhatsApp hover is
1.08:1 against its rest colour, so the hover barely shows. That is a feel problem and brief 26 owns it.

So the text premise holds: the page is AA at rest. What's left to check is the states the spec doesn't reach.

**The words.** Brief 23 listed the saloon's tells in [todos/unslop-the-ui.md](../../todos/unslop-the-ui.md) ("saloon
site", 4 rows) and [wiki/ai-tells.md](../../wiki/ai-tells.md) (owner call 2, six lines). The owner's "unslop it" is
the go for this site.

## Decisions

All settled. None of them is open.

- **No token changes unless a measured pair fails.** The token table above passes. A failure found in a state gets the
  smallest fix inside the approved palette, and the change is listed in `docs/tokens.md` and DESIGN.md.
- **gold-ink stays `#7a6118`.** It fails as text on the band and on blush, but no text of that colour sits there.
  DESIGN.md gains the rule instead: gold-ink is text on the card and the ground only.
- **The state check becomes a test.** A new test in `e2e/saloon.spec.ts` measures the states the floor spec skips, so
  brief 26's motion work can't break them unseen. Minimums: 4.5:1 for text under 24 px (18.66 px bold), 3:1 for larger
  text, icons, control edges and the focus ring.
- **The four "saloon site" rows go in as the todo writes them.** Three replace a hyphen with the figure dash U+2012 in
  a range (`Luni‒Vineri`, `10:00‒16:00`, `2‒3 săptămâni`); one swaps English quotes for `„…”` in
  `Testimonials.astro:23`.
- **This overrides one DESIGN.md line.** "No dashes in rendered copy (hyphens only)" (DESIGN.md, Typography) becomes
  "Ranges take the figure dash U+2012 with no spaces; no em or en dash in copy; the legal pages' text is the
  exception". This is the estate's range convention (auto-service's ruling 1, subcort's copy). The hours label feeds
  only `hoursTable`, and the JSON-LD reads `opens` and `closes`, so no structured data changes.
- **Owner call 2 takes brief 23's recommendation.** Controller's call (owner may overrule): rewrite only the claims
  nobody can check and keep the first-person warmth. That means `Unghii care vorbesc despre tine`, Ana's sign-off,
  `Pun suflet în fiecare set de unghii` (`About.astro`) and `Ne ținem evidența, tu te bucuri de unghii frumoase.`
  (`Loyalty.astro`) stay. The six lines change as the wiki page proposes:

  | File and line | Today | Proposed |
  |---|---|---|
  | `src/content/site.ts:23` | `Manichiură personalizată lângă Târgu-Jiu, dedicată fiecărei cliente în parte.` | „Manichiură personalizată lângă Târgu-Jiu.” |
  | `src/content/faq.ts:17` | `Lucrez doar cu produse premium, profesionale, și pun accent pe igienă impecabilă: instrumentar sterilizat și consumabile de unică folosință acolo unde e cazul.` | „Lucrez cu produse profesionale. Instrumentarul este sterilizat, iar consumabilele sunt de unică folosință acolo unde e cazul.” |
  | `src/components/Sterilization.astro:22` | `Curățenie fără compromisuri` | „Cum lucrez curat” |
  | `src/components/Sterilization.astro:24` | `Sănătatea ta contează la fel de mult ca aspectul unghiilor. Iată cum am grijă de igienă la fiecare programare.` | „Iată ce fac pentru igienă la fiecare programare.” |
  | `src/content/services.ts:21` | `Construcție pe tipsuri sau șablon, pentru unghii rezistente și un aspect impecabil.` | „Construcție pe tipsuri sau șablon, pentru unghii rezistente.” |
  | `src/content/services.ts:28` | `French, babyboomer, ombre, pictură manuală: design-uri unice, adaptate stilului tău.` | „French, babyboomer, ombre, pictură manuală: design-uri adaptate stilului tău.” |

- **The WhatsApp bots stay out.** Their 21 rows and owner calls 3 to 5 (emoji, "cu drag" in the Meta templates, one
  name and one voice) wait. The owner asked about the presentation site. The bots run mock senders and deploy nowhere,
  and calls 3 to 5 are still unanswered.
- **The copy rules from the todo hold.** Every fact, number, price, hour and name stays. ș and ț take the comma below.
  `„…”` quotes stay. No English prose skill runs over the Romanian.

## Files you OWN

- `sites/saloon/src/content/site.ts`, `src/content/faq.ts`, `src/content/services.ts` (the copy lines above only)
- `sites/saloon/src/components/Sterilization.astro`, `src/components/Testimonials.astro` (copy only)
- `sites/saloon/src/styles/global.css` and component styles, only for a fix a failing measured pair needs
- `sites/saloon/DESIGN.md`, `sites/saloon/docs/tokens.md`, `e2e/saloon.spec.ts`
- corpus: `todos/unslop-the-ui.md`, `wiki/ai-tells.md` (the owner call 2 line only), `wiki/status.md`, `log.md`

## Files you must NOT touch

- `sites/saloon/marketing/bots/`, `src/content/site.local.ts` (gitignored real data), `public/images/real/`
- the legal pages' text, the opening hours' values, the phone and WhatsApp numbers
- motion and hover feel (brief 26), other sites, `churchix/`

## Steps

1. **Before.** `npm run saloon:build:mock`, then `SITES=saloon npx playwright test -c e2e floor-contrast`. Record the
   lowest text and icon ratios and the elements they belong to, on the phone and desktop projects.
2. **The states.** Add a test to `e2e/saloon.spec.ts` that measures, on the home page at 1280 × 800 and 390 × 844:
   - each button variant (`.btn-whatsapp`, `.btn-line`, `.btn-primary`, `.btn-pill`, `.call-wide`) at rest, hovered
     (desktop only) and focused with the keyboard: label against fill, and the ring against the surface behind it;
   - `.link`, the header nav links and the footer links, hovered and focused;
   - every FAQ answer, open; the help card;
   - the phone menu open (390 only) and the docked bar (390 only).

   Use the colour maths in `e2e/floor.ts` (`COLOR_MATHS`). Under reduced motion, so no transition is caught halfway.
3. **Fix** any pair under its minimum, the smallest change inside the approved palette. If nothing fails, change
   nothing and say so in the Outcome.
4. **DESIGN.md:** a short "Contrast" subsection under Color with the measured table: the pairs above plus the states
   from step 2, each with its ratio. Add the gold-ink rule (text on the card and the ground only). Replace the
   Typography line about dashes as the Decisions say.
5. **The words:** the four "saloon site" rows from the todo and the six lines above. Then
   `git grep -n -e premium -e impecabil -e compromis -e dedicată -e " - " -- sites/saloon/src`, which should print nothing
   (it prints the six lines today). `git grep` keeps the gitignored `site.local.ts` out of the output.
6. **Record:**
   - in the todo, mark the "saloon site" section done, with the date and this brief's number;
   - in `wiki/ai-tells.md`, replace owner call 2's "Choose" sentence with the answer, without adding lines (the page is
     at 198 of 200 body lines);
   - a status line, a log entry, the Outcome.
7. Shots for the Outcome: the home page at 1280 × 800 and 390 × 844, light (the only look), before and after.

## Acceptance

- [ ] `SITES=saloon npx playwright test -c e2e` passes after `npm run saloon:build:mock`: the floor specs, `saloon.spec.ts` and the new state test, on both projects.
- [ ] The Outcome lists the lowest text, icon, edge and ring ratios, at rest and in each state, with their elements.
- [ ] DESIGN.md has the contrast table, the gold-ink rule and the new range line. `docs/tokens.md` matches any token
      change, or the Outcome says none was needed.
- [ ] The ten copy changes are in. The step 5 grep prints nothing. No price, hour, name or
      number changed (`git diff` shows only the listed strings).
- [ ] The bots are untouched (`git diff --stat sites/saloon/marketing` is empty).
- [ ] `npm run check` exits 0. `bash corpus/lint.sh` passes.

## Owner steps

- After the build: `node cli.ts saloon deploy` from the vps-deploy checkout (a static site, real photos on the box). End
  move: `ready_for_deploy`.

## Owner decisions

- Asked 2026-12-02 (owner): "re-check the contrast and unslop it." The go for the saloon site's rows.
- Controller's calls (owner may overrule): owner call 2 takes brief 23's recommendation (claims out, warmth kept); the
  bots wait; ranges take the figure dash, overriding DESIGN.md's "hyphens only".

## Outcome (2026-12-04)

Built, Ready for deploy. No pair fell under its minimum in any state, so no token changed. The new test is "contrast
holds in every state the floor spec skips" in `e2e/saloon.spec.ts`: it measures label, fill, control edge and focus ring
for the five button variants, `.link`, the header nav, the footer links, every open FAQ answer with its summary, the help
card, the docked bar and the phone menu (hover on desktop only, keyboard focus, no transition running). DESIGN.md has the
"Contrast" table, the gold-ink rule and the new range line; `docs/tokens.md` says no token changed. The ten copy rows are in
(the step 5 grep prints nothing); the bots are untouched.

Lowest ratios (both projects agree; minimums 4.5 for text, 3 for icons, edges, rings):

| Kind | Rest | Hover | Focus | Element |
|---|---|---|---|---|
| Text | 4.91 | 5.33 | 4.91 | `#fffcfb` on WhatsApp green (hero button, booking card, dock) |
| Icon | 3.68 | 3.93 | 3.68 | the WhatsApp icon in the booking card's tile |
| Edge | 3.41 | 12.95 | 3.41 | `.btn-line` (Instagram, Sună-mă); `.call-wide` 3.77 |
| Ring | none | none | 4.33 | gold ink on blush (loyalty button, FAQ help link); 4.54 in the phone menu |

Text in the other states: open FAQ answers 9.19, help card 6.87, header nav 7.83, phone menu links 12.56, footer 11.52.
Before the change the floor spec read 4.91 text and 3.68 icon; after, the same.

Commits: `7cefc39` (state test and the ten copy rows), `2603884` (DESIGN.md, tokens.md, todo and wiki records),
`98e2ce8` (Prettier on one line). Shots before and after (home first screen, 1280 and 390, light) were taken into the
scratch folder; only the ten strings moved, and nothing else on the page changed.

**Owner steps:** `node cli.ts saloon deploy` from the vps-deploy checkout.

**For brief 26:** the state test turns transitions off and uses reduced motion, so a new hover or focus style is measured
as its end state; keep the minimums above. The WhatsApp hover is still only 1.08 against its rest colour.

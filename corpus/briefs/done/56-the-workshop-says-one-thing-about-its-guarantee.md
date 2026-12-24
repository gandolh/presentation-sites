# Task 56: The workshop says one thing about its guarantee

**Depends on:** nothing. Briefs 53, 54 and 55 change none of the files below.

**Builder:** Sonnet or Opus: fixed strings, one small spec and a social card to render again and check by eye.

**Before you start:** run `brief-board guide`.

Filed 2026-12-23 from an improvements sweep. The files were read again before filing and the card image was looked at.
Nothing was run. Line numbers are from that day.

## Context

The BMW workshop's site gives two different guarantees. The marketing text says 12 months on parts and labour. The
terms (`sites/auto-service/src/pages/termeni.astro:70-71`) and the FAQ
(`sites/auto-service/src/content/faq.ts:17`) say at least 2 years on parts that are not consumables. A visitor who
reads only the band sees a shorter guarantee on parts than the terms give.

The owner decided on 2026-12-23 to say both, in these words: "12 luni la manoperă, minim 2 ani la piese".

The guarantee is stated wrongly or in part in these places:

- `sites/auto-service/src/components/TrustBand.astro:5`, the band on the home page
- `sites/auto-service/src/components/Process.astro:23`, the fifth step of "Cum lucrăm"
- `sites/auto-service/src/pages/servicii.astro:28`, the readout under the page title
- `sites/auto-service/src/content/faq.ts:17`, the answer, also sent as `FAQPage` data by `Faq.astro:5-13`
- `sites/auto-service/scripts/og-card.html:33-34`, the source of the image shown when a link is shared
- `sites/auto-service/public/images/og-image.png`, that image (`Base.astro:21`), which shows the old words today
- `sites/auto-service/scripts/gen-placeholders.mjs:96`, which writes `public/images/og-image.svg:63`

No page title or meta description states a duration.

## Decisions

All settled. None is open.

- **The band.** Title `Garanție în scris`, note `12 luni la manoperă, minim 2 ani la piese`. The title is as short
  as the other three, and the note holds the owner's words whole.
- **The step.** Body `Cu factură și certificat de garanție. 12 luni la manoperă, minim 2 ani la piese.`, read
  `garanție`. The `.read` cell holds a word or two, so the durations go in the body.
- **The readout.** Two items: `garanție 12 luni la manoperă` and `minim 2 ani la piese`. Below 960 px each item is
  `white-space: nowrap` (`src/styles/global.css:1158-1161`), and one item of 50 characters can pass the 350 px there.
- **The FAQ answer.** `Da. 12 luni la manoperă, minim 2 ani la piese. Termenul pentru piese este cel legal și se
  aplică pieselor care nu sunt consumabile. Primești factură și certificat de garanție la fiecare lucrare.` (one line
  in the code). It keeps the limit on consumables and replaces "conform politicii atelierului" with the duration.
- **`faq.ts:25` stays.** It says what the guarantee covers for a customer's own parts and names no duration.
- **Both social cards** say `Atelier independent de familie, deviz scris în avans.` and, on the next line,
  `Garanție 12 luni la manoperă, minim 2 ani la piese.` Both facts don't fit after the old sentences: the text must
  end above the button and left of the dial. "Independent" stays, because the workshop is not a BMW dealer.
- **The PNG is rendered again with the font it was made with.** The card names Hanken Grotesk, which left the
  dependencies with the redesign. Fetch version 5.3.0 for the render only, because a fallback font would change the
  card's look. Add no dependency.
- **The legal pages don't change.** Brief 05 left legal text as the owner's call. `termeni.astro:75-76` gives no
  duration for labour, so it does not contradict the new words.

## Files you OWN

- `sites/auto-service/src/components/TrustBand.astro`, `sites/auto-service/src/components/Process.astro`,
  `sites/auto-service/src/pages/servicii.astro`, `sites/auto-service/src/content/faq.ts`
- `sites/auto-service/scripts/og-card.html`, `sites/auto-service/scripts/gen-placeholders.mjs`
- `sites/auto-service/public/images/og-image.png`, `sites/auto-service/public/images/og-image.svg`
- `e2e/auto-service-guarantee.spec.ts` (new)

## Files you must NOT touch

- `termeni.astro`, `confidentialitate.astro`, `cookie-uri.astro`, `sites/auto-service/docs/LEGAL.md`
- `global.css` and any `package.json` or lockfile

## What to do

1. Write `e2e/auto-service-guarantee.spec.ts` and see it fail. Skip other sites as
   `e2e/auto-service-job-card.spec.ts:4-6` does. Over every page from `pagesOf` (`e2e/floor.ts`), read the body's
   `textContent` and check that each "12 luni" is followed by " la manoperă". Check too that `/` and `/servicii/`
   both hold "12 luni la manoperă" and "minim 2 ani la piese".
2. Put the strings above in the four source files.
3. In `gen-placeholders.mjs`, replace the text of lines 95 and 96 with the two card sentences. From
   `sites/auto-service`, run `node scripts/gen-placeholders.mjs`. `git diff` must show only those two lines changed in
   `og-image.svg`, and `favicon.svg` unchanged.
4. Get the font: `npm pack @fontsource-variable/hanken-grotesk@5.3.0` into a new temporary directory, unpack it, and
   copy its `files/` to `node_modules/@fontsource-variable/hanken-grotesk/files/` at the repo root.
5. Before editing the card, render it to a temporary file and compare it with the committed PNG. They must look the
   same. If they don't, stop and report it.

   `google-chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1
   --window-size=1200,630 --virtual-time-budget=3000 --screenshot=<file> file://<absolute path of og-card.html>`

6. In `og-card.html`, make the paragraph the two card sentences with a `<br>` between them. Render it over
   `public/images/og-image.png`.
7. Remove the `hanken-grotesk` folder you added under `node_modules`.

## Acceptance

- The new spec fails before the change and passes after it, on the phone and the desktop.
- `SITES=auto-service npm run test:e2e` passes, with `floor-overflow.spec.ts` unchanged.
- The new `og-image.png` is 1200 by 630. Looked at beside the old one, only the paragraph differs: two lines, clear of
  the button and the dial, in the same font. In `og-image.svg`, rendered, both lines end left of the dial.
- Screenshots at 390 px and 1280 px of the band, the fifth step and the `/servicii/` readout show no clipped text.
- The diff touches no legal page.
- `npm run check` exits 0. Deploy step: `auto-service`, the owner's.

## Outcome (2026-12-24)

Built in the commit ending "(brief 56)".

- The band, the fifth step, the `/servicii/` readout (two items) and the FAQ answer, with its `FAQPage` data, say the
  owner's words. Both social cards carry the two new sentences; `favicon.svg` and the legal pages did not change.
- `e2e/auto-service-guarantee.spec.ts` was red on phone and desktop on `/`, and passes with the change.
- Before the edit, the card rendered with Hanken Grotesk 5.3.0 looked the same as the committed PNG. After it only the
  paragraph differs. The font was fetched for the render and removed again.

**Owner step:** `node cli.ts auto-service deploy`.

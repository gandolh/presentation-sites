# Task 64: The parish's pages are read for glued words

**Depends on:** 63.

**Builder:** Sonnet: one spec copied into another test folder, and one missing space.

**Before you start:** run `brief-board guide`.

Filed 2026-12-24 from this repo's open todos, which the owner had read and asked to be built: stored data stays as it
is, and nothing a person sees changes without an approved drawing. The code was read again before filing. Line numbers
are from that day.

## Context

The check for words that lost their space runs on six sites and never on the parish's. The parish's pages are written
the
same way and built with the same version of Astro, so they can lose a space in the same way.

`e2e/playwright.config.ts:3-10` lists the six sites of the root. The parish has its own tests in `churchix/e2e`, with
its own
`floor-contrast`, `floor-focus`, `floor-motion` and `floor-overflow` specs, and no `floor-words`. So of the root's
floor specs
only this one is missing there. The built pages of 2026-12-24 were read with a small script and show no glued word, so
the
check should pass at once.

One such fault waits in a sentence no page shows yet.
`churchix/packages/ui/src/components/GivingChannels.astro:169-170` breaks
the line between the SMS word and "la numărul", and Astro drops that space. A parish that sets an SMS number would
read
"Trimite CUVÂNTla numărul". Shown by compiling the file with the compiler the site uses. The spec doesn't see it: the
word
stands in a `span`, and today's content has no SMS number.

## Decisions

All settled. None is open.

- **The spec is copied into `churchix/e2e`,** not reached from the root. `churchix/` is its own npm project with its
  own
  config, and its four other floor specs are copies too.
- **It uses `pagesOf` and `open` of `churchix/e2e/floor.ts`,** as its neighbours do.
- **The list of names in the third shape is the parish's own.** It starts empty.
- **If a page fails, the page gets its space** (`{" "}`), and no word changes. It brings back what the sentence was
  written to
  say, so it needs no drawing.
- **The SMS sentence gets its `{" "}` now,** by hand, before a parish needs it.
- **The root's config doesn't learn about the parish.**

## Files you OWN

- A new spec beside `churchix/e2e/floor-overflow.spec.ts`
- `churchix/packages/ui/src/components/GivingChannels.astro` (one space)

## Files you must NOT touch

- `e2e/`, `churchix/e2e/floor.ts`, `churchix/e2e/playwright.config.ts`
- The parish's pages and the rest of `churchix/packages/ui/`, apart from a missing space the spec finds

## What to do

1. Copy the spec and put `open(page, path)` in place of its own two lines that open a page.
2. Run it. Then take the space out between the town and the country in the footer
   (`churchix/packages/ui/src/components/Footer.astro:66`), see the spec fail on every page, and put it back.
3. Give the SMS line its space. Look at it once on `/donatii` with a made-up word, number and sum in the parish's
   content, a
   change that isn't committed.

## Acceptance

- `npm run test:e2e` in `churchix/` passes, the new spec on the phone and the desktop and the others unchanged.
- The outcome quotes the failure of step 2, with the page and the words, and the SMS sentence as the page shows it in
  step 3.
- The built pages with today's content are the same before and after, byte for byte.
- `npm run check` exits 0 in `churchix/`.

## Outcome (2026-12-25)

Built in the commit ending "(brief 64)".

- `churchix/e2e/floor-words.spec.ts` is the root's spec with `open` and `pagesOf` of its neighbours and an empty list of
  names. It passed at once on every page, on the phone and the desktop.
- **Step 2.** With the space between the town and the country out of the footer, the plain-text test failed on all 11
  pages it reads: `/`, `/despre`, `/program`, `/anunturi`, its two announcements, `/pomelnice`, `/contact`, `/donatii`,
  `/termeni` and `/confidentialitate`, each with `jud. Bacău,|România`. With the comma out too it said
  `jud. Bacău|România`, which is the third shape.
- **Step 3.** With a made-up word, number and sum, `/donatii` read "Trimite BISERICAla numărul 8800 pentru a dona 2 euro."
  and reads "Trimite BISERICA la numărul 8800 pentru a dona 2 euro." now, at 1280 and 390 px. That content isn't in git.
- `GivingChannels.astro` gained one space. Prettier then moved the line break after "la numărul".
- With today's content the 31 built files are the same before and after, byte for byte.
- `npm run test:e2e` in `churchix/`: 105 passed, 53 skipped by design, none failed. That run held task 65's spec too.

**Owner step:** `node cli.ts churchix deploy`, with the next change to the parish's site. No page changed.

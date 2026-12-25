# Task 63: The words check reads plain text too

**Depends on:** none.

**Builder:** Sonnet: one more rule in one browser spec, with the four known cases to try it on.

**Before you start:** run `brief-board guide`.

Filed 2026-12-24 from this repo's open todos, which the owner had read and asked to be built: stored data stays as it
is, and nothing a person sees changes without an approved drawing. The code was read again before filing. Line numbers
are from that day.

## Context

A check in the browser tests looks for words that lost the space between them. It sees only the words beside a link or
an
emphasis. Two plain values that stand side by side, or a value beside plain text, can lose their space and nothing
fails.

`e2e/floor-words.spec.ts:18-34` reads the neighbours of each `a`, `strong`, `b`, `em` and `code`. Brief 54 added 53
spaces,
and the check could see 49 of them. The other four had plain text on both sides: the county and the country in
`sites/saloon/src/pages/confidentialitate.astro:34` and `sites/auto-service/src/pages/confidentialitate.astro:34`, the
company's name before a bracket in `sites/subcort/src/pages/termeni.astro:14`, and "Reg. Com.:" before the number in
`sites/subcort/src/pages/confidentialitate.astro:56`. All four are right today.

The rule below was tried with a small script on the built pages of the seven sites of 2026-12-24 (32 pages). The first
two
shapes appear nowhere. The third gives four names and nothing else: BavAuto, WhatsApp, ImbatranimOS and daedalOS.

## Decisions

All settled. None is open.

- **A second test in the same file reads the page's text** and fails on three shapes:
  1. a letter, a figure or a full stop directly before an opening bracket;
  2. a comma, a semicolon, a colon, an exclamation mark, a question mark, a closing bracket or a closing quote
     directly before
     a letter;
  3. a small letter directly before a capital one, apart from a short list of names in the test.
- **The page, not the source.** The page is what a visitor reads. In the source, a value at the end of a line looks
  the same in
  a tag's attributes and in a sentence, so a search there gives only false alarms.
- **Neighbouring pieces of text are joined, and comments between them are skipped.** React writes a comment between
  two values.
- **`script`, `style`, `code` and `pre` are left out,** where these shapes are normal.
- **A figure beside a letter is not a shape.** Prices, engine codes and phone placeholders have it ("N47", "07XX",
  "m²"), so a
  value like "12" glued to "luni" stays unseen. The test's name says what it reads.
- **The first test stays as it is.**
- **If a page fails, the page gets its space** (`{" "}`), and no word changes. That brings back what the sentence was
  written to say, so it needs no drawing.

## Files you OWN

- `e2e/floor-words.spec.ts`

## Files you must NOT touch

- `e2e/floor.ts`, the sites' pages (apart from a missing space the new test finds), `churchix/`

## What to do

1. Write the test and see it pass on all six sites.
2. Take each of the four spaces out in the source, one after the other, and see the test name the page and the words.
   Put
   each one back.

## Acceptance

- `npm run test:e2e` passes on all six sites, on the phone and the desktop, with the first test unchanged.
- The outcome quotes the four failures of step 2, one line each.
- `git diff` shows no page changed, or only added spaces, listed in the outcome.
- `npm run check` exits 0.

## Outcome (2026-12-25)

Built in the commit ending "(brief 63)". No page changed: no page had a missing space.

The second test passes on the six sites, on the phone and the desktop, 24 runs with the first one. The first test is as
it was. With each of the four spaces taken out, one at a time, the first test stayed green and the new one failed on both
screens:

- saloon, `/confidentialitate`: `ârgu-Jiu, jud. Gorj,|România`
- auto-service, `/confidentialitate`: `ârgu-Jiu, jud. Gorj,|România`
- subcort, `/termeni`: `către Subcort S.R.L.|(„Subcort").`
- subcort, `/confidentialitate`: `0000000 · Reg. Com.:|J18/000/2024 · Str. `

The third shape, a small letter before a capital one, was seen to fail in the parish's copy of the spec, in
task 64.

**What it doesn't see:** a straight closing quote before a letter, because the same mark opens a quote; an apostrophe
before a letter; and words on the two sides of a `span`, which are not neighbouring pieces of text.

**The rest of `npm run test:e2e`:** every spec of the five other sites passes. On tavi three tests fail, and none of
them reads a file this brief changed:

- "the footer holds the name, the repair line and Tavi's line as a dashed placeholder" waits for a box that
  [task 44](44-tavi-the-footer-gets-its-line.md) took off the page on 2026-12-14.
- "the view asks for no frame over 2 s" and "ticks six times a second at 1×" count 3 where they want more than 5. The
  test browser draws the 3D view in software, and the laptop was busy with other work.

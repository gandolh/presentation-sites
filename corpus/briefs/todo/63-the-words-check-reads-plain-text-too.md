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

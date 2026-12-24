# Task 54: Words that lost the space between them

**Owner's yes:** 2026-12-23, to editing the legal pages for this task. Brief 05 left the legal text as the owner's
call, and this task changes it: only spaces, no word.

**Depends on:** none.

**Builder:** Sonnet: 53 small edits by a list, and one test.

**Before you start:** run `brief-board guide`.

Filed 2026-12-23 by the third improvements sweep over the estate's repos. The code was read again before filing. Line
numbers are from that day.

## Context

On the salon's home page the loyalty offer reads "primești20% reducere" and "primiți amândouă10% reducere". The same
fault stands in 53 places on three sites, most of them on the legal pages: "reprezintă ocerere de programare",
"conformLegii nr. 506/2004", "Email:contact@…".

Since version 7 Astro drops the white space at a line break beside a tag, as React does. Prettier breaks long lines
exactly there. So a sentence that wraps before `<strong>` or `<a>` loses its space in the built page, and nothing in
the source looks wrong. Brief 05 saw it on two pages and left it, because the legal text was out of its scope. Counted
on the built sites on 2026-12-23: saloon 23, auto-service 22, subcort 8, and none on tractari, tavi and imbatranimos.

## Decisions

All settled. None is open.

- **Write `{" "}` at each place.** These files already do that elsewhere.
- **Not `compressHTML: true`.** It was tried on all six sites. It brings back 47 of the 53 and puts a space before the
  full stop in 7 other places ("Litigiilor (SAL) .").
- **Six are typed without a space** in the source and get one: `reprezintă o<strong>` and `·<a` in `termeni.astro` of
  saloon and of auto-service, and `jud. {site.county},{site.country}` in `confidentialitate.astro` of both.
- **No word changes.** Only spaces do.
- **A floor spec guards it:** `e2e/floor-words.spec.ts`. On every page it takes each inline `a`, `strong`, `b`, `em`
  and `code` and fails when a letter or figure on one side touches a letter, a figure or a closing mark on the other.
  It skips a parent laid out as flex or grid, and an element with its own margin or padding on that side.

## Files you OWN

- `sites/saloon/src/components/Loyalty.astro`
- `sites/saloon/src/pages/termeni.astro`, `sites/saloon/src/pages/confidentialitate.astro`,
  `sites/saloon/src/pages/cookie-uri.astro`, and the same three pages under `sites/auto-service/src/pages/` and
  `sites/subcort/src/pages/`
- `e2e/floor-words.spec.ts` (new)

## Files you must NOT touch

- Every `astro.config.mjs`, `vendor/`, `churchix/`, `sites/design-study/`

## What to do

1. Write the spec first and see it fail. It finds 49 of the 53.
2. Fix those. Then fix the four it can't see, because plain text stands on both sides: `{site.county},{site.country}`
   in both files, `{site.legal.legalName}` before `(„Subcort")` in subcort's `termeni.astro`, and `Reg. Com.:` before
   `{site.legal.regNumber}` in subcort's `confidentialitate.astro`.
3. Compare the text of the built pages before and after.

## Acceptance

- The spec passes on all six sites, on the phone and the desktop.
- The text of the built pages differs from before only by added spaces: 53 of them.
- `npm run check` exits 0. Deploy step: `saloon`, `auto-service` and `subcort`, the owner's.

## Outcome (2026-12-24)

Built in the commit ending "(brief 54)".

- 53 spaces added: saloon 23, auto-service 22, subcort 8. The text of the built pages before and after differs by those
  53 insertions and nothing else (mock images, the committed site data).
- `e2e/floor-words.spec.ts` was red on the three sites before the edits and passes on all six, phone and desktop.
  It counts "·" and closing punctuation before an element, and reports a boundary once when both elements see it.

**Owner step:** `node cli.ts saloon deploy`, `node cli.ts auto-service deploy` and `node cli.ts subcort deploy`.

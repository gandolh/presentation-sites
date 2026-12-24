# Task 55: The workshop's legal pages describe the site that exists

**Owner's yes:** 2026-12-23, to editing the legal pages for this task. Brief 05 left the legal text as the owner's
call, and this task changes it: it removes sentences about a form, a gallery and a company the site doesn't have, and
nothing else.

**Depends on:** [task 54](../done/54-words-that-lost-the-space-between-them.md). Both edit the same pages.

**Builder:** Sonnet: sentences to remove by a list.

**Before you start:** run `brief-board guide`.

Filed 2026-12-23 by the third improvements sweep over the estate's repos. The code was read again before filing. Line
numbers are from that day.

## Context

The BMW workshop's privacy page tells visitors that their messages go to a company called Formspree through
"formularul de pe site". The site has no form and sends nothing to that company.

The pages were written for a quote form that was never built. `sites/auto-service/docs/STATUS.md:68` says it never
existed in the code, and `PRODUCT.md:29` says there is none by decision. A privacy page has to name who receives the
data, so a wrong name there is worse than a wrong sentence elsewhere. What is untrue today:

- `confidentialitate.astro:51` (the form), `:100` (offers, if you tick a box in the form), `:117-123` (Formspree as a
  processor), `:140` (Formspree in the transfer to the USA)
- `termeni.astro:62` (the form), `:98` (the photos in the gallery: there is no gallery)
- `cookie-uri.astro:40` (a static picture of the place: the panel shows an icon and two buttons)

The salon's three legal pages have one more fault. Their first link, "Sari la conținut", points to `#acasa`, which
only the home page has. Pressed there, it goes nowhere, and the next Tab lands in the header again.

## Decisions

All settled. None is open.

- **Only what is untrue goes.** Every other sentence stays word for word.
- **`confidentialitate.astro`:** "prin formularul de pe site, WhatsApp, telefon sau email" becomes "prin WhatsApp,
  telefon sau email". The offers row and the Formspree item are removed. "Formspree și WhatsApp/Meta sunt companii din
  SUA. Transferul datelor către acestea" becomes "WhatsApp/Meta este o companie din SUA. Transferul datelor către
  aceasta", as the salon's page already says.
- **The right to withdraw consent stays**, without "(pentru oferte și noutăți)", here and on the salon's page. Neither
  site asks for that consent.
- **`termeni.astro`:** "Un apel, un mesaj WhatsApp sau formularul de pe site reprezintă" becomes "Un apel sau un mesaj
  WhatsApp reprezintă". The sentence about the gallery is removed.
- **`cookie-uri.astro`:** "vei vedea o imagine statică a locației; harta interactivă" becomes "harta interactivă".
- **`documentsUpdated` in both `site.ts` files becomes the day of the change**, in the same form as today.
- **The salon's skip link points to `#main`,** and the home page and `LegalLayout.astro` both carry that id on their
  `<main>`. The section `#acasa` keeps its id for the menu.

## Files you OWN

- `sites/auto-service/src/pages/confidentialitate.astro`, `sites/auto-service/src/pages/termeni.astro`,
  `sites/auto-service/src/pages/cookie-uri.astro`, `sites/auto-service/src/content/site.ts` (`documentsUpdated`),
  `sites/auto-service/docs/LEGAL.md`
- `sites/saloon/src/pages/confidentialitate.astro`, `sites/saloon/src/pages/index.astro`,
  `sites/saloon/src/layouts/Base.astro`, `sites/saloon/src/layouts/LegalLayout.astro`,
  `sites/saloon/src/content/site.ts` (`documentsUpdated`)
- `e2e/floor-focus.spec.ts`

## Files you must NOT touch

- `site.local.example.ts`, the guarantee clauses, the subcort and tractari pages

## What to do

1. Make the edits above.
2. In `sites/auto-service/docs/LEGAL.md` correct the lines that call the form and Formspree built, and drop the
   agreement with Formspree from the owner's list.
3. Extend the focus spec: on every page the skip link's target exists.

## Acceptance

- The built pages of auto-service hold neither "Formspree" nor "formular" nor "galerie".
- On all of saloon's pages the skip link moves the focus past the header.
- `npm run check` exits 0. Deploy step: `saloon` and `auto-service`, the owner's.

## Outcome (2026-12-24)

Built in the commit ending "(brief 55)".

- The sentences on the list left the workshop's three legal pages; no sentence was added. On the built pages nothing
  holds "Formspree", "formular" or "galerie", and the salon's text changed only in the date and the consent line.
- `documentsUpdated` reads "24 decembrie 2026" on both sites.
- The salon's skip link points to `#main`. The new test in `e2e/floor-focus.spec.ts` was red on `/termeni/` before the
  change. On the four salon pages, at 1280 and 390, Enter on the link and then Tab lands inside `<main>`.
- `sites/auto-service/docs/LEGAL.md` no longer calls the form or Formspree built, and the agreement with Formspree left
  the owner's list.

**Owner step:** `node cli.ts saloon deploy` and `node cli.ts auto-service deploy`.

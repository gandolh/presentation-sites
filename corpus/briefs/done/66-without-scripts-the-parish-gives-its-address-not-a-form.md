# Task 66: Without scripts the parish gives its address, not a form

**Drawing:** design/66-without-scripts-the-parish-gives-its-address-not-a-form/, approved 2026-12-25. Where a number
here and the drawing differ, the drawing wins.

**Depends on:** 65, whose server this one's test uses.

**Builder:** Sonnet: three classes and one sentence on one page, with a test.

**Before you start:** run `brief-board guide`.

Filed 2026-12-24 from this repo's open todos, which the owner had read and asked to be built: stored data stays as it
is, and nothing a person sees changes without an approved drawing. The code was read again before filing. Line numbers
are from that day.

## Context

A visitor whose browser runs no scripts would fill in the parish's prayer form, press "Trimite mesajul" and get an
empty mail.
The line above the form promises a mail with the message in it. It is rare, and it can't happen today: the parish has
no email
address yet, so the page shows a note and no form.

`churchix/apps/parohia-harlesti-bacau/src/pages/contact.astro:101` gives the form the action `mailto:` and the
address. The
script in lines 167-191 builds the real mail. Without it the browser puts the field names (`nume`, `email`, `mesaj`)
behind the
address, and a mail app ignores them. Line 99 says "„Trimite mesajul” deschide aplicația dumneavoastră de email, cu
mesajul
completat." Read in the code; the builder of brief 53 saw the query the browser writes.

The map on the same page already behaves well without scripts: `churchix/packages/ui/src/islands/MapConsent.tsx:45`
and line 57
hide the button and its sentence with `noscript:hidden`, and what stays is true.

## To draw first

The contact page with an email address set and scripts off, at 1280 and 390 px, beside the same page with scripts on:

- The heading "Cerere de rugăciune" and the line "Ne puteți trimite o cerere de rugăciune sau un mesaj." stay.
- In the white card the form, its button and the sentence about the mail app are gone. One sentence stands there:
  "Scrieți-ne
  la" and the address as a link.
- The line under the page's title says "Adresa parohiei și harta.", as it does today without an address.

With scripts on nothing changes.

## Decisions

All settled. None is open.

- **The form is hidden, not repaired.** With fields named `subject` and `body` a browser could fill the mail without a
  script,
  but the visitor's name would be lost, and in a prayer request the name matters.
- **Tailwind's `noscript:hidden` hides and `hidden noscript:block` shows,** as the map's card does it. No `noscript`
  tag.
- **The words are ones the page has already:** "scrieți-ne la" and the address stand in the box under the form (lines
  127-132).
- **With no address set the page stays as it is today,** with scripts and without.

## Files you OWN

- `churchix/apps/parohia-harlesti-bacau/src/pages/contact.astro`
- The spec that 65 adds
- `churchix/corpus/wiki/design-system.md` (the sentence about the contact form)

## Files you must NOT touch

- `churchix/packages/ui/src/lib/prayer-mail.ts`, `churchix/apps/parohia-harlesti-bacau/src/content/site.json`,
  `churchix/e2e/contact.spec.ts`

## What to do

1. Show the fault first: with an address set and scripts off, press the button and read the address the browser is
   asked for. If
   it holds the message in a form a mail app reads, stop and write that down.
2. Write the test: with scripts off the page has no visible form and one link to the address in that card.
3. Make the change and compare with the drawing.

## Acceptance

- The built page or window is captured beside the pictures in
  `design/66-without-scripts-the-parish-gives-its-address-not-a-form/`, and the outcome names every difference.
- With an address set and scripts off the page looks like the drawing at 1280 and at 390 px. The captures lie beside
  the
  drawing's in the outcome.
- With scripts on, captures of the page before and after are the same, with an address and without.
- `npm run test:e2e` in `churchix/` passes with `churchix/e2e/contact.spec.ts` unchanged.
- `npm run check` exits 0 in `churchix/`. Deploy step: `churchix`, the owner's.

## Outcome (2026-12-25)

Built in the commit ending "(brief 66)".

- **The fault first.** With an address set and scripts off, the button asked the browser for
  `mailto:parohia@exemplu.test?nume=Ana&email=&mesaj=Pentru+s%C4%83n%C4%83tate.`: no `subject` and no `body`, so a mail
  app opens an empty mail.
- The new test, "without JavaScript, gives way to the parish's address", was red before the change. It was red again with
  the form's class out and with the title line's class out. With the new sentence shown to everybody, the test of the
  form with scripts on was red.
- **Against the drawing:** at 1280 px and on the phone the built page, with the drawing's address, is the same picture.
  The largest difference of one pixel is 18 of 255, from the drawing's compression. One difference in size: the wide
  drawing stops 10 rows, 5 px, before the page's end.
- **With scripts on** the page is the same pixel for pixel before and after, with an address and without one, at 1280 and
  390 px. Without an address it is the same with scripts off too, and every built page has the same HTML apart from the
  style sheet's name.
- **One file more than the list above.** The line under the title is a text the page hands to
  `churchix/packages/ui/src/components/PageShell.astro`, which could hold only one wording. It has a `lede` slot now; the
  six other pages that hand it a text are unchanged.
- `npm run test:e2e` in `churchix/`: 106 passed, 53 skipped by design, `contact.spec.ts` unchanged. `npm run check` exits
  0 there.
- The captures were compared outside the repo and aren't in git.

**Owner step:** `node cli.ts churchix deploy`. Nobody sees a difference until the parish has an email address.

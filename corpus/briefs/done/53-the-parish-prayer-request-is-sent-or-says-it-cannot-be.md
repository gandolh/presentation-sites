# Task 53: The parish's prayer request is sent, or the page says it can't be

**Drawing:** design/53-the-parish-prayer-request-is-sent-or-says-it-cannot-be/, approved 2026-12-23. Where a number here
and the drawing differ, the drawing wins.

**Depends on:** none.

**Builder:** Sonnet: one page, one small function and its tests.

**Before you start:** run `brief-board guide`.

Filed 2026-12-23 by the third improvements sweep over the estate's repos. The code was read again before filing. Line
numbers are from that day.

## Context

A visitor writes a prayer request on the parish's contact page and presses "Trimite mesajul". The page reloads, the
fields are empty, nothing is said, and the message is gone.

The parish has no email in `churchix/apps/parohia-harlesti-bacau/src/content/site.json` (`"email": ""`). In that state
`contact.astro:95-100` builds a form with `method="post"` and no `action`. A static server answers a POST with 405.
The page's router then loads the page again, so the visitor sees an empty form and no error. With scripts off the
visitor sees the bare 405. `churchix/corpus/wiki/design-system.md` calls this form a placeholder. Two other things on
these pages fail the same way:

- **When an email is set**, the form's `mailto:` address keeps none of its own text. The browser replaces `?subject=…`
  with `?nume=…&email=…&mesaj=…`, which a mail program ignores. The visitor gets an empty email, while the page says
  "s-a deschis cu mesajul completat".
- **On `/donatii`** the button "Descarcă formularul" links to `/formular-230.pdf`. `public/` holds no such file, so it
  answers 404.

`PomelnicForm.tsx` already handles its own missing address well: a note says that sending online isn't available yet.

## Decisions

All settled. None is open.

- **With no email, the form isn't shown.** A note stands in its place, in the look of the note in `PomelnicForm.tsx`:
  "Trimiterea mesajelor nu este încă disponibilă pe acest site. Cererile de rugăciune se primesc la biserică." The
  page's lead then says only "Adresa parohiei și harta.", and the line "Ne puteți trimite o cerere de rugăciune sau un
  mesaj." goes too.
- **With an email, a script builds the address** with the subject "Cerere de rugăciune" and a body that holds the
  name, the email and the message. Each part goes through `encodeURIComponent`.
- **Not `enctype="text/plain"`.** It was tried: Chromium breaks "ț" and "ă" in the body and turns "&" into a line
  break.
- **The words after sending claim less:** "Dacă aplicația de email s-a deschis, verificați mesajul și apăsați
  „Trimite” acolo. Dacă nu s-a deschis, scrieți-ne la" and the address as a link. The form stays usable and gets no
  `aria-hidden`, because its fields can still take the focus.
- **`form230Url` leaves `site.json`** until the parish has the file. The card and its text stay, and the component
  already leaves the button out.

## Files you OWN

- `churchix/apps/parohia-harlesti-bacau/src/pages/contact.astro`,
  `churchix/apps/parohia-harlesti-bacau/src/content/site.json` (only the `form230Url` line)
- `churchix/packages/ui/src/lib/prayer-mail.ts` and `prayer-mail.test.ts` (new)
- `churchix/e2e/contact.spec.ts` (new), `churchix/e2e/giving.spec.ts`
- `churchix/corpus/wiki/design-system.md` (the sentence about the contact form)

## Files you must NOT touch

- `PomelnicForm.tsx`, `GivingChannels.astro`, the IBAN, the other values in `site.json`

## What to do

1. Write the function that turns name, email and message into a `mailto:` address, with tests that hold "ț", "ă", "&",
   "?" and a line break.
2. Show the form or the note by whether the email is set.
3. Add an e2e test that no form without an address reaches the page, and one that every link on `/donatii` whose
   address ends in a file name answers 200.

## Acceptance

- With today's content `/contact` has the note, no form and no POST. `/donatii` has the Form 230 card and no dead
  button.
- With a made-up email in a local change that isn't committed, the address the browser opens holds the subject and the
  whole message, letters and "&" intact.
- The contact page looks like the drawing at 1280 and at 390. The builder's screenshots lie beside the drawing's
  pictures in the outcome note.
- `npm run check` in `churchix/` exits 0, and so do the two e2e specs. Deploy step: `churchix`, the owner's.

## Outcome (2026-12-24)

Built in the commit ending "(brief 53)".

- With no email the contact page shows the note in place of the form, and the lead says "Adresa parohiei și harta.".
- With an email, `churchix/packages/ui/src/lib/prayer-mail.ts` builds the address and a script on the page asks for it.
  The body holds "Nume:", "Email:" (left out when empty), a blank line and the message, with CR LF line breaks.
- `form230Url` left `site.json`, so `/donatii` keeps the Form 230 card and has no button.
- The note's info mark is drawn inline, as `PomelnicForm.tsx` draws its own: the shared icon set has none.

The page was walked from a built copy at 1280 and 390 px, with today's content and with a made-up email. The address was
read from the navigation the script asked for, which was cancelled: nothing was sent. At both widths today's page reads
as the drawing's `proposed-1280.webp` and `proposed-390.webp` do. The captures were not added to git.

**Owner step:** `node cli.ts churchix deploy` from the vps-deploy checkout.

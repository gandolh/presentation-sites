# Task 65: The prayer form has a test with an address set

**Depends on:** none.

**Builder:** Sonnet: a second test server and one spec; the page doesn't change.

**Before you start:** run `brief-board guide`.

Filed 2026-12-24 from this repo's open todos, which the owner had read and asked to be built: stored data stays as it
is, and nothing a person sees changes without an approved drawing. The code was read again before filing. Line numbers
are from that day.

## Context

The parish's contact page has a form for a prayer request that shows only when the parish has an email address. It has
none
today, so no test ever sees the form or the small script behind it. The first run would be on the live page, the day
the
address is filled in.

`churchix/apps/parohia-harlesti-bacau/src/pages/contact.astro:92-135` holds the form and lines 167-191 the script that
builds
the mail's address and shows the box "Dacă aplicația de email s-a deschis…".
`churchix/packages/ui/src/lib/prayer-mail.test.ts`
tests the function that builds the address. `churchix/e2e/contact.spec.ts:98-107` checks only that the note stands in
the
form's place. The builder of brief 53 walked the form by hand in a scratch copy.

## Decisions

All settled. None is open.

- **The tests start a second server that has a made-up address.** `churchix/e2e/playwright.config.ts` gets a second
  entry
  under `webServer` on a port of its own, and a project that runs only the new spec. The other projects leave that
spec out.
- **The address is put in by an Astro config of the tests' own,** in `churchix/e2e`, given with `--config` (the path
  is read
  from the app's folder). It holds the app's config and one small Vite plugin, which makes `getSite()`
  (`churchix/apps/parohia-harlesti-bacau/src/lib/site.ts:3`) answer with the address. So the parish's content file
stays as
  it is, and no switch for tests goes into the app.
- **That config has its own Vite cache folder.** Two servers over one app would write the same one.
- **The address ends in `.test`,** which can't be a real one.
- **The mail's address is read from the navigation the browser is asked for,** through the devtools event of the
  page's frame,
  as brief 53's walk did. The headless browser opens no mail app and nothing is sent.
- **The page and its script don't change.** If the test finds a fault in them, stop and write it down.

## Files you OWN

- `churchix/e2e/playwright.config.ts`
- A new spec and a new Astro config beside it
- `churchix/knip.config.js`, one entry, only if knip asks for it

## Files you must NOT touch

- `churchix/apps/`, `churchix/packages/`, `churchix/e2e/contact.spec.ts`

## What to do

1. Add the config, the server and the project, and open `/contact` there: the form is on the page and the note isn't.
2. Write the spec: a name with "ă", "Ș" and "&", a message with a line break. After "Trimite mesajul" the address the
   browser
   is asked for holds the subject and every part, letter for letter, and the box below the form is visible and has the
focus.
3. Add the same after a visit from the home page through the menu, where the router swaps the page: one address is
   asked, not
   two.
4. Take `event.preventDefault()` out of the script once, see the spec fail, and put it back.

## Acceptance

- `npm run test:e2e` in `churchix/` passes with every existing spec unchanged. `churchix/e2e/contact.spec.ts` still
  finds the
  note and no form on the first server.
- The outcome says how the spec failed in step 4.
- `git status` after a run shows no file changed or added by it.
- `npm run check` exits 0 in `churchix/`.

## Outcome (2026-12-25)

Built in the commit ending "(brief 65)". The page and its script didn't change, and the tests found no fault in them.

- `churchix/e2e/astro.with-address.config.mjs` holds the app's config and one Vite plugin, which puts a `getSite()` in
  front of the real one and gives it the address `parohia@exemplu.test`. Its Vite cache is
  `node_modules/.vite-with-address`. It is an `.mjs` file because the app's own config is one, and `tsc` has no types for
  that.
- `churchix/e2e/playwright.config.ts` starts that server on port 4732, and the project `churchix-with-address`, at phone
  size, runs only `prayer-form.spec.ts`. The two older projects leave it out.
- The spec types "Ștefan Brândușă & Ana", an email and a message of two lines. The mail's address is compared whole with
  one written by hand. The box below the form is visible and has the focus. The second test goes from the home page
  through the phone's menu, checks that the browser didn't load a new page, and finds one address asked.
- **Step 4.** Without `event.preventDefault()` both tests failed: after the script's address the browser asked for a
  second one, the form's own, `mailto:parohia@exemplu.test?nume=%C8%98tefan+…&email=…&mesaj=…`.
- `npm run test:e2e` in `churchix/`: 105 passed, 53 skipped by design. `contact.spec.ts` is unchanged and still finds the
  note and no form on the first server.
- A run leaves no file git would show: the two caches, `.astro/` and `test-results/` are ignored.
- knip asked for the new config as an entry in `churchix/knip.config.js`.

Nothing waits on a deploy.

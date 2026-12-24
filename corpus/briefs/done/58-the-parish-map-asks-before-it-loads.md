# Task 58: The parish's map asks before it loads

**Drawing:** design/58-the-parish-map-asks-before-it-loads/, approved 2026-12-23. Where a number here and the drawing
differ, the drawing wins.

**Depends on:** [task 53](../done/53-the-parish-prayer-request-is-sent-or-says-it-cannot-be.md). It owns
`contact.astro`, creates `churchix/e2e/contact.spec.ts` and changes the same paragraph of `design-system.md`. Build this
one after it.

**Builder:** Sonnet: one small island with its words and classes fixed below, one page and its tests.

**Before you start:** run `brief-board guide`.

Filed 2026-12-23 by an improvements sweep over the estate's repos. The sweep saw the request to Google in the network
log of a built copy. The files below were read again before filing. For the drawing the panel was then built in a copy
as step 3 says, and these held there: before a click the page has no iframe and asks no outside address; after the
click the iframe has the focus and the card keeps its height (322 px at 1280, 342 px at 390, where today's card is
322 px); without JavaScript the button and the second sentence are hidden and the link stays. Line numbers are from
that day, before task 53.

## Context

The parish's contact page loads Google's map as soon as it opens. The visitor's address and browser details go to
Google before the visitor has chosen anything.

- `churchix/apps/parohia-harlesti-bacau/src/pages/contact.astro:68-78` holds a card with an iframe. Its address is
  `mapEmbedUrl` in `churchix/apps/parohia-harlesti-bacau/src/content/site.json:41`, a google.com/maps address with
  `output=embed`. `loading="lazy"` on line 74 doesn't help, because the card is near the top of the page.
- The workshop's site asks first. `sites/auto-service/src/components/MapConsent.tsx:10` starts with the map not loaded,
  lines 48-50 say why, line 52 is the button that loads it and lines 55-57 are a link to Google Maps.
  `sites/auto-service/src/components/Contact.astro:66` uses it.
- The workshop keeps the choice only in the component's state (line 10). A reload asks again.
- Three things the workshop's panel doesn't handle: without JavaScript its button does nothing, after the click the
  focus is lost with the button, and on a phone the box can change its height when the map comes.

The owner decided on 2026-12-23: the parish's page asks first, as the workshop's panel does.

**Drawn:** the contact page at 1280 and at 390 px, each twice: as it was with the map, and as approved with the panel in
the map's place. The panel is centred in the same white card: a map pin, two sentences, a filled button and an outlined
link. At 390 px the button and the link stand one under the other. The old map is a grey stand-in in the pictures,
because the drawing asked Google for nothing. The part of the page under the map belongs to task 53 and is shown as it
was that day.

## Decisions

All settled. None is open.

**Where it lives**

- **A React island, `churchix/packages/ui/src/islands/MapConsent.tsx`.** The package builds every control that has a
  state as an island (`CopyIban.tsx`, `PomelnicForm.tsx`, `MobileNav.tsx`). React is already on every page, because
  `churchix/packages/ui/src/components/BottomBar.astro:69-70` loads `MobileNav` there. It isn't imported from
  `sites/auto-service`: churchix is its own npm project with its own look.
- **`client:visible`,** as `CopyIban` in `churchix/packages/ui/src/components/GivingChannels.astro:145`.
- **Three props: `src` (the embed address), `href` (the link) and `title` (the iframe's title).** The package holds no
  church's name.
- **One app gets it.** `churchix/apps/` holds only `parohia-harlesti-bacau`.

**The words**

- The text: "Harta Google nu se încarcă automat, ca să vă protejăm confidențialitatea. Dacă apăsați „Încarcă harta”,
  Google primește adresa dumneavoastră IP și poate salva cookie-uri în browser."
- The button: "Încarcă harta". The link: "Deschide în Google Maps".
- The second sentence says what `sites/auto-service/src/pages/cookie-uri.astro:39-42` says. The parish has no such page,
  so the panel is the only place that can say it. Sentences address the reader with "dumneavoastră" and buttons stay in
  the singular, as the owner settled in `churchix/corpus/briefs/done/09-reword-the-drawn-text-calls-1-2-3-and-5.md:24`.

**What it does**

- **A click puts the iframe in the panel's place.** Before the click the page holds no iframe and asks Google for
  nothing.
- **The choice isn't remembered,** as on the workshop's site. Keeping it would store something on the visitor's device,
  and no page of the parish tells them so. It costs one click.
- **The map takes the panel's own box.** The panel stays in the layout, made `invisible`, and the iframe lies over it.
  The height can't change at any width or text size, so the page doesn't jump. A fixed height would have to be guessed:
  on a phone the text and the two stacked controls need a little more than today's 320 px. `invisible` also takes the
  panel out of the tab order and away from screen readers.
- **The focus goes into the iframe after the click.** The button that had it is gone. A screen reader then reads the
  iframe's title, "Hartă: " and the parish's name, as today, and the next Tab goes into the map.
- **Without JavaScript the second sentence and the button are hidden** with Tailwind's `noscript:hidden`. The first
  sentence and the link stay, and both are true. A browser too old for that media query shows a button that does
  nothing, as the workshop's does.
- **The link opens the place, not a route.** Its address is `https://www.google.com/maps/search/?api=1&query=` and the
  place, the same kind of address as the workshop's (`MapConsent.tsx:13`). The place is the `q` of `mapEmbedUrl`, so the
  link and the map show the same village. An embed address without a `q` falls back to the address, city and country
  from `site.json`. The embed address itself isn't used as the link, because some embed addresses open only in a frame.
- **The link has `target="_blank"` and `rel="noopener noreferrer"`,** as the links in
  `churchix/packages/ui/src/components/Footer.astro:99`. Like them, it carries no note about the new tab.

**The look**

- **The card stays as it is:** `Card` with `radius="lg"`, `elevation="board"` and `min-h-[320px]`. No tinted box and no
  grid drawing inside it: `churchix/DESIGN.md:115-119` forbids a grey box inside a card.
- **The pin is the workshop's drawing** (`MapConsent.tsx:45-46`), 32 px, in `text-secondary-strong`, the colour of the
  page's other icons. `icons.ts` has no map pin and is generated, and `push_pin` there marks a pinned announcement.
  The islands already draw their own icons, at the same 1.75 stroke (`MobileNav.tsx:31-42`).

**The privacy page**

- **No legal text changes.** The parish has no privacy or cookie page. The footer's links to `/termeni` and
  `/confidentialitate` (`Footer.astro:21-22`) lead to the 404 page, and `churchix/corpus/wiki/decisions.md:92-93`
  records the owner's ruling to leave them. No page of the site says anything about the map's data, so no sentence
  becomes untrue. The owner's yes of 2026-12-23 covers removing an untrue sentence, not writing a new legal page.

## Files you OWN

- `churchix/packages/ui/src/islands/MapConsent.tsx` and `MapConsent.test.tsx` (new)
- `churchix/apps/parohia-harlesti-bacau/src/pages/contact.astro` (the map's card and the link's address)
- `churchix/e2e/contact.spec.ts` (task 53 creates it; add to it)
- `churchix/DESIGN.md` (one line in "Components")
- `churchix/corpus/wiki/design-system.md` (the words about the map in the "Contact" paragraph)

## Files you must NOT touch

- `sites/auto-service/`: its panel stays, and task 55 changes its cookie page
- `site.json`, `churchix/packages/schemas/`, `icons.ts`, `Footer.astro`, `PomelnicForm.tsx`, `CopyIban.tsx`
- The other specs in `churchix/e2e/`: they have to pass unchanged

## What to do

1. In `churchix/e2e/contact.spec.ts` add a helper and three tests, and see them fail. The helper uses `page.route` on
   every host that ends in `google.com`, `gstatic.com` or `googleapis.com`: it writes the address into a list and
   answers with a small HTML page, so no test reaches Google.
   - **Nothing is asked before a click.** Open `/contact` with `open` from `./floor.js`, scroll to the bottom, wait one
     second, and check the list first: it is empty. Then check that the button and the link are visible and that the
     page has no iframe. Today the list holds the embed address.
   - **The button loads the map.** Wait until the island is ready, as `churchix/e2e/mobile-menu.spec.ts:10-17` does for
     `MobileNav`. Note the card's height, focus the button and press Enter. The iframe is visible and has the focus, its
     title starts with "Hartă: ", the list holds the embed address, the button isn't visible and the card's height is
     the same. After a reload the panel is back and there is no iframe.
   - **Without JavaScript,** in a context with `javaScriptEnabled: false`: the first sentence and the link are visible,
     the second sentence and the button aren't, and the list is empty.
2. Write `MapConsent.test.tsx`. It renders the island with `renderToStaticMarkup` from `react-dom/server` and checks the
   two sentences, the button, the link with its `href`, `target` and `rel`, and that there is no `<iframe`. The e2e
   specs aren't part of `npm run check`, so this test keeps the rule in the gate.
3. Write `MapConsent.tsx`, with a default export and one state, `loaded`.
   - The wrapper: `relative grid h-full min-h-[320px] w-full place-items-center px-5 py-6`.
   - The panel in it: `flex max-w-[28rem] flex-col items-center gap-4 text-center`, and `invisible` once loaded.
   - The pin: `text-secondary-strong`, `aria-hidden="true"`.
   - The text, one `p`: `m-0 font-body-md text-body-md text-on-surface-variant`. The second sentence is a `span` with
     `noscript:hidden`. Write `{" "}` before the span, or the space between the sentences is lost.
     Inside it, "cookie-uri" is a `span` with `whitespace-nowrap`: at 1280 px the line broke at its hyphen.
   - The row of controls: `flex flex-wrap justify-center gap-3`.
   - Both controls: `inline-flex min-h-12 items-center justify-center rounded border px-5 font-body-md text-body-md
     font-semibold transition-colors` and the focus ring of `CopyIban.tsx:82-83`.
   - The button, `type="button"`, adds `border-transparent bg-primary text-on-primary hover:bg-primary-strong
     active:bg-primary-strong noscript:hidden`.
   - The link adds `border-outline bg-transparent text-primary no-underline hover:bg-surface-container`.
   - Once loaded, after the panel, the iframe: `absolute inset-0 h-full w-full border-0`, with `src`, `title` and
     `referrerPolicy="no-referrer-when-downgrade"` as today. No `loading="lazy"`: the visitor has just asked for it.
     Its `ref` is a function outside the component that calls `focus()` on the iframe, so it runs once.
4. In `contact.astro` put `<MapConsent client:visible … />` in the card in place of the iframe. The title stays
   `Hartă: ${site.name}`. Build the link's address in the frontmatter, with the place through `encodeURIComponent`. A
   parish without `mapEmbedUrl` still gets no card.
5. In `churchix/DESIGN.md`, after the "PomelnicForm" item (lines 107-109), add: "**MapConsent (Contact):** the map's
   card opens with a pin, two sentences and two actions, `Încarcă harta` filled and `Deschide în Google Maps` outlined.
   Google is asked for nothing before the click, the choice isn't kept, and the map fills the same box."
6. In `churchix/corpus/wiki/design-system.md:141` the words "a `Card`-framed `mapEmbedUrl` iframe" become "a `Card` with
   `MapConsent`, which loads the `mapEmbedUrl` iframe only on a click". Set the page's `updated:` date.

## Acceptance

- The page looks like the drawing at 1280 and at 390. `SHOTS_DIR=<folder> npx playwright test -c e2e shots` in
  `churchix/` writes both pictures, `contact-parish-1280.png` and `contact-parish-390.png`.
- `npm run test:e2e -- contact.spec.ts` in `churchix/` fails before steps 3 and 4 and passes after, on both projects.
- After `npm run build -w @churchix-app/parohia-harlesti-bacau`, the app's `dist/contact/index.html` holds no `<iframe`.
- In a real browser on that built copy, with the network panel open: from opening `/contact` to scrolling to its end, no
  request leaves the site's own address. After a click on "Încarcă harta" Google's map shows the parish's village, and
  the page doesn't move. "Deschide în Google Maps" opens the same village in a new tab.
- `npm run test:e2e -- floor-focus.spec.ts floor-contrast.spec.ts floor-overflow.spec.ts layout.spec.ts` passes on the
  new build with none of the four edited.
- `bash corpus/lint.sh` in `churchix/` is clean.
- `npm run check` in `churchix/` exits 0. Deploy step: `churchix`, the owner's.

## Outcome (2026-12-24)

Built in the commit ending "(brief 58)".

- `churchix/packages/ui/src/islands/MapConsent.tsx` stands in the map's card. The iframe comes on a click, takes the
  focus and lies over the panel, which stays in the layout, so the card keeps its height.
- The link's address comes from `churchix/packages/ui/src/lib/map-link.ts`, a file the task didn't list: the fallback
  for an embed address without a `q` needed a test, which code in the page's frontmatter can't have.
- `churchix/e2e/contact.spec.ts` counts every address asked outside the site, not only Google's.

The page was walked from a built copy at 1280 and 390 px, with every outside address answered by a stand-in. Before the
click nothing outside the site was asked for. The card was 322 px at 1280 and 342 px at 390, before and after. The
captures match the drawing's card; under it they show the note that stands in place of the form while the parish has no
email. The captures were not added to git.

**Not run:** Google's real map after the click, and the real page behind the link. Nothing was asked of Google.

**Owner step:** `node cli.ts churchix deploy` from the vps-deploy checkout, then on the parish's contact page press
"Încarcă harta" and the link, and see that both show the village.

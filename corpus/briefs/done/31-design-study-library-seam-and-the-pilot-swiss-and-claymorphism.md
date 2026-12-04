# Task 31: design-study, the library seam and the pilot library pages for Swiss and Claymorphism

**Depends on:** nothing. It is the first of the build briefs that
[brief 29](../done/29-design-study-mockup-library-and-new-styles-research.md) filed.

**Builder:** Opus ([routing.md](../../routing.md)): a new seam that every theme plugs into, and the first look of a
library page.

**Before you start:** run `brief-board guide`, then `brief-board show 31`.

## Context

`sites/design-study` ("Fourteen Renderings") renders the fictional journal *Ratio* in fourteen styles: a feed and twelve
post pages per style, all from the same posts and eighteen photographs. The owner asked on 2026-12-02 for it to act as
"a mockup library for each style". The research is [research-design-study-library.md](../../wiki/research-design-study-library.md):
one library page per style, showing the same twelve components and five screens from one fixture.

This brief builds the seam, the fixture and the first two library pages. The two styles are far apart: Swiss is flat,
gridded and monochrome with one red, and Claymorphism is puffy and pastel. Each style gets its dossier fix from the
research in the same pass. Read the site's `README.md`, `PRODUCT.md`, `DESIGN.md`,
`docs/styles/swiss.md` and `docs/styles/claymorphism.md` first.

## Decisions

All settled.

**The route.** `src/pages/<slug>/library.astro`, a thin route file like the two that exist, renders
`src/themes/<slug>/Library.astro` inside that theme's `Shell`. It builds to `/<slug>/library/`. `src/lib/routes.ts`
gains `libraryPage(slug)`, returning the style, the title `Library — Ratio (<style name>)` and a description
`Ratio's components and screens, rendered in <style name>.`

**The rollout flag.** Each entry in `src/content/styles.ts` may carry `library: true`. This brief sets it on `swiss`
and `claymorphism`; briefs 32 to 34 set it on theirs. Brief 35 sets the last three, then removes the flag and makes the
library required for every style.
- `scripts/check-routes.mjs` requires `src/themes/<slug>/Library.astro` and `src/pages/<slug>/library.astro` for every
  style whose block in the styles array contains `library: true`. Keep its regex approach.
- The Switcher, on a library page, links prev and next to `/<neighbour>/library/` when the neighbour has
  `library: true`, and to `/<neighbour>/` when it doesn't. The `<count>/<total>` and the sheet stay as they are.

**Keeping the reader's place.** `Document.astro`, `Switcher.astro` and every `Shell.astro` replace the `postSlug` prop
with `subpath`: a post slug, `"library"`, or nothing on a feed. The Switcher's `href` becomes `/<theme>/<subpath>/`.
Each Shell's wordmark is the `<h1>` only on a feed (today's `MarkTag` rule), so a library page's single `<h1>` is
"Library".

**The way in.** Each theme's Shell carries a "Library" link next to its existing link back to the index, styled by the
theme. A style without a library page yet shows no Library link (it reads `style.library`). The landing gallery
doesn't change: its cards are whole links.

**Counts from the data.** The code's hard-coded counts come from `styles.length`, so the next briefs don't leave
"All 14" wrong:
- the Shell links in swiss ("All fourteen styles"), glassmorphism, spatial, claymorphism and liquid-glass ("All 14
  styles"), and maximalism ("All 14 →");
- the Switcher's sheet title ("Fourteen renderings of one blog");
- `index.astro`'s `<title>`.

Write the count as digits ("All 14 styles", "14 renderings of one blog"), except where a theme already spells it out:
Swiss spells it out, through a small number-to-word map for 14 to 20 in `src/lib/` that the rename will reuse. The
studyName "Fourteen Renderings" and the prose in README, PRODUCT, DESIGN and docs stay until brief 39.

**The fixture, `src/content/library.ts`.** Typed and exported, with every word and value a library page shows. No
theme adds, drops or rewords one. Plain English, no arrows (the new styles' faces lack U+2192); straight quotes.

1. **Sheet**: the heading "Components" and the state labels "Rest", "Hover", "Focus", "Pressed", "Disabled". Twelve
   entries, in this order:
   1. **Buttons**: "Subscribe" (primary), "Read the issue" (secondary), "Not now" (quiet).
   2. **Text field**: label "Email", placeholder "you@example.com", filled value "mara@example.com", error "Enter an
      email address with an @." Its states are Rest (empty), Focus, Filled, Error and Disabled.
   3. **Select**: label "Issue frequency"; options "Weekly", "Fortnightly" and "Monthly".
   4. **Checkbox**: "Send me the weekly issue".
   5. **Radio group**: legend "Reading size"; options "Small", "Medium" (selected) and "Large".
   6. **Switch**: "Reply notifications".
   7. **Slider**: label "Text size", 14 to 22, value 18.
   8. **Tabs**: "Latest" (selected), "Most read" and "Saved".
   9. **Badges and avatars**: badges "New", "Members" and "3"; avatars with initials "MS", "IM" and "TV", alone and as
      an overlapping group.
   10. **Alerts**:
       - info: "Your issue is on its way."
       - success: "Saved to your reading list."
       - error: "We could not save your settings. Try again."
   11. **Progress**: "Issues read this year", 18 of 24.
   12. **Dialog**: "Cancel your membership?", "You keep reading until 31 December 2026.", with the buttons "Keep
       membership" and "Cancel membership".
2. **Screens**: the heading "Screens", then five labelled frames.
   1. **Landing**:
      - nav: "Ratio", "Journal", "Pricing", "Sign in";
      - heading "Ratio, every Sunday", sub "Twelve essays a year on making things and getting them wrong first.";
      - an email field and "Subscribe";
      - the hero photo: the first photo of the post `borrowed-light`;
      - three features: "One essay a month", "The studio's notes" and "No ads, no tracking", each with one line:
        "A long read on the first Sunday.", "Sketches, offcuts and what went wrong." and "We keep your email and nothing
        else.";
      - a quote: "The only newsletter I read to the end." by "Mara Stan, furniture maker";
      - footer: "Ratio is fictional. Nothing here is for sale."
   2. **Pricing**: heading "Plans" and the tabs "Monthly" and "Yearly". The Yearly prices show as static text beside
      the Monthly ones; nothing switches.
      - **Reader**, EUR 0: "The monthly essay", "The public archive", "One device". Button "Start reading".
      - **Member**, EUR 6 a month or EUR 60 a year, with the badge "Most chosen": "Every essay", "The full archive", "The
        studio's notes". Button "Become a member".
      - **Studio**, EUR 18 a month or EUR 180 a year: "Five seats", "Shared reading lists", "An invoice each year".
        Button "Contact us".
      - Three FAQs as `<details>`:
        - "Can I cancel any time?" / "Yes. You keep reading until the period you paid for ends."
        - "Is there a student price?" / "Write to us and we will make one."
        - "Do you show ads?" / "No."
   3. **Sign in**:
      - heading "Sign in to Ratio";
      - the error alert "That email and password do not match.";
      - fields "Email" and "Password", and the checkbox "Remember me";
      - the button "Sign in" and the link "Forgot your password?".
   4. **Account settings**:
      - side nav: "Profile", "Email", "Notifications", "Membership";
      - Profile: Name "Mara Stan", Email "mara@example.com", Bio "Furniture maker. Reads on Sundays." (textarea), and
        "Save changes";
      - Notifications: switches "Weekly issue" (on) and "Replies to my comments" (off);
      - Membership: "Member, yearly" with progress "Issues read this year" 18 of 24, and "Cancel membership".
   5. **Phone, Reading list**: the app bar "Saved" and the tabs "Saved" (selected) and "Read". The posts
      `borrowed-light`, `the-weight-of-a-handle`, `the-cost-of-a-radius` and `reading-a-surface` appear by slug, with
      their titles, authors and first photos from `posts.ts`. The bottom bar reads "Home", "Search", "Saved",
      "Account".

**The library page.** `Library.astro` renders the fixture: the `<h1>` "Library", the component sheet, then the screens.
- **Specimens are real controls**: `<button>`, `<input>`, `<select>`, `<input type="range">`, a `role="switch"` button,
  `role="tablist"`, `<progress>`. Every specimen keeps its label, every id is unique, and the screens hold no submitting
  `<form>` (buttons are `type="button"`).
- **States**: a specimen shows a state through `data-demo-state="hover|focus|active"`. The theme styles each one with
  the same rule as the live state, for example `:is(:hover, [data-demo-state="hover"])`. Disabled specimens are really
  disabled. The live controls still respond to the mouse and keyboard.
- **Frames**: each screen sits in a `<figure>` with a `<figcaption>` label ("Landing", "Pricing", "Sign in",
  "Account settings", "Reading list"), at the page's width up to 72rem. The phone screen sits in a frame exactly
  390 × 844, scrolled inside itself (`overflow: auto`), and fills the width on a 390 px viewport.
  - `base.css` holds only the phone frame's geometry, as structure; the rest is the theme's business.
- **Photos**: from `img()` by logical name, with the class `ds-lib__photo`. Each theme applies its existing image
  treatment to that class too.
- **No commentary**: labels only. One `<h1>`, no horizontal overflow at 390 and 1440 px, and every text pair at
  least 4.5:1 (3:1 for large text and control edges), except where a theme's dossier already records a departure.

**Swiss's fix.** At 48rem or narrower the feed keeps its six columns, as the dossier says. The figure spans columns 1
to 4, the index number and date sit in columns 5 and 6 beside it, and the title and dek run across 1 to 6. The
`theme.css` rule that sets the figure and body to `1 / -1` goes.

**Claymorphism's fix.** No surface is white:
- the header card and the cards that today take `--cl-card` (`.ds-feed__item:nth-child(4n + 1)`) take
  `--cl-lilac`;
- the underside inset in `--cl-clay` and `--cl-clay-sm` rises from 0.22/0.2 until the puff reads at 390 px (start at
  0.32 and 0.28);
- text on every fill is measured at 4.5:1 or more;
- `docs/styles/claymorphism.md`'s palette table says the same.

**PRODUCT.md, DESIGN.md and README**: the lines are in the research page, "Lines to change". Apply them word for word.

## Files you OWN

- `sites/design-study/src/content/library.ts` (new), `src/content/styles.ts`, `src/lib/routes.ts`, a new count helper
  in `src/lib/`
- `sites/design-study/src/layouts/Document.astro`, `src/components/Switcher.astro`, `src/styles/base.css` (the phone
  frame only), `src/pages/index.astro` (its title only)
- every `src/themes/*/Shell.astro` (the prop rename, the Library link, the counts)
- `src/themes/swiss/` and `src/themes/claymorphism/` (`Library.astro` new, `theme.css`, `Feed.astro` if the Swiss fix
  needs it), `src/pages/swiss/library.astro` and `src/pages/claymorphism/library.astro`, and every other
  `src/pages/*/[slug].astro` for the prop rename
- `sites/design-study/scripts/check-routes.mjs`
- `sites/design-study/PRODUCT.md`, `DESIGN.md`, `README.md`, `docs/styles/swiss.md`, `docs/styles/claymorphism.md`
- `corpus/briefs/`, `corpus/log.md`, `corpus/wiki/status.md`

## Files you must NOT touch

- `src/content/posts.ts`, `src/content/images.ts`, `public/images/`, the other twelve themes' `Feed.astro`,
  `Post.astro` and `theme.css`, `docs-site/`, other sites, `churchix/`, other repos.

## Steps

1. The seam: the fixture, the route helper, the prop rename, the flag, check-routes, the Switcher and the counts.
   Build: `npm run design-study:build` must pass, with 183 pages (no library page yet).
2. Swiss's library page and Swiss's phone-feed fix. Take shots of `/swiss/library/` at 1280 × 800 (top and every
   screen frame) and 390 × 844, and of `/swiss/` at 390 × 844. Use `npm run design-study:build` and
   `npm run design-study:preview`, one browser, closed after.
3. **Owner look stop.** Commit, leave the ticket In Progress with a comment that names the shots' folder and the
   command (`npm run design-study:dev`, then `/swiss/library/`), and report BLOCKED until the owner answers. A change
   the owner asks for is made here, before step 4.
4. Claymorphism's library page and its fix. Same shots.
5. PRODUCT.md, DESIGN.md and README lines, and the two dossiers.
6. Checks, the end move, the closeout.

## Acceptance

- [ ] `/swiss/library/` and `/claymorphism/library/` exist with all twelve sheet entries in their states and all five
      screens, every word from `library.ts`.
- [ ] From a post or the library page, the Switcher keeps the reader's place. On a library page it links to a
      neighbour's library page, or to its feed when the neighbour has none.
- [ ] check-routes fails when a style with `library: true` lacks either file (try it once by renaming one, then put it
      back).
- [ ] No "All 14" or "fourteen" is left in `src/themes/*/Shell.astro` or `Switcher.astro`; the counts come from
      `styles.length`.
- [ ] Swiss's phone feed keeps six columns; Claymorphism has no white surface; both dossiers say so.
- [ ] PRODUCT.md, DESIGN.md and README carry the research page's lines.
- [ ] `npm run check` exits 0; `npm run design-study:build` exits 0 with 185 pages; one `<h1>` per page and no
      horizontal overflow at 390 and 1440 px on the four new and changed pages.
- [ ] The owner's look at step 3 is recorded in the outcome.

## Owner steps

- Step 3's look at `/swiss/library/`.
- After the brief: `node cli.ts design-study deploy` from the vps-deploy checkout.

## Owner decisions

- Asked 2026-12-02 (owner): "Act as a mockup library for each style".
- Controller's calls (owner may overrule):
  - the fixture's words and the twelve-and-five set;
  - the rollout flag;
  - digits for the counts until brief 39.

## Outcome (2026-12-04)

Done, Ready for deploy (`node cli.ts design-study deploy`). Four commits: `9db9077` the seam, `3f72217` Swiss,
`c2c7f0d` Claymorphism, `940b565` the docs.

- **The seam.** `src/content/library.ts` holds every word and value; `libraryPage()` in `src/lib/routes.ts`; an
  optional `library: true` in `styles.ts`, which check-routes turns into a demand for `src/themes/<slug>/Library.astro`
  and `src/pages/<slug>/library.astro` (it exited 1 with a Swiss file moved away, 0 when restored). `postSlug` became
  `subpath` in Document, the Switcher and every Shell. From a library page the Switcher links to the neighbour's
  library page, or to its feed. Every Shell shows a Library link once its style has a page. Counts come from
  `styles.length`; Swiss spells it through `src/lib/count.ts`.
- **Swiss.** The library on the twelve-column grid, red marking every state. The phone feed keeps six columns. The
  desktop feed is pixel-identical to before at 1280 and 1440.
- **Claymorphism.** The library as clay cards and pills. The header, the 4n+1 feed cards and the article are lilac,
  `--cl-card` is gone, and the underside insets are 0.32 and 0.28. Every text pair measures 4.5:1 or more; the bright
  violet colours only large text.
- **The owner's look (step 3).** The owner saw the stop (posted 19:05 on 2026-12-04) and said "can you continue with
  the briefs?" without asking for changes. The controller's recommendations were applied, and the owner may overrule
  them:
  - the red stays on Swiss's library page, where it marks the states, the entry numbers, "Most chosen", the progress
    fill and the errors; `docs/styles/swiss.md` records the departure;
  - checkbox and switch show off and on in every state, tabs run two states per row on a desktop (one on a phone),
    and the entry numbers and the red period come from CSS;
  - the Pricing tabs change selection while the prices stay put;
  - the Switcher falls back to the neighbour's feed when it has no library page;
  - Swiss's phone frame sits flush left at 1280, and Swiss's Landing gap under the sub stays, with the email row
    aligned to the photo's foot.
- **Checks.** `npm run check` exit 0. `npm run design-study:build` exit 0 with 185 pages, one `<h1>` on each. No
  horizontal overflow at 390 and 1440 on `/swiss/`, `/swiss/library/`, `/claymorphism/` and `/claymorphism/library/`.
  A switch, a tab and the slider respond. Shots are in the run's scratch folder, `ps31/swiss/` and `ps31/claymorphism/`.
- **Beyond the brief's lines.** `src/lib/library-controls.ts` makes the switches, tabs and slider respond. DESIGN.md
  says base.css holds three things, and the README's layout block names the library files. The design-study docs
  site's copy of DESIGN.md still says 183 pages; this brief could not touch `docs-site/`.

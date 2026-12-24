# Task 57: The parish shows no campaign until there is a real one

**Depends on:** none. Briefs 53, 54 and 55 change none of the files below. Brief 53 changes `/donatii` through
`site.json` and owns `churchix/e2e/giving.spec.ts`, which is why this task has a spec of its own.

**Builder:** Sonnet: one filter, one content value and one new spec.

**Before you start:** run `brief-board guide`.

Filed 2026-12-23 by an improvements sweep over the estate's repos. The sweep saw the sums on a built copy. The files
below were read again before filing and nothing was run then. Line numbers are from that day.

## Context

The parish's giving page shows a campaign with a progress bar, "12.000 RON strâns" and "Obiectiv: 50.000 RON". The
sums are made up. They come from
`churchix/apps/parohia-harlesti-bacau/src/content/campaigns/lucrari-biserica.md:4-5`. The sentence that says they are
only a demonstration is at line 14, in the file's body, which no page shows. A visitor reads the sum as money the parish
has collected.

The owner decided on 2026-12-23: hide the campaign until there is a real one.

How the campaign reaches the page:

- `churchix/apps/parohia-harlesti-bacau/src/pages/donatii.astro:10` reads the whole `campaigns` collection, line 11
  picks the first `active` one or else the first of any status, and line 12 also asks for `features.campaigns`.
- `churchix/packages/ui/src/components/GivingChannels.astro:161` draws the card.
  `churchix/packages/ui/src/components/CampaignCard.astro:93-106` draws the bar and the sums.
- `churchix/packages/schemas/src/index.ts:153` already gives a campaign a `status`: `active`, `completed` or
  `archived`, with `active` as the default. The page doesn't act on `archived`: because of the fallback on line 11, an
  only campaign that is archived is still shown.

## Decisions

All settled. None is open.

- **Hidden is `status: "archived"`.** The field is in the schema already, and a real campaign comes back by editing one
  file. No new flag.
- **A file without `status` stays `active` and is shown,** as the schema says today. The schema doesn't change.
- **`donatii.astro` drops archived campaigns before it picks one.** A `completed` campaign is still shown, so the card's
  "goal reached" state keeps working.
- **Not `features.campaigns: false` in `site.json`.** It would hide the card with no code, but the parish would have to
  edit two files to bring a campaign back, and the made-up one would stay marked `active`.
- **The file is not deleted, and its other lines stay.** It is the pattern for the real campaign.
- **Nothing takes the card's place.** With no campaign and no SMS number (`smsKeyword` and `smsNumber` are empty in
  `site.json`), `GivingChannels.astro:44` leaves out the whole right column with its hidden heading, and lines 48-53 let
  the transfer card take the full width. No empty box, no new sentence, and no change to `GivingChannels.astro`.
- **The test goes by the content files,** so it still holds when a real campaign arrives.

Nothing else needs a change for zero visible campaigns. These places were read:

- No campaign has a page of its own. The only `getStaticPaths` is in
  `churchix/apps/parohia-harlesti-bacau/src/pages/anunturi/[slug].astro:11`, for announcements.
- The collection keeps its one file, so `content.config.ts:16-23` loads as before.
- `churchix/apps/parohia-harlesti-bacau/astro.config.mjs` adds no sitemap, and `public/` holds none.
- The home page (`src/pages/index.astro` of the app) reads `schedule` and `announcements`, not `campaigns`. Its
  `campaign` at line 169 is an icon's name.
- The links to `/donatii` (header, bottom bar, footer, home) point to the page, not to a campaign.
- `churchix/e2e` names no campaign. `giving.spec.ts` checks the IBAN, Form 230 and SMS only.
- There is one church app under `churchix/apps/`.

## Files you OWN

- `churchix/apps/parohia-harlesti-bacau/src/pages/donatii.astro`
- `churchix/apps/parohia-harlesti-bacau/src/content/campaigns/lucrari-biserica.md` (only the `status` line)
- `churchix/e2e/campaign.spec.ts` (new)
- `churchix/corpus/wiki/status.md`

## Files you must NOT touch

- `churchix/apps/parohia-harlesti-bacau/src/content/site.json`, `churchix/e2e/giving.spec.ts`
- `churchix/packages/ui`, `churchix/packages/schemas`
- `churchix/docs-site/docs/wiki/`: generated from the corpus and ignored by git

## What to do

1. Write `churchix/e2e/campaign.spec.ts` and see it fail. It reads every `.md` file in the app's
   `src/content/campaigns/`, then opens `/donatii` with `open` from `./floor.js`, as `giving.spec.ts` does.
   - A file is **hidden** if its frontmatter says `status: "archived"`, or if its text holds `pentru demonstrație`. A
     demonstration sum must never be shown, whatever its status says.
   - For each hidden file, the text of `main` doesn't hold the file's `title`.
   - If every file is hidden, the page has no element with the role `progressbar`.

   Today it fails on both: the file holds the demonstration sentence and its title and bar are on the page.
2. In `donatii.astro`, filter out `status === "archived"` in the line that reads the collection (line 10). Lines 11 and
   12 stay.
3. In `lucrari-biserica.md`, change line 7 to `status: "archived"`.
4. Add a short paragraph near the top of `churchix/corpus/wiki/status.md` and set its `updated:` date: the parish's
   only campaign is a demonstration and is archived; a real one is brought back in that file, with its own title,
   summary, sums and text, without the demonstration sentence, and `status: "active"`.

## Acceptance

- `npm run test:e2e -- campaign.spec.ts` in `churchix/` fails before steps 2 and 3 and passes after, on both projects.
- `npm run test:e2e -- giving.spec.ts layout.spec.ts` passes with neither file edited.
- After `npm run build -w @churchix-app/parohia-harlesti-bacau`, the app's `dist/donatii/index.html` holds no
  `Lucrări de întreținere la biserică`, no `progressbar` and no `strâns`.
- One screenshot of `/donatii` at 1280x800 and one at 390x844, looked at: no empty column, no empty box, and the
  transfer card fills the width.
- `bash corpus/lint.sh` in `churchix/` is clean.
- `npm run check` in `churchix/` exits 0. Deploy step: `churchix`, the owner's.

## Outcome (2026-12-24)

Built in the commit ending "(brief 57)".

- `donatii.astro` drops archived campaigns before it picks one, and the made-up campaign is `status: "archived"`.
- `churchix/e2e/campaign.spec.ts` was red on phone and desktop before the change and passes after. It is red again with
  the filter taken out.
- The built `/donatii` holds no campaign title, `progressbar` or `strâns`. At 390 and 1280 px there is no empty column or
  box, and the transfer card takes the full width.

**Owner step:** `node cli.ts churchix deploy`.

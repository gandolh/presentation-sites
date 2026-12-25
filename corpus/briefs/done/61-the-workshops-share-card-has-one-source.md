# Task 61: The workshop's share card has one source

**Depends on:** none.

**Builder:** Sonnet: one function and one file go, and a second file must come out the same.

**Before you start:** run `brief-board guide`.

Filed 2026-12-24 from this repo's open todos, which the owner had read and asked to be built: stored data stays as it
is, and nothing a person sees changes without an approved drawing. The code was read again before filing. Line numbers
are from that day.

## Context

The picture shown when the workshop's site is shared exists twice in the repo, and the two differ. One of them is used
by
nothing. It still has to be edited each time the card's text changes, as happened last time.

`sites/auto-service/src/layouts/Base.astro:21` names `sites/auto-service/public/images/og-image.png` for every page.
That
picture is a capture of `sites/auto-service/scripts/og-card.html`: a dial with numbers and the headline "Service BMW
în
Târgu-Jiu, făcut ca la carte." `sites/auto-service/scripts/gen-placeholders.mjs:79-101` writes a second card,
`sites/auto-service/public/images/og-image.svg`: a dial without numbers and the headline "Service BMW în Târgu-Jiu." A
search of the whole repo finds no page, style, script or test that asks for the SVG. The site has no other image that
it
looks up by a logical name (`sites/auto-service/src/content/images.ts` holds none).

`corpus/wiki/site-patterns.md:12-22` says that a card's source is the og-card page in the site's scripts folder. No
other
site has an SVG card. Read in the code; both pictures were looked at.

## Decisions

All settled. None is open.

- **The SVG and the function that writes it go.** The page behind the PNG is the source the corpus names, and what
  people see
  when they share the site doesn't change.
- **The generator keeps writing the favicon,** and the file it writes stays the same byte for byte. What only the card
  used goes
  with it: `ogCard`, `dial`, `mSegments`, the colours nothing else reads and the line that makes the images folder.
- **The script keeps its name,** `placeholders`, because the root's `package.json` and `docs/getting-started.md` name
  it.
- **The PNG isn't rendered again.**
- **`sites/auto-service/docs/STATUS.md` stays as it is.** Its two lines about the SVG are a record of what was done
  then.

## Files you OWN

- `sites/auto-service/scripts/gen-placeholders.mjs`
- `sites/auto-service/public/images/og-image.svg` (removed)
- `sites/auto-service/README.md` (the lines about the placeholders)
- `docs/getting-started.md` (the sentence about `placeholders`)

## Files you must NOT touch

- `sites/auto-service/public/images/og-image.png`, `sites/auto-service/scripts/og-card.html`
- `sites/auto-service/public/favicon.svg`: a run of the script must leave it unchanged

## What to do

1. Search the repo for the SVG's name once more, the built pages too. If a page asks for it, stop and say where.
2. Take the card out of the generator and remove the file.
3. Run `node scripts/gen-placeholders.mjs` from `sites/auto-service`.
4. Correct the lines in the README and in the guide that say the script writes the SVG placeholders.

## Acceptance

- `git status` after the script's run shows no change in the favicon and no new file.
- The site built with the mock images before and after has the same files, byte for byte, apart from the SVG card.
- `npm run check` exits 0. Deploy step: `auto-service`, with the next one that goes out.

## Outcome (2026-12-25)

Built in the commit ending "(brief 61)".

- No page, style, script or test asks for the SVG, in the source or in the built files of the seven sites.
- `gen-placeholders.mjs` writes the favicon only, 41 lines where there were 121. Gone with the card: `ogCard`, `dial`,
  `mSegments`, six colours and the images folder's line. After a run `git status` shows no change in
  `public/favicon.svg` and no new file.
- The site built with the mock images: 23 files before, 22 after. The SVG is the only difference; the other 22 are the
  same byte for byte.
- `docs/getting-started.md` says the script writes the workshop's favicon. The site's README had no line about it any
  more: it was written again earlier the same day.

**Owner step:** `node cli.ts auto-service deploy`, with the next change to that site. No page changed.

# Task 62: The raw HTML parser moves to 9.2.2

**Depends on:** none.

**Builder:** Sonnet: one package in two lockfiles, and the docs builds.

**Before you start:** run `brief-board guide`.

Filed 2026-12-24 from this repo's open todos, which the owner had read and asked to be built: stored data stays as it
is, and nothing a person sees changes without an approved drawing. The code was read again before filing. Line numbers
are from that day.

## Context

The docs sites can drop text without a word. `package.json` forces `parse5` 8 for every package, and `hast-util-raw`
is locked at 9.1.0, which was written for `parse5` 7. With that pair a raw HTML block in a Markdown file that ends in
text loses the text. Version 9.2.2 asks for `parse5` 8 itself and reads the same input right.

No tracked Markdown file here has such a block today, so nothing is wrong on the sites. It would show the first time
someone writes one.

`churchix/package.json` has the same override and `churchix/package-lock.json` holds the same two versions, so both
lockfiles need it. The 267 tracked Markdown files were read with a small script: 34 pieces of raw HTML, and none ends
in text.

## Decisions

All settled. None is open.

- **`npm update hast-util-raw`,** nothing else, at the root and then in `churchix/`: no other package moves, and no
  override is added or removed.
- **Search the two corpora for `hast-util-raw` and `parse5` first.** If a decision there pins either one, stop and say
  so.

## Files you OWN

- `package-lock.json`, `churchix/package-lock.json`

## Files you must NOT touch

- `package.json` and `churchix/package.json`, unless the update can't be made without them; then stop and say why.

## What to do

1. Read what the corpora say about the two packages. The log entry on `parse5` 8.1.1 in `corpus/log.md` says why the
   override is there.
2. `npm update hast-util-raw` in each of the two. Each lockfile's diff names `hast-util-raw` and nothing that isn't
   pulled in by it.
3. Build the docs sites before and after from a clean cache and compare the built pages: they read the same. Clean
   means
   without the docs site's folder of generated files (.docusaurus) and without the .cache folder in its
`node_modules`, before
   both builds.

## Acceptance

- `npm ls hast-util-raw` shows 9.2.2 and exits 0, at the root and in `churchix/`.
- `npm ls domutils` still exits 0 in both.
- A scratch Markdown file with `<div>y` built through one docs site's own pipeline keeps the `y`. The file isn't
  committed.
- The built pages are the same before and after, apart from hashed file names.
- `npm run check` exits 0, at the root and in `churchix/`.

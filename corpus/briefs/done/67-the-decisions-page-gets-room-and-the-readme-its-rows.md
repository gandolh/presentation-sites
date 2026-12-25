# Task 67: The decisions page gets room and the README its rows

**Depends on:** none.

**Builder:** Sonnet: corpus and README lines, and two leftover folders.

**Before you start:** run `brief-board guide`.

Filed 2026-12-24 from this repo's open todos, which the owner had read and asked to be built: stored data stays as it
is, and nothing a person sees changes without an approved drawing. The code was read again before filing. Line numbers
are from that day.

## Context

The next decision can't be written down: the page of decisions has 199 lines and the corpus check stops at 200. A few
lines
of the README and one log are behind the repo, and two folders are left over from a command that ran in the wrong
place.

- `corpus/wiki/decisions.md` has 199 body lines; `corpus/lint.sh:15` sets the limit.
- `README.md:57` names `vendor/house-style/` alone. `vendor/domutils-compat/` and `churchix/vendor/domutils-compat/`
  have no
  row. In the same table the row of `sites/` leaves out `imbatranimos`, and the row of `e2e/` says four business sites
where
  `e2e/playwright.config.ts:3-10` lists six sites.
- `docs/architecture.md` says the same things in its list: six sites, four sites in `e2e/` on the ports 4701 to 4704,
  and
  only the house style under `vendor/`. `docs/getting-started.md:124` names the same ports. The last port is 4706.
- `churchix/corpus/log.md` ends with brief 58. Brief 60 changed `churchix/` too.
- `sites/auto-service/sites/` and `sites/subcort/sites/` hold only a `.astro` folder and a Vite cache, 32 files each,
  all
  made in one minute of 2026-11-12. Git ignores what is in them.

## Decisions

All settled. None is open.

- **The split is by subject, as the four earlier ones.** A new page, "decisions-docs", takes four sections whole: "One
  doc shape
  per project; "corpus" names only this workspace", "churchix governs itself", "churchix runs its own corpus; the
finished sites
  keep checklists" and "Each site's docs site lives inside the site". They are about where docs live and who owns
them.
- **No line is dropped or reworded.** `corpus/wiki/decisions.md` keeps a short section that links to the new page, as
  it
  does for the house style, and its `summary:` names it.
- **Links that meant one of the four sections point to the new page.** The link in "Where the docs live" of
  `corpus/wiki/architecture.md` is one.
- **The README's rows say what is there today** and nothing about when it goes live.
- **The log entry in `churchix/` carries the date brief 60 was built** and names the monorepo's corpus, as the entries
  of briefs
  50, 51 and 58 there do.
- **The two folders are deleted by their full names.** They are caches a tool writes again. Nothing else that git
  ignores is
  touched: real photos and business details are ignored too.

## Files you OWN

- `corpus/wiki/decisions.md`, a new page beside it, `corpus/wiki/architecture.md` (its link), `corpus/index.md`
  through
  `bash corpus/lint.sh --index`
- `README.md`, `docs/architecture.md`, `docs/getting-started.md`
- `churchix/corpus/log.md`
- `sites/auto-service/sites/` and `sites/subcort/sites/` (removed)

## Files you must NOT touch

- `corpus/briefs/done/`, the other wiki pages' text, any code

## What to do

1. Move the four sections, add the link section, and run the index.
2. Compare: every line that was in `corpus/wiki/decisions.md` is in one of the two pages.
3. Correct the rows and the lists.
4. Add the entry to the log of `churchix/`.
5. List the two folders' files. If anything but `.astro` and `node_modules` is in them, stop. Then delete the two.

## Acceptance

- The lines taken out of `corpus/wiki/decisions.md` and the lines added in the new page are the same set, shown with
  `git diff` and `sort`.
- `bash corpus/lint.sh` exits 0 and `corpus/wiki/decisions.md` is under 160 body lines. `bash churchix/corpus/lint.sh`
  exits 0.
- Every folder the README's table names exists, and `git ls-files` shows no top folder it leaves out except `design/`
  and
  `scripts/`.
- `git status --ignored` differs from before only by the two folders.
- `npm run check` exits 0.

## Outcome (2026-12-25)

Built in the commit ending "(brief 67)".

- `corpus/wiki/decisions-docs.md` holds the four sections whole. The lines taken out of `decisions.md` and the lines
  under the new page's first paragraph are the same set, shown with `sort` and `diff`. No line is lost. `decisions.md`
  has 151 body lines, where it had 199, with a short section that links to the new page.
- The links in "Where the docs live" of `architecture.md` and at the end of `status.md` go to the new page.
- **The README had been written again on 2026-12-25,** after this brief was filed. Its row of `sites/` names no site any
  more, so nothing was missing there. It got a row for `vendor/house-style/`, one for the two `domutils-compat` folders,
  and the row of `e2e/` says six sites.
- `docs/architecture.md` says seven sites, with imbatranimos, and six in `e2e/` on the ports 4701 to 4706. It names the
  words check and `vendor/domutils-compat/`. `docs/getting-started.md` has the ports.
- `churchix/corpus/log.md` has its entry for brief 60, dated 2026-12-24, before those of 2026-12-25.
- The two folders held 32 files each, all in `.astro` or `node_modules`, and are gone. `git status --ignored` differs by
  them and by `churchix/packages/ui/node_modules/`, a cache that the test step of `churchix/`'s own check writes.
- Every folder in the README's table exists. The table leaves out `scripts/` and the two dot folders, `.claude/` and
  `.vscode/`.
- `npm run check` exits 0 at the root, and both corpus lints pass.

Nothing waits on a deploy.

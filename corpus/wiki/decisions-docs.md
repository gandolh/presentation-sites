---
summary: Where docs live in this monorepo and who owns them - one doc shape per project (README, PRODUCT, DESIGN and docs/), "corpus" as the name of the workspace only, churchix with its own rules and its own corpus while the finished sites keep checklists, and each site's docs site inside the site. Split out of decisions.md on 2026-12-25. Read before moving a doc or adding a corpus.
updated: 2026-12-25
---

# Decisions: where docs live

The rest of the locked calls are in [decisions.md](decisions.md).

## One doc shape per project; "corpus" names only this workspace

**2026-08-23** — Every project carries `README.md` + `PRODUCT.md` + `DESIGN.md`
at its root and everything else under `docs/`. The per-site `corpus/` directories
became `docs/`, and `churchix/docs/corpus/` became `churchix/docs/wiki/`.

*Rejected:* leaving each project's docs in the shape it grew into; renaming the
root workspace instead.
*Why:* "corpus" had come to mean three different things — the skill workspace at
the root, the Romanian business docs in two sites, and churchix's wiki. The
tooling reads `corpus/` as one specific shape, so the collision actively misled
it. Freeing the word cost only renames. Files whose names collided were renamed
for the job they actually do (`sites/saloon/docs/DESIGN.md` → `docs/tokens.md`, a
token export, not the impeccable design doc; `sites/auto-service/docs/PRODUCT.md` →
`docs/brief.md`). `PRODUCT.md` and `DESIGN.md` keep their exact names at each
project root because impeccable reads them there.

## churchix governs itself

**2026-06** — `churchix/` keeps its own `CLAUDE.md`, its own `docs/corpus/`, and
its own npm-workspaces monorepo.

*Rejected:* folding churchix's docs into this corpus.
*Why:* it is a *product* with its own decision surface (giving, i18n, Orthodox
domain rules), not a marketing site. Its docs are far larger than every other
site's combined; merging them would blow this corpus's retrieval budget.

## churchix runs its own corpus; the finished sites keep checklists

**2026-10-06** (owner) — churchix adopts the corpus-flow lifecycle *inside*
`churchix/` (built 2026-10-07): its
numbered `docs/todo/` items become briefs with done/superseded folders, a log
and a lint. This extends "churchix governs itself" rather than revising it; the
corpus is churchix's own, not this one. It narrows "corpus names only this
workspace": `churchix/corpus/` is a second corpus with the same shape, so the
tooling reads it correctly. saloon and auto-service keep plain
`docs/` checklists. *Rejected:* the same machinery for finished marketing sites.

## Each site's docs site lives inside the site

**2026-09-06** (`eda07a0`) — The docs for a site (Docusaurus since 2026-10-19,
Starlight before) are at
`sites/<site>/docs-site/`, a workspace of their own (`sites/*/docs-site`), built
from the site's own `README.md` / `PRODUCT.md` / `DESIGN.md` / `docs/`.
*Rejected:* a separate docs tree (e.g. `docs-sites/<site>/`) or a docs repo — both
put a site's documentation somewhere a lifted-out site would leave behind, and
"a site is still a directory you can lift out" is a property this repo keeps.
*The cost, and how it is paid:* a project nested inside another project. npm's
path-based `-w` selected both (root scripts now select by package name), and
each site's `tsconfig.json` must exclude `docs-site`. Moving them out is a
larger, separate decision.

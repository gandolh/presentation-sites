---
summary: Locked structural choices for this monorepo — self-contained sites, deploy living elsewhere, env-driven base paths, the mock/real image split, and gitignored business data. The islands' icon and Base UI calls are on decisions-ui.md, the house style and its checks on decisions-house-style.md, the tavi site's calls on decisions-tavi.md. Do not relitigate without a log entry.
updated: 2026-12-24
---

# Decisions

Settled calls. Each is hard to reverse, non-obvious, and had a real alternative.
Changing one needs an explicit revisit plus a [`log.md`](../log.md) entry.

## Sites live under `sites/`, as npm workspaces

**2026-08-23** (revisits the 2026-06 "self-contained, no hoisting" call) — The
four presentation sites moved into `sites/` and the root became an
**npm-workspaces** root (`sites/*`, `packages/*`). One lockfile, one
`node_modules`, one `npm install`. `churchix/` stays outside the workspace with
its own lockfile and its own `packages/*`.

*Superseded:* "every site owns its `package.json`, `node_modules` and build; the
root only proxies scripts", which rejected hoisting to keep sites independently
movable.
*Why the change:* the original reasoning held that the sites share no code. They
did — `url.ts` was byte-identical in all four and `images.ts` differed only in a
list — so the independence was buying isolation that nothing was using while a
bug fix had to be applied four times. Workspaces make the sharing explicit and
bounded (see below) and cost one lockfile.
*What is preserved:* a site is still a directory you can lift out. Its only
in-repo dependency is `@sites/kit`; moving it out means inlining one small
package. Deploy is still per-site and unchanged.

## Deploy lives outside this repo

**2026-06-18** (commit `6d2f237`) — All `deploy/`, `deploy.ts`, `Caddyfile.example`
and `infrastructure/` content was removed. Sites build a static `dist/`; the
upload tooling and Caddy config are maintained elsewhere.

*Rejected:* keeping per-site `deploy.ts` + a shared `scripts/deploy.mjs`.
*Why:* the deploy targets one shared VPS whose Caddy config spans projects beyond
this repo. Five copies of a deploy script drifted against one server, and server
credentials kept wanting to live next to marketing copy.

## Sub-path hosting via an env-driven `base`

**2026-06** — `base: process.env.PUBLIC_BASE ?? '/'` plus a `withBase()` helper
that every internal URL passes through.

*Rejected:* hardcoding `/saloon` in `astro.config.mjs`; hosting each site on its
own domain.
*Why:* one VPS, one Caddy, many sub-paths — but dev must still run at `/`. The
helper makes the difference invisible to components; the cost is that a raw
`href="/x"` anywhere is a bug that only shows up in production.

### The canonical origin is where the site is served

**2026-10-02** — each site's `astro.config.mjs` sets
`site: process.env.PUBLIC_SITE ?? "https://example.com"` next to `base`, and every
URL a crawler reads without a page to resolve against (canonical, `og:url`,
`og:image`, `twitter:image`, JSON-LD `url`/`image`) goes through `absoluteUrl()`
in `@sites/kit`. With no `site`, that helper throws and the build fails.

*Rejected:* keeping a hardcoded per-site origin (`anasaloon.ro`, `bavauto.ro`,
`subcort.ro`, `axatractari.ro`) in each `Base.astro`.
*Why:* none of those domains served the site. vps-deploy serves all of them at
`/<site>/`. Relative `og:image` tags previewed without an image,
and the two demos pointed search engines at fictional brands' domains this repo
does not control. A client site moves to its own domain at launch by building
with `PUBLIC_SITE=https://<domain> PUBLIC_BASE=/`. No code changes.
Recorded by the agent that built it, which took the spec's recommendation.
The owner had not been asked yet.

## Images are addressed by logical name, mock and real are separate sources

**2026-06** — `img("gallery-01")` resolves through `src/content/images.ts`;
committed generated SVG placeholders in `public/images/`, gitignored real photos
in `public/images/real/`.

*Rejected:* committing real photos; editing component paths when photos arrive.
*Why:* these are client sites built before the client's photos exist, and the
photos are real business assets that shouldn't sit in a public git history.
Swapping a source must be a file drop plus an env var, not a diff.

## Real business data is gitignored, with a committed example

**2026-06** — `src/content/site.local.ts` is ignored; `site.local.example.ts` is
committed and documents every field.

*Rejected:* committing real contact details, or reading them from a CMS.
*Why:* these are static sites for small businesses — a CMS is overkill — but
addresses, phone numbers and IBANs shouldn't be in a public repo. The example
file keeps the shape reviewable without exposing the values.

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

## Shared code lives in `@sites/kit`, and the bar is "identical, not similar"

**2026-08-23** (same session, replaces the "duplication is accepted" call made
earlier that day) — `packages/site-kit` holds `withBase()`, the `createImages()`
mock/real pipeline, and the `SiteOverridesOf` type. Sites depend on it as
`"@sites/kit": "*"`.

*Rejected:* leaving `url.ts` and `images.ts` duplicated four times; and, at the
other extreme, a general "shared components" package.
*Why:* the duplication was real and already costing — the `SiteOverridesOf` array
bug existed identically in all four sites and produced type errors in two. Fixing
it once is the whole argument. The package ships **TypeScript source, no build
step**, so there is no build order to get wrong; Vite compiles it as part of the
consuming site, which is also why `import.meta.env.BASE_URL` correctly resolves
to that site's base.

*The bar, which matters more than the package:* only **identical logic** goes in.
Anything a site configures stays in the site. Two things are excluded on purpose
and documented in the package README —

- **`site.local.ts` loading.** `import.meta.glob` resolves relative to the
  calling file, so moving it into the package would glob the package directory.
  It *cannot* be shared, not merely shouldn't be.
- **Placeholder generators.** Each site draws different artwork; sharing them
  would produce a switch statement, not a library.

A site's `images.ts` therefore stays per-site — it supplies data (`hasReal`) to
shared logic.

## The islands' UI dependencies

Icons (one family, inlined at build time) and Base UI under the phone menus
live in [decisions-ui.md](decisions-ui.md).

## The house style, formatted and checked, with Astro

**2026-11-11** — Prettier at width 120, the vendored house-style ESLint config
with a local Astro layer, the tsconfig flags and the `npm run check` gate live
in [decisions-house-style.md](decisions-house-style.md).

## `domutils` goes through a layer of our own

**2026-12-24** (owner: replace a troublesome package, or write a small one, before accepting it) — `domutils` up to
4.0.2 has six advisories and nothing above it takes the fix; a plain override breaks the docs build, because the 4 line
dropped seven names. `vendor/domutils-compat/`, with a copy in `churchix/`, is 4.1.2 with those names put back. Two
steps, never one: the override `^4.1.2` with `npm install` and `npm update domutils`; then the folder as a dependency,
the override `$domutils` and `npm install` twice. `npm ls domutils` is the proof. It goes, with knip's entry, when
`cheerio`, `cheerio-select`, `css-select`, `htmlparser2` and `renderkid` ask for 4.1 themselves.

## Tavi Ceasornicaru

**2026-11-24** — The watch site's calls (English and light only, the stack, the one part table, the fallback ladder,
the owner's defaults) live in [decisions-tavi.md](decisions-tavi.md).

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

## subcort and tractari stay

**2026-10-06** (owner) — The two finished demos stay in this repo and stay
deployed. *Rejected:* moving each to its own repo the way the showcase went, and
taking them down. *Why:* they cost nothing to keep.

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


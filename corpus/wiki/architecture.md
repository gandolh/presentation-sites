---
summary: How this workspace is put together — the sites/ + packages/ layout, the per-site docs-sites, what @sites/kit shares, the shared Astro/Tailwind shape, the mock-vs-real image pipeline, the gitignored real-data split, and where deploy lives.
updated: 2026-12-25
---

# Architecture

## The repo shape

```
presentation-sites/
  package.json        npm-workspaces root: ["sites/*", "sites/*/docs-site", "packages/*"]
  package-lock.json   one lockfile for every site and package
  node_modules/       hoisted; per-site node_modules do not exist
  sites/<name>/       one deployable site per workspace
  sites/<name>/docs-site/  that site's Docusaurus docs — a workspace of its own
  packages/site-kit/  @sites/kit — the only code shared between sites
  churchix/           NOT a workspace here — its own root, lockfile and packages/*
  corpus/             this knowledge workspace
  design/             approved design records: the redesign board's pages, tavi's sketch
  .vscode/            launch configs (one per project)
```

`npm install` runs **once at the root**. Root scripts are thin passthroughs onto
the workspace **by package name** (`"saloon:dev": "npm run dev -w ana-saloon"`),
and `npm run build` builds every site. Not by path: npm reads `-w sites/saloon`
as every workspace at or under that directory, which since the docs-sites also
selects `sites/saloon/docs-site` and made every passthrough exit 1.

**churchix is deliberately outside the workspace.** It is itself an
npm-workspaces monorepo (`packages/*`, `apps/*`); nesting one workspace root
inside another does not work, and its release cadence is its own. Install and
build it separately.

## Shared code — `@sites/kit`

[`packages/site-kit`](../../packages/site-kit/) holds the code that was
byte-identical across sites: `withBase()`, `createImages()`, and the
`SiteOverridesOf` type. Sites depend on it as `"@sites/kit": "*"`.

Two mechanics matter:

- **No build step.** The package exports TypeScript source
  (`"exports": { ".": "./src/index.ts" }`). Each site lists it under
  `vite.ssr.noExternal` in `astro.config.mjs` so the static build compiles it
  instead of trying to `require()` raw TS from `node_modules`. Omit that and the
  site builds fine in dev and fails at build time.
- **`import.meta.env` belongs to the consumer.** Because Vite compiles the
  package as part of each site, `BASE_URL` and `PUBLIC_IMAGE_SOURCE` resolve to
  *that site's* values. One implementation, correct per site.

The bar is **identical logic, not similar logic** — see
[decisions.md](decisions.md) for what is excluded and why.

## The standard site (saloon, auto-service, subcort, tractari)

All four share one shape:

- **Astro 7, static output**, with **React 19 islands** (`@astrojs/react`) only
  where interactivity is needed. Tailwind **v4** via `@tailwindcss/vite` — no
  `tailwind.config.js`; tokens live in the CSS.
- **Icons (saloon only, so far):** `astro-icon` + `@iconify-json/ph` inlines
  Phosphor SVGs at build time; the one React island uses
  `@phosphor-icons/react`. The other three sites still hand-roll their SVGs.
- **`base` is env-driven**: `base: process.env.PUBLIC_BASE ?? '/'` in
  `astro.config.mjs`. Every internal URL goes through `withBase()` from
  `@sites/kit` so the site works at `/` in dev and at `/<site>` on the VPS.
- **Content is typed TypeScript, not markdown collections** — `src/content/*.ts`
  exports (`site.ts`, `gallery.ts`, `faq.ts`, `images.ts`). Components import them.
  `images.ts` is now a few lines supplying this site's `hasReal` list to
  `@sites/kit`; `url.ts` is gone, replaced by importing `withBase` from the kit.
- `tractari` adds **Three.js** for one scene; `subcort` adds Three.js, Motion
  and anime.js; tractari's gsap went with its 2026-11-13 redesign. `tavi` (since
  2026-11-24) shares the shape without the image pipeline, typed site content or a
  docs site, and with `noUncheckedIndexedAccess` on from the start; it will add
  three.js 0.187.0 in one island and draw its SVG at build time from one part
  table in `src/movement/` ([decisions-tavi.md](decisions-tavi.md)).

### The image pipeline (mock vs real)

Each site addresses images by **logical name**, never by path:

```
src/content/images.ts    img("hero") → a URL, resolved by source
public/images/<name>.svg          committed mock placeholders (generated)
public/images/real/<name>.jpeg    real photos — GITIGNORED
```

`img(name)` picks the source from `IMAGE_SOURCE` / `PUBLIC_IMAGE_SOURCE`, and
falls back to the mock when a logical name has no real photo (the `HAS_REAL` list
in `images.ts` says which names do). At build time a listed name whose file is
missing falls back to its mock with a warning, and fails the build when
`REQUIRE_REAL_PHOTOS=1`, which vps-deploy sets for the sites with real photos. This is why swapping a real photo in is a
file drop, never a code edit — see [`sites/saloon/docs/ADR.md`](../../sites/saloon/docs/ADR.md).

Mock placeholders are **generated**, not hand-drawn:
`node sites/<site>/scripts/gen-placeholders.mjs`. Keep the generator and the gallery
list in `src/content/gallery.ts` in sync — a generator that emits more images
than the gallery renders just leaves dead files in `public/`.

`subcort` is the exception: since its 2026-08-23 rework it ships **no
photography at all** and has no gallery. Every graphic — the WebGL hero, the
exploded axonometric, the scale plan, the OG card (`npm run subcort:og`) — is
projected from a single marquee model in `sites/subcort/src/lib/draft.ts`. The
mock/real pipeline stays wired via `@sites/kit` so photos could be added later,
but nothing resolves through it today.

**The image source is per-command, and the defaults differ by site.** A site that
has real photos (`saloon`, `auto-service`) defaults `dev`, `preview` **and
`build`** to them, with `:mock` variants as the escape hatch. A site that has none
(`subcort`) has no image commands left at all. Before 2026-08-23 `build`
was mock everywhere, so `npm run saloon:build` silently shipped grey placeholders
while `npm run saloon:dev` showed the real photos — check this first if a deployed
site looks wrong.

### Real data stays out of git

Per-site business truth — phone numbers, addresses, IBANs, coordinates — lives in
`src/content/site.local.ts`, which is **gitignored**. A committed
`site.local.example.ts` documents the shape. Same rule for `public/images/real/*`,
where only `.gitkeep` and `README.md` are tracked.

## Where the docs live

One shape per project, so a fresh reader never has to guess:

```
<site>/
  README.md      how to run it, what it is, its sub-path
  PRODUCT.md     product truth       ┐ impeccable artifacts — these exact
  DESIGN.md      the visual system   ┘ names, at the project root
  docs/          STATUS, LEGAL, MARKETING, todo/ … (mostly Romanian)
```

`corpus/` at the root is this workspace. churchix runs a second one with the
same shape at [`churchix/corpus/`](../../churchix/corpus/index.md), scoped to
churchix. Per-site knowledge for the marketing sites is `docs/`. See
[decisions-docs.md](decisions-docs.md).

## churchix — the exception

`churchix/` is an **npm-workspaces monorepo** (`packages/*`, `apps/*`,
`services/*`) building a white-label church platform: shared `@churchix/ui`,
`@churchix/schemas`, `@churchix/config`, and one independent Astro app per church
under `apps/`. Apps never depend on each other; there is no shared runtime or
central backend. Read [`churchix/CLAUDE.md`](../../churchix/CLAUDE.md) before
touching it — it is the source of truth for that subtree, not this page.

## Deploy

**Deploy is not in this repo.** Each site builds to a static `dist/` and is served
by **Caddy** under its own sub-path on a shared VPS; the build+upload tooling was
moved out in commit `6d2f237` (2026-06-18). Don't re-add deploy scripts here
without revisiting [decisions.md](decisions.md).

## Docs sites

Each site has a **Docusaurus docs site** at `sites/<site>/docs-site/` (Starlight
until 2026-10-19), and churchix has its own at `churchix/docs-site/`. tavi's
was added on 2026-11-25 ([decisions-tavi.md](decisions-tavi.md)); it differs in
three ways: it has no diagrams step, it writes four pages of its own besides the
rendered three (the part table, the chapter engine, the 3D island, the copy rule),
and its sync script copies an image into the docs and turns a link to any other
repo file into its label, so no page names the repository's host or account.
Each is a workspace of its own
(`@sites/<site>-docs`), excluded from its parent site's `tsconfig.json` so
`astro check` on the site does not walk its `.tsx` files.

- **Build:** `npm run <site>:docs` from the root (or `npm run docs` inside the
  docs-site) runs `sync-corpus`, then `diagrams`, then
  `docusaurus build --out-dir dist`. Hashed assets land under `<base>assets/`.
- **Content:** `scripts/sync-corpus.mjs` renders the site's own `README.md`,
  `PRODUCT.md`, `DESIGN.md` and selected `docs/*` (its `PAGES` list, whose slugs
  are the URLs) into `docs/wiki/`, which is gitignored; each rendered page
  carries a banner naming its source under `sites/<site>/`. It is not this
  corpus; the script name is historical. Each link is resolved against its
  source file: a page in `PAGES` becomes a link between docs pages, anything
  else in the repo a GitHub URL (`tree/` for a folder, `raw/` for an image).
  `onBrokenLinks: 'throw'` fails the build on a dead one. The one authored page
  is `docs/index.mdx`, served at the base.
- **Theme:** each site picks one mode in `docusaurus.config.ts` — saloon and
  subcort light only, the other three dark only, none with a toggle — and puts
  its own tokens on Infima's `--ifm-*` variables in `src/css/custom.css`. The
  `browserslist` in each docs package is load-bearing: without it Infima's
  tokens beat the site's.
- **Diagrams:** `scripts/build-diagrams.mjs` compiles archify JSON from
  `diagrams/` into HTML under `static/diagrams/`, and the HTML is **committed**,
  because archify is a per-machine agent skill rather than an npm dependency. No
  site has a diagram yet (2026-10-19); the mechanism is in place.
- **Base:** `/<site>/docs/` is baked into `docusaurus.config.ts` (`DOCS_BASE`
  overrides it), with `url` set to the production origin, the same one the
  site's `astro.config.mjs` uses; vps-deploy verifies the base rather than
  setting it. Deployed at `/<site>/docs/`.
- **Gotchas** (2026-10-19): Docusaurus serves a file named `readme.md` at its
  folder's URL, so the sync writes `slug:` on every page to keep
  `/wiki/readme/`. In a `.md` page the `:::note[Title]` form renders an unknown
  element, so the banner's title is the note's first line.
  `@docusaurus/tsconfig` sets `baseUrl`, which TypeScript 6 rejects (TS5101),
  so each docs `tsconfig.json` sets `"ignoreDeprecations": "6.0"`. Prism paints
  a code block's background inline, so `custom.css` overrides it with
  `!important`. `build-diagrams.mjs` tolerates a missing `diagrams/`, since git
  keeps no empty folder.


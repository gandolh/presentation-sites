# Getting started

## Prerequisites

- Node 26 or later and npm 11.21.3 or later; `.nvmrc` names 26.15.0, which is the version the checks run on.
- npm, which comes with Node.

Nothing else. The sites need no database, no accounts and no env file to build.

## Install

Install once, at the repo root:

```bash
npm install
```

npm resolves every workspace in `sites/*`, `sites/*/docs-site` and `packages/*`, and hoists the dependencies into the root `node_modules/`. There are no per-site installs and no per-site lockfiles. `churchix/` is the exception, see [churchix](#churchix) below.

## Run one site

The root `package.json` has the same set of scripts for each site:

| Script | What it runs |
|---|---|
| `npm run <site>:dev` | Astro dev server, <http://localhost:4321/> by default |
| `npm run <site>:build` | Static build into `sites/<site>/dist/` |
| `npm run <site>:preview` | Serves the last build |
| `npm run <site>:docs` | Builds the site's docs site, see [Docs sites](#docs-sites) |
| `npm run <site> -- <script>` | Any other script of that site, for example `npm run saloon -- dev:mock` |

`<site>` is one of `saloon`, `auto-service`, `subcort`, `tractari`, `tavi`, `design-study`. The scripts select each workspace by its package name, never by path, because a path would also select the site's nested docs site. The package names are `ana-saloon`, `bavauto-gorj`, `subcort`, `tractari`, `tavi-ceasornicaru` and `design-study`.

You can also run a site's own scripts from inside it: `cd sites/saloon && npm run dev`.

VS Code users get a "dev server" launch entry per site in `.vscode/launch.json`.

### Another port

Pass the flag through both npm layers, hence the two `--`:

```bash
npm run tractari:dev -- -- --port 5321
```

When its output is not a terminal, as in a script or a background job, Astro 7's `astro dev` detaches and prints its pid. Stop it with `npx astro dev stop` from the site's folder, or kill that pid.

## Real data and placeholders

Real business details such as the phone, address, company ID and map coordinates live in `src/content/site.local.ts` inside each site. That file is gitignored. The committed `site.local.example.ts` shows its shape, and the build merges it over the placeholders in `site.ts` when it exists. Without it the site builds with placeholders.

Real photos live in `public/images/real/`, also gitignored. Each site addresses images by a logical name, and `@sites/kit` picks the real photo or the committed SVG placeholder:

- **saloon** asks for real photos in `dev`, `build` and `preview`. On a clone without them, use the mock variants: `npm run saloon -- dev:mock`, `npm run saloon:build:mock`.
- **auto-service** asks for real photos too, but lists none, so it looks the same either way. It draws its workshop instead. Its mock variants match the salon's: `npm run auto-service -- dev:mock`, `npm run auto-service:build:mock`.
- **subcort**, **tractari** and **design-study** use placeholders or drawings by default.

`npm run saloon:placeholders` regenerates the salon's SVG placeholders, and `design-study` has the same script. `npm run auto-service:placeholders` writes the workshop's favicon. `npm run subcort:og` redraws subcort's social card.

## Build

```bash
npm run build            # every site; docs sites are built separately
npm run tractari:build   # one site
```

Each site builds to `sites/<site>/dist/`, which git ignores. The base path comes from `PUBLIC_BASE`, so a site works at `/` locally and at `/<site>/` when deployed.

## Docs sites

Each site has a Docusaurus docs site at `sites/<site>/docs-site/`, a workspace of its own named `@sites/<site>-docs`:

```bash
npm run saloon:docs      # → sites/saloon/docs-site/dist/, base /saloon/docs/
```

The script renders the site's own `README.md`, `PRODUCT.md`, `DESIGN.md` and selected `docs/` files into `docs/wiki/`, compiles any diagrams, then runs `docusaurus build --out-dir dist`. Edit the site's own files, never the generated pages under `docs/wiki/`: every build rewrites them. A link in those files to a page the docs site renders becomes a link between docs pages, and a link to anything else in the repo opens it on GitHub. A broken link fails the build. The base `/<site>/docs/` is set in the docs site's `docusaurus.config.ts` and `DOCS_BASE` overrides it. The live copy is at `/<site>/docs/`.

To look at a build, serve `dist/` under its base with any static server, not `docusaurus serve`, which mishandles the hashed font files when URLs end in a slash:

```bash
mkdir -p /tmp/serve/saloon && ln -sfn "$PWD/sites/saloon/docs-site/dist" /tmp/serve/saloon/docs
python3 -m http.server 4360 --directory /tmp/serve   # → http://localhost:4360/saloon/docs/
```

churchix has its own docs site at `churchix/docs-site/`.

## churchix

`churchix/` is not part of this workspace. It has its own lockfile and its own `packages/*` and `apps/*` workspaces. From the root:

```bash
npm run churchix:install          # npm install inside churchix/
npm run churchix:build            # builds every churchix workspace
npm run churchix -- dev:bac       # dev server for the one parish app
```

That dev script sits one npm layer deeper, so a port flag needs three `--`: `npm run churchix -- dev:bac -- -- --port 5323`.

Read [churchix/README.md](../churchix/README.md) and [churchix/CLAUDE.md](../churchix/CLAUDE.md) before changing it.

## Checks

```bash
npm run check            # the gate: typecheck, lint, format check, conventions, saloon bots
npm run check:fast       # astro check in the sites with a changed file, then ESLint on the changed files
npm run format           # Prettier writes every file it covers; Markdown stays out
npm run test:e2e         # Playwright over the four business sites
bash corpus/lint.sh      # health check for the project wiki
```

`npm run check` runs before every hand-back. Its parts have their own scripts:

| Script | What it runs |
|---|---|
| `npm run typecheck` | `tsc` over `e2e/` and the kit, then `astro check` in every site |
| `npm run lint` | ESLint with the house config and an Astro layer, from the root |
| `npm run format:check` | Prettier at width 120; Markdown, churchix, the docs sites and design-study stay out |
| `npm run check:conventions` | knip, dependency-cruiser and the house checkers `check-base-ui` and `check-structure` |
| `npm run saloon:bots` | typecheck and `node:test` suite of saloon's `marketing/bots/` service |

`npm run check:fast` is the quick subset, and Claude Code's Stop hook runs it. The setup and its exceptions are on [decisions-house-style.md](../corpus/wiki/decisions-house-style.md).

`npm run test:e2e` starts one dev server per site on ports 4701 to 4706 and runs every spec at phone and desktop size. Build the sites first, because the contrast spec reads `dist/` (`npm run saloon:build:mock` and `npm run auto-service:build:mock` where the real photos are missing). `SITES=tractari npm run test:e2e` runs one site. What each spec covers: [architecture.md](architecture.md).

## Deploy

Not in this repo. Each site's `dist/` is served by Caddy under its own path on the VPS, and the build and upload tooling lives in a separate deploy repo, vps-deploy, where the owner runs `node cli.ts <site> deploy`. See [corpus/wiki/decisions.md](../corpus/wiki/decisions.md) before adding deploy scripts here.

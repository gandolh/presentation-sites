---
summary: What presentation-sites is — a monorepo of independent Romanian marketing sites plus two English ones (tavi, a watch site, built 2026-11-24 to 25; imbatranimos, a page for ImbatranimOS, built 2026-12-22), who each one is for, and what lives at the top level.
updated: 2026-12-22
---

# Overview

`presentation-sites` is a **monorepo of presentation/marketing websites**, one
npm workspace per site under `sites/`. The root hoists every dependency into one
`node_modules` with one lockfile, and the sites share exactly one package,
`@sites/kit` (`packages/site-kit/`) — sub-path URLs, the mock/real image
pipeline and one type; nothing else crosses between them (see
[decisions.md](decisions.md)). The root carries passthrough npm scripts, shared
editor config and this corpus. Each site also has its own **documentation site**
— a Docusaurus project at `sites/<site>/docs-site/`, built with
`npm run <site>:docs` (see [architecture.md](architecture.md#docs-sites)).

Most sites are Romanian-language, for businesses in **Târgu-Jiu / Gorj / Oltenia**. The two exceptions are
English: tavi, for a person, and imbatranimos, for a piece of software.

## The cast

| Site | What it is | Sub-path |
|---|---|---|
| [`saloon/`](../../sites/saloon/) | **Ana Saloon** — boutique nail salon, Târgu-Jiu. The most complete site; also carries `marketing/bots/`, an automation service. | `/saloon` |
| [`auto-service/`](../../sites/auto-service/) | **BavAuto Gorj** — independent BMW-specialist auto service, Târgu-Jiu. | `/auto-service` |
| [`subcort/`](../../sites/subcort/) | **Subcort** — demo event-tent rental site for Gorj/Oltenia. | `/subcort` |
| [`tractari/`](../../sites/tractari/) | **AXA Tractări** — demo car-towing site. Minimalist, with a Three.js night-road hero. | `/tractari` |
| [`tavi/`](../../sites/tavi/) | **Tavi Ceasornicaru** — an interactive watch movement you wind, slow down and take apart, drawn on warm paper, for a friend who mends wristwatches. English, light only. Built 2026-11-24 to 25 (briefs 09-20), not yet redeployed; see [decisions-tavi.md](decisions-tavi.md). | `/tavi` |
| [`imbatranimos/`](../../sites/imbatranimos/) | **ImbatranimOS** — one page on what the owner's web desktop is today and how to run it, with captures from a real run. English, light only, no docs site of its own. Built 2026-12-22 (brief 47), not deployed yet; see [decisions-imbatranimos.md](decisions-imbatranimos.md). | `/imbatranim-os` |
| [`design-study/`](../../sites/design-study/) | **Nineteen Renderings** — not a marketing site but a UI/UX study: one fictional blog rendered in 19 design languages, each with a library page, content held constant. `noindex` by decision. | `/design-study` |
| [`churchix/`](../../churchix/) | **Churchix** — a white-label *platform* for Orthodox church sites + giving. Its own npm-workspaces monorepo; the odd one out. | per-church |

`churchix/` is structurally different from the rest: it is a product with shared
`@churchix/*` packages and one independent Astro app per church, not a single
site. It keeps its own [`CLAUDE.md`](../../churchix/CLAUDE.md) and its own
corpus at [`churchix/corpus/`](../../churchix/corpus/index.md).

A `showcase/` gallery site used to live here and was moved out of the repo
(commit `93eba5d`, 2026-07-17). Nothing in this repo should reference it.

## Where to go next

- How it's put together → [architecture.md](architecture.md)
- Locked choices you shouldn't relitigate → [decisions.md](decisions.md)
- Current state of each site → [status.md](status.md)

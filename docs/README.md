# presentation-sites docs

Start with the [main README](../README.md). This folder holds what it links to.

| File | What it covers |
|---|---|
| [getting-started.md](getting-started.md) | Install, run one site, real vs placeholder photos, builds, docs sites, churchix, the checks and the Playwright specs |
| [architecture.md](architecture.md) | How the workspaces fit together, what `@sites/kit` shares, what `e2e/` and the house style cover, where each kind of doc lives |
| [adding-a-site.md](adding-a-site.md) | The steps for adding a new site to the workspace and to the checks |
| [images/](images/shots.md) | The screenshots in the README, and how each was made |

## The sites

Each project keeps its own README, PRODUCT.md and DESIGN.md at its root and its other notes in its own `docs/`. Its docs site renders those files.

| Site | What it is | Live | Docs site | Source |
|---|---|---|---|---|
| saloon | Ana Saloon, a nail salon in Târgu-Jiu. Client site; also holds `marketing/bots/`, an automation service | `/saloon/` | `/saloon/docs/` | [README](../sites/saloon/README.md), [STATUS](../sites/saloon/docs/STATUS.md) |
| auto-service | BavAuto Gorj, a BMW repair garage in Târgu-Jiu. Client site | `/auto-service/` | `/auto-service/docs/` | [README](../sites/auto-service/README.md), [STATUS](../sites/auto-service/docs/STATUS.md) |
| tractari | AXA Tractări, a car-towing firm in Oltenia. Demo with a made-up firm | `/tractari/` | `/tractari/docs/` | [README](../sites/tractari/README.md) |
| subcort | Subcort, event tent rental in Gorj. Demo with a made-up firm | `/subcort/` | `/subcort/docs/` | [README](../sites/subcort/README.md) |
| design-study | Nineteen Renderings, one made-up blog drawn in 19 design styles. A UI study, not a marketing site | `/design-study/` | `/design-study/docs/` | [README](../sites/design-study/README.md), [style dossiers](../sites/design-study/docs/styles/README.md) |
| tavi | Tavi Ceasornicaru, an interactive watch movement for a friend who mends wristwatches. English | `/tavi/` | `/tavi/docs/` | [README](../sites/tavi/README.md), [PRODUCT](../sites/tavi/PRODUCT.md), [DESIGN](../sites/tavi/DESIGN.md) |
| imbatranimos | A page for ImbatranimOS, a small Linux computer whose screen is a browser tab. English | not deployed yet; `/imbatranim-os/` | none of its own: the page links to ImbatranimOS's docs, `/imbatranim-os/docs/` | [README](../sites/imbatranimos/README.md), [PRODUCT](../sites/imbatranimos/PRODUCT.md), [DESIGN](../sites/imbatranimos/DESIGN.md) |
| churchix | Churchix, a white-label platform for Orthodox parish sites, with one parish app so far | `/churchix/` | `/churchix/docs/` | [README](../churchix/README.md), [wiki](../churchix/corpus/index.md) |

Going deeper: the [project wiki](../corpus/index.md) covers the monorepo itself: its layout, the decisions behind it and the current status of each site.

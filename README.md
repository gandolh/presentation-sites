# presentation-sites

Websites for small businesses in Gorj, Romania, one static Astro site per business, kept together in one npm-workspaces repo. It also holds Churchix, a platform for parish sites, tavi, an interactive explainer of a wristwatch movement, and a design study.

<table>
<tr>
<td width="33%" valign="top"><img src="docs/images/saloon-home.webp" alt="Ana Saloon home page on a blush ground: the headline 'Unghii care vorbesc despre tine', a green WhatsApp booking button, a placeholder where the hero photo goes, and the 'Servicii & prețuri' card with prices from 80 lei"><br><b>Nail salon</b>, Târgu-Jiu<br><code>/saloon/</code></td>
<td width="33%" valign="top"><img src="docs/images/auto-service-home.webp" alt="BavAuto Gorj home page on warm graphite: the headline 'BMW-ul tău, pe mâini care îl citesc.' beside a light card with a red call button, a WhatsApp button and three common faults to write about"><br><b>BMW repair garage</b>, Târgu-Jiu<br><code>/auto-service/</code></td>
<td width="33%" valign="top"><img src="docs/images/tractari-home.webp" alt="AXA Tractări home page on dark asphalt: the headline 'Tractări auto pe platformă.' above a board of three phone lines, the first one in orange"><br><b>Car towing</b> demo, Oltenia<br><code>/tractari/</code></td>
</tr>
<tr>
<td width="33%" valign="top"><img src="docs/images/subcort-home.webp" alt="Subcort home page: the headline 'Un spațiu pregătit, oriunde ai nevoie de el.' on a white card over a sage grid, a line drawing of a marquee tent, and a strip of tent sizes below it"><br><b>Event tent rental</b> demo, Gorj<br><code>/subcort/</code></td>
<td width="33%" valign="top"><img src="docs/images/churchix-home.webp" alt="Parish home page built on Churchix: the parish name in a large cream serif on a burgundy band, a card with the next service and this week's schedule, and a card for donating by bank transfer"><br><b>Orthodox parish</b> on the Churchix platform<br><code>/churchix/</code></td>
<td width="33%" valign="top"><img src="docs/images/tavi-home.webp" alt="tavi home page on warm paper: the headline 'Six beats every second' and a Start with the mainspring button beside a labelled drawing of a watch movement from the back, with the barrel, wheel train, escape wheel and balance"><br><b>Watch movement explainer</b>, in English<br><code>/tavi/</code></td>
</tr>
<tr>
<td width="33%" valign="top"><img src="docs/images/design-study-home.webp" alt="Nineteen Renderings index page: the title on a dark background above a grid of style cards, starting with Minimalism, Swiss Design and Bento Grid"><br><b>Design study</b>: one blog in 19 styles<br><code>/design-study/</code></td>
</tr>
</table>

**Status:** Maintenance and demos, as of the [status page](corpus/wiki/status.md) (updated 2026-12-05). All seven are live on the production site; the redesigns of the salon, the garage, the tent site and the towing site went live on 2026-11-28. The pictures show local builds of `main` on 2026-12-06, with placeholder photos and phone numbers, so they include copy fixes that wait on a deploy. The two client sites, the salon and the garage, are code-complete and wait on the owners' real data, so both still show a "site în lucru" banner. The towing and tent sites are finished demos for made-up firms. tavi is built but not announced yet. Churchix is the only one with an open roadmap.

## What it does

- Gives each business its own Romanian-language site. The salon, the garage and the towing firm are built around one action: phone the business or message it on WhatsApp. The tent site has no calls to action on purpose; it explains the service and leaves the contact details to the visitor.
- Builds each site to plain static files, which Caddy serves under the site's own path on the production domain.
- Keeps real phone numbers, addresses and photos out of git. They sit in gitignored files that the build merges in, so a clone builds with placeholders.
- Gives every site a docs site at `/<site>/docs/`, rendered from that site's own README, PRODUCT.md, DESIGN.md and notes.

The sites share one small package, `@sites/kit`, and nothing else, so you can redesign or remove one without touching the others. There is no CMS. Content is typed TypeScript inside each site, and changing it means a rebuild. Deploy lives in a separate repo.

## How it works

`package.json` at the root is an npm-workspaces root over `sites/*`, `sites/*/docs-site` and `packages/*`. Each site is Astro 7 with static output, React islands where something has to be interactive, and Tailwind v4, except design-study, which uses none. Root scripts such as `saloon:dev` pass through to one workspace by its package name. `@sites/kit` supplies base-path URLs and the switch between committed SVG placeholders and real photos. The four business sites share one house style for format, lint and typecheck, and one Playwright folder, `e2e/`, that checks their phone menus, contrast, focus ring, reduced motion and overflow at phone width. churchix is its own monorepo inside this one, with its own lockfile. More in [docs/architecture.md](docs/architecture.md).

## Run it locally

Requires Node 26 or later and npm 11.21.3 or later (`.nvmrc` names 26.15.0). Tested on Node 26.15.0.

```bash
npm install            # once, at the root; covers every site
npm run tractari:dev   # Astro dev server, http://localhost:4321/ by default
```

Swap `tractari` for `saloon`, `auto-service`, `subcort`, `tavi` or `design-study`. The salon's and the garage's `dev` scripts ask for real photos, which are not in git, so on a fresh clone use their mock variants: `npm run saloon -- dev:mock` or `npm run auto-service -- dev:mock`. Builds, docs sites, churchix, the port flag and the checks (`npm run check`, `npm run test:e2e`): [docs/getting-started.md](docs/getting-started.md).

## Project layout

| Path | What lives there |
|---|---|
| `sites/` | One workspace per site: `saloon`, `auto-service`, `subcort`, `tractari`, `tavi`, `design-study`. Each has its own README, PRODUCT.md, DESIGN.md and a Docusaurus `docs-site/` |
| `packages/site-kit/` | `@sites/kit`, the only code the sites share |
| `e2e/` | Playwright specs for the four business sites: the shared checks and one spec per site |
| `churchix/` | Churchix, a white-label platform for Orthodox parish sites. Its own monorepo, not a workspace here |
| `corpus/` | The repo's wiki: layout, decisions, status, work briefs |
| `docs/` | The guides and images this README links to |
| `vendor/house-style/` | A generated copy of the house style the root configs extend. Never edited by hand |
| `package.json` | Workspace root, the per-site passthrough scripts and the checks |

## Docs

- [docs/](docs/README.md): every site with its live path, docs site and README, plus setup, checks, architecture and adding a site
- Docs sites: `/<site>/docs/`, for example `/saloon/docs/`
- [Project wiki](corpus/index.md): decisions, status and the briefs behind past work
- [churchix/README.md](churchix/README.md) and its own [wiki](churchix/corpus/index.md)

## License

No license file yet; all rights reserved.

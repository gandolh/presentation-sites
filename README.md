# presentation-sites

Websites for small businesses in Gorj, Romania, and a few pages for friends and side projects. Each is its own Astro
site, and they share one repo.

<table>
<tr>
<td width="50%" valign="top"><img src="docs/images/saloon-home.webp" alt="Unghii by Ana: the headline Unghii care vorbesc despre tine, a green WhatsApp button, a slot for the photo and a card of services with prices from 80 lei"><br><b>A nail salon</b> in Târgu-Jiu, <code>/saloon/</code></td>
<td width="50%" valign="top"><img src="docs/images/auto-service-home.webp" alt="BavAuto Gorj: the headline BMW-ul tău, pe mâini care îl citesc beside a light card with a red call button and three common faults"><br><b>A BMW garage</b> in Târgu-Jiu, <code>/auto-service/</code></td>
</tr>
<tr>
<td valign="top"><img src="docs/images/subcort-home.webp" alt="Subcort: the headline Un spațiu pregătit, oriunde ai nevoie de el on a sage grid, a drawn tent, and a strip of sizes"><br><b>Event tents</b>, a demo, <code>/subcort/</code></td>
<td valign="top"><img src="docs/images/tractari-home.webp" alt="AXA Tractări: the headline Tractări auto pe platformă above a board of three phone lines, the first in orange"><br><b>Car towing</b>, a demo, <code>/tractari/</code></td>
</tr>
<tr>
<td valign="top"><img src="docs/images/churchix-home.webp" alt="A parish page: its name on burgundy, the next service, the week's schedule and a card for donations"><br><b>An Orthodox parish</b>, on the Churchix platform, <code>/churchix/</code></td>
<td valign="top"><img src="docs/images/tavi-home.webp" alt="Tavi Ceasornicaru: the headline Six beats every second beside a labelled drawing of a watch movement"><br><b>How a wristwatch works</b>, in English, <code>/tavi/</code></td>
</tr>
<tr>
<td valign="top"><img src="docs/images/imbatranimos-home.webp" alt="The ImbatranimOS page: A small Linux computer whose screen is a browser tab, beside a recording of the desktop"><br><b>ImbatranimOS's page</b>, in English, <code>/imbatranim-os/</code></td>
<td valign="top"><img src="docs/images/design-study-home.webp" alt="Nineteen Renderings: a dark index of design styles from Minimalism to Painterly Anime"><br><b>One blog in 19 styles</b>, a study, <code>/design-study/</code></td>
</tr>
</table>

**Status:** All are live except ImbatranimOS's page, which waits for a deploy. The salon and the garage are finished and
wait for their owners' real photos and numbers, so both still say *Site în lucru*. The
[status page](corpus/wiki/status.md) has the details per site.

## What it does

- Gives a business one page that does one thing: gets a customer to call or to write on WhatsApp. The tent site has no
  such buttons, on purpose.
- Builds to plain static files, so there's nothing to log in to, patch or keep running.
- Keeps real phone numbers, addresses and photos out of git. A clone builds with placeholders, which is what the
  pictures above show.

There's no CMS. The text is typed TypeScript inside each site, and a change is a rebuild.

## How it works

`sites/` holds one Astro workspace per site. They share a small kit for paths and images, one set of checks, and one
folder of browser tests that looks at contrast, focus, reduced motion and phone width. Any of them can be redesigned or
removed without touching the others. Churchix is its own monorepo inside this one, with its own lockfile. More in
[docs/architecture.md](docs/architecture.md).

## Run it locally

You need Node 26 and npm 11.21.3 or later.

```bash
npm install
npm run tractari:dev             # http://localhost:4321/
npm run saloon -- dev:mock       # the salon and the garage need this, with placeholder photos
```

The other names are `subcort`, `tavi`, `imbatranimos` and `design-study`. Churchix has its own install:

```bash
npm run churchix:install
npm run churchix -- dev:bac
```

[docs/getting-started.md](docs/getting-started.md) covers the builds, the ports, the docs sites and the checks.

## Project layout

| Path | What lives there |
|---|---|
| `sites/` | One folder per site, each with its own README, PRODUCT.md and DESIGN.md |
| `packages/site-kit/` | The code the sites share |
| `churchix/` | The parish platform |
| `e2e/` | The browser tests of six sites; the design study has none and churchix keeps its own |
| `vendor/house-style/` | The shared format and lint rules, a generated copy |
| `vendor/domutils-compat/`, `churchix/vendor/domutils-compat/` | A small layer that lets the docs builds use the fixed `domutils` |
| `design/` | The sketches the designs were picked from |
| `docs/` | Setup, architecture, how to add a site, and the images used here |
| `corpus/` | The repo's wiki: decisions, status and the briefs that built it |

## Docs

- [docs/](docs/README.md): every site with its path and its own README, plus setup and architecture
- [docs/adding-a-site.md](docs/adding-a-site.md): the steps for a new one
- [churchix/README.md](churchix/README.md): the parish platform
- [corpus/](corpus/index.md): decisions and where things stand

## License

No license yet; all rights reserved.

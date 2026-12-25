# Churchix

A starting point for Romanian Orthodox parishes that want a website: service times, announcements, prayer lists and ways to
give. Each parish gets its own copy, with its own colours and texts, and shares nothing with the others but code.

![A parish page: its name on burgundy, the next service, the week's schedule and a card for donations](../docs/images/churchix-home.webp)

**Status:** Early. One example parish is built and live at `/churchix/`. Its name and history are real and public; the
phone, email, bank account and priest's name are blanks for the parish to fill in.

## What it does

- Puts the next service and the week's schedule on the first screen, worked out from one list.
- Shows the parish's bank account with a copy button, and explains how to redirect 3.5% of income tax to it.
- Lets people write a *pomelnic*, the names to be prayed for, for the living and the dead. The form needs somewhere to
  send it; until a parish sets that, the page says so and asks people to bring the list to church.
- Changes its look from a handful of values: two colours, a background, a font, a logo.

There's no central server, no accounts and no shared database. If one parish leaves, nothing happens to the rest. It never
handles card payments: a parish can link to a payment page of its own.

## Screenshots

| The service times | Ways to give |
|---|---|
| ![The schedule page: Saturday vespers at 17:00, the Sunday liturgy at 09:30, and feast days](docs/images/program.webp) | ![The giving page: a bank transfer card with a placeholder IBAN and a copy button, and a card about the 3.5% tax redirection](docs/images/giving.webp) |

![The parish on a phone: the next service, the week, a donate button, and a bar of five places at the bottom](docs/images/phone-home.webp)

## How it works

A parish is a thin Astro site in `apps/`: its texts, its schedule and one `site.json`. The pages it shows come from shared
components, and shared schemas stop a build when a date or a field is wrong. The result is plain files that any web host
can serve. More in the wiki: [architecture](corpus/wiki/architecture.md) and
[why each parish stands alone](corpus/wiki/independence-model.md).

## Run it locally

You need Node 26 and npm 11.21.3 or later. This folder has its own install, separate from the sites around it:

```bash
cd churchix
npm install
npm run dev:bac          # http://localhost:4321/
npm run build            # static files in apps/parohia-harlesti-bacau/dist/
```

`npm run check` runs everything a change has to pass.

## Project layout

| Path | What lives there |
|---|---|
| [`apps/`](apps/README.md) | One folder per parish, and how to add one |
| [`packages/`](packages/README.md) | What parishes share: components, schemas, base config |
| [`services/`](services/README.md) | Empty. The plan for a parish that one day needs a server |
| `e2e/` | The browser tests |
| `docs/` | Design decisions, and the images used here |
| `corpus/` | The wiki: decisions, status and the briefs that built it |

## Docs

- [corpus/](corpus/index.md): start with the [overview](corpus/wiki/overview.md) and the [status](corpus/wiki/status.md)
- [How giving works](corpus/wiki/donations.md), and [what each page holds](corpus/wiki/content-model.md)
- [DESIGN.md](DESIGN.md): how it looks, and [PRODUCT.md](PRODUCT.md): who it's for
- [docs/images/shots.md](docs/images/shots.md): how the pictures were made

## License

No license yet; all rights reserved.

# AXA Tractări

A demo website for a car-towing firm in Oltenia, Romania. The firm is made up. The page does one thing: a driver stuck on
the side of the road reaches a phone number with one tap.

![The first screen: the headline Tractări auto pe platformă above a board of three phone lines, the first in orange](../../docs/images/tractari-home.webp)

**Status:** A finished demo, live at `/tractari/`. The names, numbers and company details are placeholders, and the banner
at the top says so.

## What it does

- Puts three phone lines on the first screen, with the name of who answers each.
- Keeps a call button within reach all the way down: in the header on a computer, docked at the bottom on a phone.
- Says what they do, where they go and what happens after you call, on one page.

The 3D truck further down is decoration. Nothing waits for it to load.

## Screenshots

![The part that explains what happens after the call: a tow truck on a dark road, above three steps](docs/images/night-road.webp)

| First screen on a phone | Further down, with the call bar |
|---|---|
| ![The headline and the board of three phone lines on a phone](docs/images/phone-home.webp) | ![The services on a phone, with an orange bar at the bottom that calls the first line](docs/images/phone-dock.webp) |

## Run it locally

You need Node 26 and npm 11.21.3 or later. From the repo root:

```bash
npm install
npm run tractari:dev         # http://localhost:4321/
npm run tractari:build       # static files in sites/tractari/dist/
```

The text of the board and the footer is in [src/content/site.ts](src/content/site.ts). A `site.local.ts` next to it, which
git ignores, can replace any of it.

## Docs

- [docs/architecture.md](docs/architecture.md): the 3D road, the call bar, and one font that must not be updated
- [PRODUCT.md](PRODUCT.md): who it's for, and [DESIGN.md](DESIGN.md): how it looks
- [docs/images/shots.md](docs/images/shots.md): how the pictures were made

## License

No license yet; all rights reserved.

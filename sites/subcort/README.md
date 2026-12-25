# Subcort

A demo website for a firm that brings event tents to your yard, somewhere in Gorj. The firm is made up. The site explains
the tent with drawings and has no photos.

![The first screen: the headline Un spațiu pregătit, oriunde ai nevoie de el on a sage grid, a drawn tent, and a strip of sizes](../../docs/images/subcort-home.webp)

**Status:** A finished demo, live at `/subcort/`.

## What it does

- Shows what comes with the tent in one exploded drawing: roof, walls, frame, floor.
- Answers "will it fit?" with a plan you can switch between four sizes, drawn to scale beside a parked car.
- Walks through the job in four steps, from measuring the yard to taking the tent down.

It has no call button, no form and no WhatsApp link, on purpose. The site is there to be understood, and
[PRODUCT.md](PRODUCT.md) says why.

## Screenshots

| What comes with the tent | How much ground it takes |
|---|---|
| ![An exploded drawing of the tent with four numbered parts: roof, side walls, frame and modular floor](docs/images/parts.webp) | ![A plan of a 10 by 20 metre tent on a grid with a car for scale, next to the four sizes and how many people fit](docs/images/sizes.webp) |

On a phone the pages stack into cards:

![The home page on a phone: the headline card, the drawn tent, and the first rows of the size table](docs/images/phone-home.webp)

## How it works

One file, [src/lib/draft.ts](src/lib/draft.ts), describes the tent in metres. The tent on the first screen, the exploded
drawing and the social card are all drawn from it, so they can't disagree. [docs/architecture.md](docs/architecture.md)
has the rest.

## Run it locally

You need Node 26 and npm 11.21.3 or later. From the repo root:

```bash
npm install
npm run subcort:dev          # http://localhost:4321/
npm run subcort:build        # static files in sites/subcort/dist/
```

## Docs

- [docs/architecture.md](docs/architecture.md): how the drawings, the 3D scene and the motion are built
- [PRODUCT.md](PRODUCT.md): who it's for, and [DESIGN.md](DESIGN.md): how it looks
- [docs/images/shots.md](docs/images/shots.md): how the pictures were made

## License

No license yet; all rights reserved.

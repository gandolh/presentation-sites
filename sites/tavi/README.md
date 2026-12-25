# Tavi Ceasornicaru

One page that explains how a mechanical wristwatch keeps time, made for Tavi, who mends them. You wind the movement, slow
it down and take it apart, a chapter at a time.

![The first screen: the headline Six beats every second beside a labelled drawing of a watch movement](../../docs/images/tavi-home.webp)

**Status:** Finished, with seven chapters, and live at `/tavi/`. Not announced yet.

## What it does

- Follows the power from the mainspring through the wheels to the tick, in four short chapters.
- Puts the whole movement together in 3D in the fifth, where you can turn it and lift it apart, every part named.
- Lets you slow time to a tenth or a hundredth, and wind the spring by hand.
- Ends at Tavi's bench, with his tools drawn from above.

Everything is drawn; there isn't a photo on the page. It has no price list and no contact form.

## Screenshots

| Taken apart | The escapement at a tenth of its speed |
|---|---|
| ![Chapter 5: the movement in 3D, lifted into a stack, with nineteen parts named](docs/images/taken-apart.webp) | ![Chapter 3: the pallet fork and the escape wheel up close, with the speed set to one tenth](docs/images/escapement.webp) |

![The first screen on a phone: the headline, a button that starts with the mainspring, and the labelled movement](docs/images/phone-home.webp)

## How it works

The movement is one table: positions, tooth counts and a clock that says where every part is at a given moment. The page
draws it as SVG when it's built, so each chapter has its figure before any script runs. Where the browser can, three.js
then draws the same table in 3D; without WebGL the drawings stay. With reduced motion everything starts paused.

The [docs site's pages](docs-site/docs/) explain [the table](docs-site/docs/parts.md),
[the chapters](docs-site/docs/chapters.md) and [the 3D](docs-site/docs/three.md).

## Run it locally

You need Node 26 and npm 11.21.3 or later. From the repo root:

```bash
npm install
npm run tavi:dev         # http://localhost:4321/
npm run tavi:test        # the part table, the clock and the drawings
npm run tavi:build       # static files in sites/tavi/dist/
```

## Docs

- [docs/maintaining.md](docs/maintaining.md): the browser tests, the social card, and building for a sub-path
- [PRODUCT.md](PRODUCT.md): who it's for, and [DESIGN.md](DESIGN.md): how it looks
- [Why it's in English](../../corpus/wiki/decisions-tavi.md), when the other sites are Romanian
- [docs/images/shots.md](docs/images/shots.md): how the pictures were made

## License

No license yet; all rights reserved.

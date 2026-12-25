# The ImbatranimOS page

One page that tells a stranger what [ImbatranimOS](https://github.com/gandolh/ImbatranimOS) is and how to run it:
a small Linux computer whose screen is a browser tab.

![The first screen: A small Linux computer whose screen is a browser tab, beside a recording of the desktop](../../docs/images/imbatranimos-home.webp)

**Status:** Built, not deployed yet. Every sentence was checked against ImbatranimOS `2e39f040` (version 1.676.0) on
2026-12-22, and the footer says so.

## What it does

- Shows the desktop working before it explains anything: a recording, then pictures from a running machine.
- Gives the three lines that start it, with what they need: Docker, how much memory, how long the first build takes.
- Says what it isn't. One owner, no root, no two-factor sign-in, no public demo.

Nothing on the page imitates the desktop in HTML. If a picture of it can't be taken, it isn't shown.

## Two more screens

| How to run it | On a phone |
|---|---|
| ![The section Run it on your computer: three commands with a copy button, beside the image size, memory and build time](docs/images/run-it.webp) | ![The first screen on a phone: the name, two buttons and the recording of the desktop](docs/images/phone-home.webp) |

## Run it locally

You need Node 26 and npm 11.21.3 or later. From the repo root:

```bash
npm install
npm run imbatranimos:dev         # http://localhost:4321/
npm run imbatranimos:build       # static files in sites/imbatranimos/dist/
```

## Docs

- [docs/maintaining.md](docs/maintaining.md): what to do when ImbatranimOS changes, the tests, and building for the server
- [docs/shots.md](docs/shots.md): how the pictures on the page were taken, and
  [docs/images/shots.md](docs/images/shots.md): the ones in this README
- [PRODUCT.md](PRODUCT.md): who it's for, and [DESIGN.md](DESIGN.md): how it looks
- [design/imbatranimos/](../../design/imbatranimos/README.md): the sketches it was picked from

## License

No license yet; all rights reserved.

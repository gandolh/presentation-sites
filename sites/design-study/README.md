# Nineteen Renderings

One made-up blog, drawn in nineteen design styles. The posts, the words and the pictures stay the same, so whatever
changes between two pages is the design.

![The index: a dark page of design styles from Minimalism to Painterly Anime](../../docs/images/design-study-home.webp)

**Status:** Finished and live at `/design-study/`.

## What it does

- Draws the same twelve posts in each style, from Minimalism and Swiss to Pixel Art, Skeuomorphism and Liquid Glass.
- Keeps your place. From a post in Swiss, the next style opens on the same post.
- Gives each style a library page with the same twelve components and five screens, for comparing a button with a button.

The site shows and doesn't explain. The writing is in [docs/styles/](docs/styles/README.md), one page per style.

## Screenshots

| Swiss | Brutalism |
|---|---|
| ![Swiss: a white page on a strict grid, the first post's grey sphere on the left and its title on the right](docs/images/swiss.webp) | ![Brutalism: the same post in browser-default type, blue links and thin black boxes](docs/images/brutalism.webp) |

| Pixel Art | Skeuomorphism, the library page |
|---|---|
| ![Pixel Art: the same post in a blue pixel frame, the sphere drawn in sixteen colours](docs/images/pixel.webp) | ![Skeuomorphism: stitched leather and wood, with every button shown at rest, hovered, focused, pressed and disabled](docs/images/skeuomorphism-library.webp) |

The bar at the bottom steps between styles, and so do <kbd>←</kbd> and <kbd>→</kbd>. <kbd>G</kbd> opens the list.

## Run it locally

You need Node 26 and npm 11.21.3 or later. From the repo root:

```bash
npm install
npm run design-study:dev         # http://localhost:4321/
npm run design-study:build       # 267 static pages in sites/design-study/dist/
```

## Docs

- [docs/architecture.md](docs/architecture.md): how a style is put together, and three choices to know before you edit
- [docs/styles/](docs/styles/README.md): what each style is, how to build it, and how to describe it to an image model
- [PRODUCT.md](PRODUCT.md): what the study is for, and [DESIGN.md](DESIGN.md): the parts every style shares
- [docs/images/shots.md](docs/images/shots.md): how the pictures were made

## License

No license yet; all rights reserved.

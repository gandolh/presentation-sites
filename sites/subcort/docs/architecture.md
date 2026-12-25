# How Subcort is built

Astro builds eight static pages: five of content and three legal ones. The styles are Tailwind 4 with the tokens in
[src/styles/global.css](../src/styles/global.css).

## One tent, three drawings

[src/lib/draft.ts](../src/lib/draft.ts) holds one gable tent in metres, and the helpers that turn it into a drawing:
the isometric projection, dimension lines, numbered callouts, flat shading. Three drawings come from it:

| Drawing | File | How it is drawn |
|---|---|---|
| The tent on the first screen | [HeroScene.astro](../src/components/HeroScene.astro), [tent-scene.ts](../src/components/hero/tent-scene.ts) | A still in the page, then a Three.js scene shaded with the same `tone()`, moved by anime.js |
| The exploded drawing | [ExplodedPlate.astro](../src/components/ExplodedPlate.astro) | SVG in the page, no script |
| The social card | [scripts/gen-og.mjs](../scripts/gen-og.mjs) | A screenshot of an HTML page; `npm run subcort:og` makes it again |

If two of them ever disagree about the tent, one of them has stopped using the model.

## The other pictures

- **The plan on `/corturi/`** ([TentScale.tsx](../src/components/TentScale.tsx)) is a React island that animates with
  Motion. Its sizes come from [src/content/tents.ts](../src/content/tents.ts).
- **The four step pictures** ([StepPicture.astro](../src/components/StepPicture.astro)) are stills that a short silent
  film draws in once. Their sources are in [design/subcort-art/](../../../design/subcort-art/README.md).

There are no photos. `public/images/real/` and [src/content/images.ts](../src/content/images.ts) are there so that photos
could be added later; nothing uses them today.

## When the 3D doesn't load

Three.js is downloaded only when the visitor hasn't asked for reduced motion, has WebGL, and has the first screen near
the viewport. Everyone else keeps the still, which is already in the HTML.

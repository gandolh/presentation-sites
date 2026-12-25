# Maintaining Tavi's page

Run everything from the repo root.

## The browser tests

```bash
npm run tavi:build && SITES=tavi npx playwright test -c e2e
```

That covers the checks every site shares, the phone menu, and [e2e/tavi.spec.ts](../../../e2e/tavi.spec.ts). The contrast
check reads the built site, so build first.

## The social card

`public/images/og-image.png` is the drawing from the first screen with the wordmark, 1200 × 630.
[scripts/gen-og.mjs](../scripts/gen-og.mjs) fills [scripts/og-card.html](../scripts/og-card.html) from the part table and
the colours in the stylesheet, takes a screenshot of it in headless Chrome and saves the PNG. Make it again after a change
to the drawing or to a part's colour:

```bash
npm run tavi:og          # CHROME=/path/to/chrome picks the browser
```

## Building for the server

```bash
PUBLIC_BASE=/tavi npm run tavi:build
```

`PUBLIC_SITE` sets the origin for the canonical link and the social card's address. Without it they say
`https://example.com`.

## The docs site

`npm run tavi:docs` builds it into `sites/tavi/docs-site/dist/`. It shows this site's README, PRODUCT.md and DESIGN.md
beside its own pages. It isn't part of lint, format or `npm run check`.

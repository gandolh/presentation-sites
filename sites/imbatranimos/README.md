# imbatranimos: the ImbatranimOS page

One page that tells a stranger what ImbatranimOS is today and how to run it. ImbatranimOS is a small Linux computer
whose screen is a browser tab: one Docker container with a real shell and real files. English, light only, with real
captures.

![The ImbatranimOS desktop, as the page's first screen shows it: app icons, a Terminal, File Manager and System Monitor](public/images/desktop.webp)

Astro 7 · Tailwind 4 · no React and no Base UI · served under `/imbatranim-os`.

**Status:** built on 2026-12-22 against ImbatranimOS `2e39f040` (version 1.676.0), not deployed yet.
[PRODUCT.md](PRODUCT.md) says who it is for and [DESIGN.md](DESIGN.md) holds the design system. The sketches the owner
picked from are in [`design/imbatranimos/`](../../design/imbatranimos/README.md).

## Run it

This site is an npm workspace: install once at the repo root (`npm install`). From the root:

```bash
npm run imbatranimos:dev       # the dev server
npm run imbatranimos:build     # the static build into sites/imbatranimos/dist/
npm run imbatranimos:preview   # serve the build
```

Build it for the path it is served from:

```bash
PUBLIC_BASE=/imbatranim-os npm run imbatranimos:build
```

`PUBLIC_SITE` sets the origin for the canonical link, `og:url`, the card's `og:image` and the footer's docs link.
Without it they fall back to `https://example.com`. A deploy is an owner step.

The footer links to `/imbatranim-os/docs/`. Those docs belong to ImbatranimOS, not to this site, so the deploy has to
keep serving them beside the page.

## When ImbatranimOS changes

Every sentence on the page is a claim about ImbatranimOS at one commit, which the footer names. To bring the page up to
date:

1. Check the claims you touch against the new commit in
   [`claims.md`](../../design/imbatranimos/claims.md), and write down the commit and the date there.
2. Change the words in [`src/content/page.ts`](src/content/page.ts). All the copy is in that file.
3. Compare the three install lines with ImbatranimOS's README. They are copied from it character for character.
4. Take again any capture that no longer matches, the way [docs/shots.md](docs/shots.md) says.
5. Change the footer's commit and date.

## Checks

```bash
npm run check          # at the root: typecheck, lint, format, conventions
npm run imbatranimos:build && SITES=imbatranimos npx playwright test -c e2e
```

The Playwright run covers the shared Floor checks and `e2e/imbatranimos.spec.ts`. The contrast check reads the built
site, so build first, without `PUBLIC_BASE`.

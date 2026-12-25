# How the study is built

Astro builds 267 static pages, with a few React islands. There's no Tailwind here, unlike the sites next door: nineteen
separate looks share no utility classes, and Tailwind's reset would fight Brutalism, whose point is the browser's own
defaults.

```
src/
  content/
    styles.ts      the nineteen styles; the routes come from this list
    posts.ts       the twelve posts
    library.ts     every word and value a library page shows
    images.ts      placeholder or real photo, by name
    site.ts        the made-up publication
  themes/<slug>/
    Shell.astro    the page around the content; loads this style's fonts and CSS
    Feed.astro     the list of posts
    Post.astro     one post
    Library.astro  the library page
    theme.css      everything visual, under .ds-page
    meta.ts        the colours shown on the index
  pages/<slug>/    short route files, one set per style
  components/      the carousel, the pager and the bar that switches styles
```

`spatial/` also has a carousel of its own.

## Three choices to know before you edit

1. **The route files repeat on purpose.** The ones in `src/pages/<slug>/` are nearly the same four lines. A single
   `[theme]` route was tried and measured first: every page then linked all nineteen stylesheets, because Astro collects
   CSS from everything a page imports, drawn or not. Fixed imports keep a visitor to Swiss from downloading Maximalism's
   fonts. `scripts/check-routes.mjs` runs before each build and fails if a style is missing a file.
2. **A style only touches `.ds-page`.** The switcher sits outside it, directly under `<body>`, so no style can restyle the
   bar you compare them with.
3. **Every post starts with its carousel.** A style may change its size and frame, and may not move it below the text.

## The posts are data, not Markdown

`posts.ts` holds paragraphs, headings, quotes, lists and asides as separate blocks. That lets Brutalism run a quote across
the whole page while Ethereal floats the same quote in thin serif, which finished HTML wouldn't allow.

## Pictures

Eighteen placeholders in `public/images/`, made by `npm run design-study:placeholders`. They have a full range of tones, a
clear shape and some grain, so they survive nineteen kinds of filter. To use real photos, put them in
`public/images/real/`, name them in `src/content/images.ts` and build with `PUBLIC_IMAGE_SOURCE=real`.

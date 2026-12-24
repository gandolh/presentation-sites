---
title: What the domutils brief left
created: 2026-12-24
status: promoted
tags: [docs, corpus]
---

# What the domutils brief left

Promoted on 2026-12-24 to [task 67](../briefs/todo/67-the-decisions-page-gets-room-and-the-readme-its-rows.md).

Seen by the builder of task 60. None of it was changed.

1. **`corpus/wiki/decisions.md` is at the lint's limit** (199 of 200 body lines). The next decision needs the page
   split first, by year or by subject.
2. **A second docs build over a warm cache is not the same as the first.** With
   `sites/<site>/docs-site/node_modules/.cache` left from a build, the next build names two variables differently in
   one script, and 13 of saloon's 45 docs files change. The pages read the same. A before-and-after comparison deletes
   that folder and `.docusaurus/` before both builds.
3. **Two stray folders:** `sites/auto-service/sites/` and `sites/subcort/sites/` hold only a `node_modules` and an
   `.astro` cache, and git ignores them. A command was once run from the wrong folder. They can go.
4. **`README.md` lists `vendor/house-style/` alone** in its table of folders; `vendor/domutils-compat/` and
   `churchix/vendor/domutils-compat/` have no row.
5. **`churchix/corpus/log.md` has no entry for task 60**, which changed `churchix/` too.

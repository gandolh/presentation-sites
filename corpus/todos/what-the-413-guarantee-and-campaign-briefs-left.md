---
title: What the 413, guarantee and campaign briefs left
created: 2026-12-24
status: promoted
---

Promoted on 2026-12-24 to [task 61](../briefs/done/61-the-workshops-share-card-has-one-source.md), [task
62](../briefs/done/62-the-raw-html-parser-moves-to-9-2-2.md) and [task
64](../briefs/done/64-the-parishs-pages-are-read-for-glued-words.md).

Seen by the builder of briefs 59, 56 and 57 and by the check after them. None of it was changed.

1. **The workshop's share card has two sources that differ.** `sites/auto-service/public/images/og-image.svg` has a
   dial without numbers and another headline than the PNG card beside it, from before these briefs. Brief 56 changed
   the same paragraph in both.
2. **The root browser tests know no parish site.** `e2e/playwright.config.ts:3-10` lists no churchix site, so
   `floor-words` and the other floor specs never read the parish's pages. churchix has its own specs under
   `churchix/e2e`.
3. **Brief 56's browser run was not repeated after Prettier reformatted two files** (`Process.astro`,
   `servicii.astro`). The full gate passed on the final code; the browser specs are not in the gate.
4. **`hast-util-raw` is locked at 9.1.0 beside the forced `parse5` 8.** That pair drops the text that ends a raw HTML
   block in Markdown; 9.2.2 doesn't. No tracked Markdown file here has such a block today. `npm update hast-util-raw`
   repairs it.
5. **For a builder:** `res.end()` on an answer with `connection: close` closes the socket at once; to go on reading,
   send `content-length: 0` with `flushHeaders()` and call `end()` later (`webhook-http.ts`). Run Prettier on the files
   you edited before the root gate: `check:fast` covers only `astro check` and ESLint.

**Not tried by briefs 59, 56 and 57:** a phone, the share card in a chat, the bots against a real sender (mock mode).

**Left by brief 58 (the parish's map asks first):**

- Google's own map and the page the link opens were answered by a stand-in in every test. After the deploy: press
  "Încarcă harta" and the link on the parish's contact page, and see that both show the village.
- The drawing has the prayer form under the map's card; the page shows the note that messages can't be sent yet,
  because today's content has no address to send them to.
- For a builder: the floor and layout specs under `churchix/e2e` run on the Astro dev server their config starts, so
  "passes on the new build" means the new source, not `dist/`.

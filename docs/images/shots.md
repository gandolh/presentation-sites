# README images

How each image was made, so the next refresh is a re-run. Re-take an image when that site's first screen changes.

Each image is a site's first screen with no interaction: open the page, wait for the network to go idle, wait five more seconds so the Three.js tent on subcort finishes drawing, then screenshot the viewport at 1440×720 @2x in the Europe/Bucharest time zone.

All eight were taken on 2026-12-25 from local dev servers of `main` with the committed placeholders, so they show copy fixes that may not be deployed yet. The salon and the garage ran in mock mode (`npm run saloon -- dev:mock`, `npm run auto-service -- dev:mock`), so no real photo or real phone number is in them. tavi's three.js island draws in headless Chromium with `--use-angle=swiftshader --enable-unsafe-swiftshader`, and it was given 8 s instead of 5.

| File | Shows | How to reach it | Viewport | Data | Taken |
|---|---|---|---|---|---|
| saloon-home.webp | Hero: headline, WhatsApp button, the photo slot beside the Servicii & prețuri card | `npm run saloon -- dev:mock`, open `/` | 1440×720 @2x | committed placeholders; the photo slot reads "Hero photo" | 2026-12-25 |
| auto-service-home.webp | Hero: headline, facts table, the job card with call and WhatsApp | `npm run auto-service -- dev:mock`, open `/` | 1440×720 @2x | committed placeholders; phone shown as 07XX XXX XXX | 2026-12-25 |
| tractari-home.webp | Hero: headline and the board of three phone lines | `npm run tractari:dev`, open `/` | 1440×720 @2x, clipped to 1380×690 from x=30 | made-up firm, line names and phones | 2026-12-25 |
| subcort-home.webp | Hero: headline card on the sage grid, the tent, the size strip | `npm run subcort:dev`, open `/` | 1440×720 @2x | made-up firm | 2026-12-25 |
| churchix-home.webp | Parish home: name, next service, week schedule, donation card | `npm run churchix:install` once, then `npm run churchix -- dev:bac -- -- --port 6306`, open `/` | 1440×720 @2x | committed parish content; the photo slot is an icon | 2026-12-25 |
| tavi-home.webp | Hero: headline and the labelled movement drawing | `npm run tavi:dev -- -- --port 6307`, open `/` | 1440×720 @2x | the site's own drawing | 2026-12-25 |
| design-study-home.webp | Index: title and the first style cards | `npm run design-study:dev -- -- --port 6305`, open `/` | 1440×720 @2x | made-up blog | 2026-12-25 |
| imbatranimos-home.webp | Hero: headline, the two buttons, the recording of the desktop | `npm run imbatranimos:dev -- -- --port 6308`, open `/` | 1440×720 @2x | the site's own captures of ImbatranimOS | 2026-12-25 |

The design-study index page uses the system font stack, so a re-take on another machine draws the title in a different face.

## Why 720 high

At 1440×900 the salon's page shows the top of its "Bună, sunt Ana" section, which has a portrait of a real person when the real photos are in. A 720 px viewport stops above it. Keep it at 720 or less, and check the bottom edge of the salon image whenever you re-take it. Do the same for any site that starts shipping staff photos or a private phone number in its first screen.

tractari's demo contact email sits just under the phone board, at 703 px. The clip to 1380×690 keeps it out and keeps the 2:1 shape of the others.

## Commands

The dev servers take a port after the passthrough's `--` (two for `<site>:dev`, one after the script name for `<site> -- dev:mock`):

```bash
npm run saloon -- dev:mock -- --port 6301
npm run auto-service -- dev:mock -- --port 6302
npm run subcort:dev -- -- --port 6303
npm run tractari:dev -- -- --port 6304
npm run design-study:dev -- -- --port 6305
npm run churchix -- dev:bac -- -- --port 6306
npm run tavi:dev -- -- --port 6307
npm run imbatranimos:dev -- -- --port 6308
```

Then a Playwright script, one browser context per site:

```js
const context = await browser.newContext({
  viewport: { width: 1440, height: 720 },
  deviceScaleFactor: 2,
  timezoneId: "Europe/Bucharest",
});
const page = await context.newPage();
await page.goto(url, { waitUntil: "networkidle" });
await page.addStyleTag({ content: "astro-dev-toolbar{display:none!important}" }); // the dev server's toolbar
await page.waitForTimeout(5000);
await page.screenshot({ path: "/abs/path/saloon.png" }); // tractari: clip { x: 30, y: 0, width: 1380, height: 690 }
```

```bash
ffmpeg -y -loglevel error -i saloon.png -vf scale=1200:-1:flags=lanczos -c:v libwebp -quality 82 docs/images/saloon-home.webp
```

Each WebP is 1200×600. Stop the dev servers afterwards: started without a terminal, `astro dev` detaches and prints its pid; `npx astro dev stop` in the site's folder stops it.

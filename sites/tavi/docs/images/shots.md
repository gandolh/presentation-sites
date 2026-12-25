# README images

How each picture in the README was made, so the next refresh is a re-run. All were taken on 2026-12-25 from a dev server
of `main`, started for this:

```bash
npm run tavi:dev -- -- --port 6307
```

Playwright's Chromium took them at twice the size, in the Europe/Bucharest time zone, 2.5 s after the page loaded, with
Astro's toolbar hidden. They were saved as WebP at quality 82, 1200 px wide for a desktop and 420 px for a phone.

Headless Chromium draws the 3D with `--use-angle=swiftshader --enable-unsafe-swiftshader`. The picture at the top of the
README is in the repo's own [docs/images/](../../../../docs/images/shots.md).

| File | Shows | How to reach it | Viewport |
|---|---|---|---|
| taken-apart.webp | Chapter 5, the movement lifted apart | Open `/`, scroll to *5. Together*, wait 6 s, press *Take apart*, wait 9 s | 1280×860 |
| escapement.webp | Chapter 3, the fork and the escape wheel | Open `/`, scroll to *3. Escapement*, wait 6 s | 1280×860 |
| phone-home.webp | The headline and the labelled movement | Open `/` | 390×844, phone |

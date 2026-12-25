# README images

How each picture in the README was made, so the next refresh is a re-run. All were taken on 2026-12-25 from a dev server
of `main`, started for this:

```bash
npm run saloon -- dev:mock -- --port 6301
```

Playwright's Chromium took them at twice the size, in the Europe/Bucharest time zone, 2.5 s after the page loaded, with
Astro's toolbar hidden. They were saved as WebP at quality 82, 1200 px wide for a desktop and 780 px for a phone.

Mock mode keeps Ana's photos and phone out of them: the photo slots are drawings and the numbers read 07XX. Take them
in mock mode again. The picture at the top of the README is in the repo's own
[docs/images/](../../../../docs/images/shots.md).

| File | Shows | How to reach it | Viewport |
|---|---|---|---|
| phone-home.webp | The first screen and the docked call bar | Open `/` | 390×844, phone |
| phone-booking.webp | The booking section | Open `/`, scroll to the heading *Programează-te*, 110 px from the top; cropped to 750 px high | 390×844, phone |

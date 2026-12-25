# Unghii by Ana

The website of a one-woman nail salon in Târgu-Jiu, Romania. A visitor sees the work and the prices, then writes to Ana
on WhatsApp with the message already typed.

![The first screen: the headline Unghii care vorbesc despre tine, a green WhatsApp button, a slot for the photo and a card of services with prices from 80 lei](../../docs/images/saloon-home.webp)

**Status:** Finished and live at `/saloon/`, under a *Site în lucru* banner. It waits for Ana's photos, phone number and
company details. The pictures here show the placeholders a clone builds with.

## What it does

- Shows services and prices on the first screen, on a phone too.
- Turns every *Programează-te* into a WhatsApp chat with a message ready to send. On a phone the button stays docked at
  the bottom.
- Answers what people ask before booking: hygiene, how long it lasts, how to cancel.
- Carries the pages Romanian law asks for: privacy, terms and cookies.

There is no booking calendar and no form. Ana confirms each appointment herself.

## On a phone

| First screen | Booking |
|---|---|
| ![The salon on a phone: the headline, the photo slot, the price card, and a docked bar with a WhatsApp button and a call button](docs/images/phone-home.webp) | ![The booking section on a phone: the 24-hour cancellation note, a green WhatsApp button and a call button](docs/images/phone-booking.webp) |

## Run it locally

You need Node 26 and npm 11.21.3 or later. From the repo root:

```bash
npm install
npm run saloon -- dev:mock       # http://localhost:4321/
npm run saloon:build:mock        # static files in sites/saloon/dist/
```

`saloon:dev` and `saloon:build` ask for the real photos, which aren't in git.

## Real photos and details

Ana's phone, address and company number go in `src/content/site.local.ts`, and her photos in `public/images/real/`. Git
ignores both, and the build puts them over the placeholders when they exist.
[site.local.example.ts](src/content/site.local.example.ts) shows the shape, and
[public/images/real/README.md](public/images/real/README.md) lists the file names.

## Docs

- [DESIGN.md](DESIGN.md) and [docs/tokens.md](docs/tokens.md): how it looks, and [PRODUCT.md](PRODUCT.md): who it's for
- In Romanian: [where it stands](docs/STATUS.md), [decisions](docs/ADR.md), [legal](docs/LEGAL.md) and
  [marketing](docs/MARKETING.md)
- [marketing/](marketing/README.md): four bots for messages, posts and ads, which have only ever run in mock mode
- [docs/images/shots.md](docs/images/shots.md): how the pictures were made

## License

No license yet; all rights reserved.

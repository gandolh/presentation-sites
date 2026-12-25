# BavAuto Gorj

The website of a family garage in Târgu-Jiu, Romania, that works only on BMWs. It gets a driver with a warning light on
to call, or to send a photo of the dashboard on WhatsApp.

![The first screen: the headline BMW-ul tău, pe mâini care îl citesc beside a light card with a red call button and three common problems](../../docs/images/auto-service-home.webp)

**Status:** Finished and live at `/auto-service/`, under a *Site în lucru* banner. It waits for the garage's real phone
number and company details.

## What it does

- Keeps one light card in view with the phone number and the opening hours. Its three common problems each open a WhatsApp
  chat with the problem already named.
- Lists the nine kinds of work the garage does, what each covers, and the five steps from the call to the keys.
- Says it's independent. It isn't a BMW dealer, it says so on every page, and it uses no BMW logo.
- Loads Google's map only after you ask for it.

There is no quote form and no photo gallery, both the owner's decision. The workshop is a drawing.

## Two more screens

| The services page | On a phone |
|---|---|
| ![The services page: the heading Ce facem pe BMW, the first two of nine jobs, and the light contact card on the right](docs/images/services.webp) | ![The home page on a phone: the headline, then the card with opening hours, a red call button and a WhatsApp button](docs/images/phone-home.webp) |

## Run it locally

You need Node 26 and npm 11.21.3 or later. From the repo root:

```bash
npm install
npm run auto-service -- dev:mock     # http://localhost:4321/
npm run auto-service:build:mock      # static files in sites/auto-service/dist/
```

The real phone, address and company numbers go in `src/content/site.local.ts`, which git ignores. Copy
[site.local.example.ts](src/content/site.local.example.ts) and fill in what you have; the build lays it over the
placeholders.

## Docs

- [PRODUCT.md](PRODUCT.md): who it's for, and [DESIGN.md](DESIGN.md): how it looks
- In Romanian: [where it stands](docs/STATUS.md), [the brief](docs/brief.md), [legal](docs/LEGAL.md) and
  [marketing](docs/MARKETING.md)
- [docs/images/shots.md](docs/images/shots.md): how the pictures were made

## License

No license yet; all rights reserved.

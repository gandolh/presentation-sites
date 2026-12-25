# ana-saloon-bots

One Node service that runs the salon's four bots: booking messages, replies, scheduled posts and ad drafts. It uses only
the platforms' official APIs.

**Status:** Tested in mock mode only. The code that talks to Meta, WhatsApp and TikTok is written and has never made a real
call.

## Run it

You need Node 26. From this folder:

```bash
npm install
npm run check                                             # typecheck and tests
node --experimental-strip-types src/server.ts             # starts in mock mode, says what's on, and exits
```

With no settings it starts in mock mode with all four bots off:

```text
{"level":"info","scope":"bots","msg":"bot disabled","bot":"whatsapp"}
{"level":"info","scope":"bots","msg":"bot disabled","bot":"responses"}
{"level":"info","scope":"bots","msg":"bot disabled","bot":"scheduler"}
{"level":"info","scope":"bots","msg":"bot disabled","bot":"campaigns"}
{"level":"info","scope":"bots","msg":"ana-saloon-bots booted (mock scaffold)","mockMode":true,"enabledBots":[],"jobs":[]}
```

`npm run dev` and `npm start` read a `.env` file. [.env.example](.env.example) lists every setting. Real keys belong on the
server, never in this checkout.

## How it works

`src/server.ts` reads the settings, builds the shared parts and hands them to each bot that is switched on.

| | Mock mode | Live |
|---|---|---|
| Storage | in memory | a SQLite file |
| Sending | written to a log | the real APIs |
| Incoming messages | none | a web server on `PORT`, under `BASE_PATH` |

Live mode needs `BOTS_MOCK_MODE=false`, and the service refuses to start when a key is missing.

```
src/
  server.ts       starts everything
  core/           settings, storage, senders, incoming messages, the timer
  bots/
    whatsapp/     confirmations and reminders
    responses/    replies to people who wrote first
    scheduler/    the queue of posts
    campaigns/    ad drafts, always paused
    shared-tests/ fakes and a test that runs all four together
```

A bot is a function that takes the shared parts and returns its name, whether it's on, and the messages and jobs it wants
([core/types.ts](src/core/types.ts), [core/index.ts](src/core/index.ts)).

## Limits built in

- Each bot has its own switch, off by default.
- Ads are created paused, a daily budget above `ADS_DAILY_CAP_MINOR` is cut down to it, and `ADS_SPEND_ENABLED` keeps the
  ads bot off. `ADS_LIFETIME_CAP_MINOR` exists but nothing uses it yet.
- Appointments and questions are deleted after the days set in `RETENTION_*`.

## Docs

- [COMPLIANCE.md](COMPLIANCE.md): the platforms' rules and the law, as this service follows them
- [SCAFFOLD_PLAN.md](SCAFFOLD_PLAN.md): how the first version was split up and built

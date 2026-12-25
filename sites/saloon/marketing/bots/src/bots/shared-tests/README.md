# Shared tests

What the four bots' tests have in common. Nothing here talks to a real service.

| File | What it does |
|---|---|
| `mocks.ts` | In-memory storage and senders, with sample appointments, leads and posts |
| `fake-events.ts` | Makes the incoming messages each platform would send |
| `fake-clock.ts` | A clock the test moves by hand |
| `smoke.test.ts` | Starts the whole service in mock mode with every bot on, and runs every job once |
| `integration.test.ts` | Follows messages and posts through more than one bot |

They run with the rest: `npm run check` in [the service's folder](../../../README.md).

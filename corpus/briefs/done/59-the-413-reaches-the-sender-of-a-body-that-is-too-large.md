# Task 59: The 413 reaches the sender of a body that is too large

**Depends on:** none.

**Builder:** Sonnet: one function on the server and one new test, with the order of events written out below.

**Before you start:** run `brief-board guide`.

Filed 2026-12-24 after the root check failed twice in a row on one test. The files were read, and the bots' check was
run ten times alone on that day: 8 passed and 2 failed. Line numbers are from that day.

## Context

The salon bots' webhook server refuses a body over 1 MB with a 413. For a body sent in chunks with no length, the test
"server: a streamed oversized body (no content-length) gets 413 and is not dispatched"
(`sites/saloon/marketing/bots/src/core/webhook-http.test.ts:157`) fails about two times in ten with
`write ECONNRESET`. With it fail `saloon:bots` and the root `npm run check`, which every brief in this repo runs.

`tooLarge` (`sites/saloon/marketing/bots/src/core/webhook-http.ts:40-43`) writes the 413 and destroys the request as
soon as the response is handed over. The sender is still writing then. A connection closed with unread bytes is reset,
and a reset can reach the sender before the 413 or throw the 413 away. So the server doesn't keep what the test asks:
the sender sometimes sees a broken connection and no status. The test's `post` helper (`webhook-http.test.ts:98-119`)
rejects on a write error while it is still sending, and it is right to.

The same function answers a body whose declared length is too large (`webhook-http.ts:146-151`). That test passes
because the helper has ended its write by then and ignores the error. A real sender can lose the 413 there too.

The bots run in mock mode and aren't deployed, so nobody outside sees this today.

## Decisions

All settled. None is open.

- **The server waits for the sender before it closes, as nginx's lingering close does.** After the 413 is written it
  reads what still arrives and throws it away until the sender finishes or 2 seconds have passed. Then it closes the
  connection.
- **Nothing that arrives after the limit is kept or parsed.** `req.resume()` with no `data` listener does that:
  `readBody` has taken its listener off already (`webhook-http.ts:26-30`).
- **The response keeps `connection: close`,** so the sender starts no second request on the connection.
- **The 2 seconds are an option of `startWebhookServer`** with that default, so a test can make the wait short. No
  test waits for 2 real seconds.
- **The test's helper stays strict.** A write error while it is still sending fails the test. It isn't loosened to
  accept a reset.
- **A 200 and a 401 don't change.** They are sent after the whole body was read.

## Files you OWN

- `sites/saloon/marketing/bots/src/core/webhook-http.ts`
- `sites/saloon/marketing/bots/src/core/webhook-http.test.ts`

## Files you must NOT touch

- Everything outside `sites/saloon/marketing/bots/`
- Any `package.json` or lockfile

## What to do

1. See the fault first. From `sites/saloon/marketing/bots`, run
   `node --experimental-strip-types --test src/core/webhook-http.test.ts` 50 times and count the failures.
2. Write a test for a sender that never finishes: it sends chunks past the limit and then stays silent with the
   request open. With the wait set to a few milliseconds it gets the 413 and the server closes the connection.
3. Change `tooLarge` as the decisions say, and pass the wait through from `startWebhookServer`.
4. Take the deadline out once and see the test of step 2 fail. Put it back.
5. Run the file 200 times.

## Acceptance

- The test file passes 200 times in a row. Before the change about 2 runs in 10 failed.
- A sender that never finishes is cut off after the wait. A test holds that with a wait of a few milliseconds.
- The dispatch list stays empty for both bodies that are too large, as today.
- The root `npm run check` exits 0. Nothing to deploy while the bots are in mock mode.

## Outcome (2026-12-24)

Built in the commit ending "(brief 59)".

- Before the change the test file failed 7 times in 50 runs; after it, 0 times in 200.
- The server sends the 413, reads and drops the rest of the body, and closes when the sender finishes or after
  `lingerMs` (2000 by default, an option of `startWebhookServer`).
- Two tests use a raw socket, because Node's client hangs up by itself on a `connection: close` answer. One sends past
  the limit and stays silent (red with the deadline taken out). One sends the rest after the 413 and compares what the
  server read with what was sent (red on the old code and with `req.resume()` taken out).

**Owner step:** none. The bots are in mock mode and aren't deployed.

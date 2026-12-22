# Task 49: One failed message does not stop the others

**Depends on:** none. Build it before the bot goes live.

**Builder:** Sonnet: a try in three loops.

**Before you start:** run `brief-board guide`.

Filed 2026-12-22 by an improvements sweep over the estate's repos. The code was read again before filing. Line numbers
are from that day.

## Context

The salon's bot sends reminders and confirmations one after another and answers messages that arrive together. One
that fails must not stop the rest.

- **Reminders and confirmations** (`sites/saloon/marketing/bots/src/bots/whatsapp/jobs.ts:46-66` and `:79-93`): the
  live sender throws for every refused message (`sites/saloon/marketing/bots/src/core/senders-live.ts:26-28`), so the
  loop ends. A number WhatsApp refuses stays first in line, and every later client gets nothing, on every run.
- **Incoming messages** (`sites/saloon/marketing/bots/src/core/webhook-http.ts:159-171`): the bot answers 200 first
  and then handles the batch. If the reply to the first message fails, the others are never handled, and WhatsApp
  doesn't send them again. One of them may be a STOP.

Read in the code. The mock senders never throw, so no test shows it.

## Decisions

All settled. None is open.

- **Each appointment and each incoming message has its own try.** The error is logged without the number, and the loop
  goes on.
- **A failed reminder stays unsent** and is tried in the next run, as long as its window is open.
- **The early 200 stays.**
- **The log line at the end counts failures too.**

## Files you OWN

- `sites/saloon/marketing/bots/src/bots/whatsapp/jobs.ts`, `sites/saloon/marketing/bots/src/core/webhook-http.ts` and
  their tests

## Files you must NOT touch

- `sites/saloon/marketing/bots/src/core/senders-live.ts`

## What to do

1. Test each loop with three items, where the first throws.
2. Add the tries.

## Acceptance

- The second and third are handled in all three tests, and only the first is still open.
- The repo's check exits 0. Nothing to deploy while the bots are in mock mode.

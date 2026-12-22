# Task 48: The salon's bot reads "nu" and "da" as whole answers

**Depends on:** none. Build it before the bot goes live.

**Builder:** Sonnet: one rule and its tests.

**Before you start:** run `brief-board guide`.

Filed 2026-12-22 by an improvements sweep over the estate's repos. The code was read again before filing. Line numbers
are from that day.

## Context

A client who writes "Nu" to the salon's WhatsApp bot wants no more messages. A client who writes "Nu pot ajunge mâine,
putem muta programarea?" wants an answer.

`sites/saloon/marketing/bots/src/bots/whatsapp/keywords.ts:15-26` looks for the word anywhere. The second sentence
opts the client out: no reminder, no confirmation, and the question gets no answer. In the same way "da, vreau
programare" is read as "sign me up again", so the booking isn't passed on, and a "da" in any sentence brings back
somebody who had left. Run on 2026-12-22 with three sentences. The bots run in mock mode today, so nobody was
affected.

## Decisions

All settled. None is open.

- **"nu" and "da" count only when they are the whole message**, with punctuation and spaces around them ignored.
- **"stop", "dezabonare", "renunț" and "renunță" still count anywhere.** Missing somebody who wants to leave is worse
  than one opt-out too many.
- **"start", "abonare" and "revin" count alone or as the first word.** "Revin mâine cu un răspuns" is not a sign-up,
  so "revin" counts alone only.

## Files you OWN

- `sites/saloon/marketing/bots/src/bots/whatsapp/keywords.ts` and `whatsapp.test.ts`

## Files you must NOT touch

- The other bots

## What to do

1. Add the sentences above to the test, with ten more ordinary ones from a salon's chat.
2. Change the rule.

## Acceptance

- "Nu", "nu.", "NU!" and "stop, vă rog" opt out. The sentences reach the intent they ask for.
- The repo's check exits 0. Nothing to deploy while the bots are in mock mode.

## Outcome (2026-12-22)

Built in the commit ending "(brief 48)".

- "nu" and "da" count only as the whole message. "stop", "dezabonare", "renunt" and "renunta", with or without
  diacritics, count anywhere. "start" and "abonare" count alone or as the first word, "revin" alone.
- "nu mulțumesc", "nu, mulțumesc" and "da, sigur" are not whole answers. They read as "unknown": inside the 24-hour
  window the client gets the "Nu am înțeles" reply, outside it nothing, and whether they are opted in does not change.
  A client who meant "no more messages" by "nu, mulțumesc" has to write "Nu" or "stop".
- One change the brief didn't name: the booking words now include "programarea", "programării" and "programările".
  Without it "putem muta programarea?" got the "Nu am înțeles" reply and not the booking one.
- An emoji beside the word is ignored like punctuation: "nu 👍" opts out.
- Not changed: the responses bot keeps its own rule (`responses/replies.ts`), which already has no "nu" and no "da".

Checks: the bots' typecheck and tests (73 pass); `check:fast`. Nothing to deploy, the bots run in mock mode.

# Task 52: "Nu, mulțumesc" leaves the salon's list

**Depends on:** none.

**Builder:** Sonnet: one list and its tests.

**Before you start:** run `brief-board guide`.

Filed 2026-12-23. The owner's answer, 2026-12-23: yes, "nu, mulțumesc" as a whole message counts as leaving the list, like a
plain "nu". The code was read before filing.

## Context

The salon's WhatsApp bot answers a message about an offer with "nu, mulțumesc" by saying that it didn't understand, and the
person stays on the list. "Nu" alone leaves it. `sites/saloon/marketing/bots/src/bots/whatsapp/keywords.ts:20` holds only the
one word, and `answer` there is set only for a message of a single word.

## Decisions

All settled. None is open.

- **Whole messages that leave:** "nu", "nu multumesc", "nu mersi", "nu vreau" and "nu mai vreau", each also with "va rog" or
  "te rog" behind it. Compared after `normalize` and the split into words, so capitals, commas, diacritics, emoji and a full
  stop don't matter.
- **Never inside a longer sentence.** "Nu, mulțumesc, vineri nu pot, dar sâmbătă?" is a question and gets today's answer.
- **The same for "da":** "da, multumesc" and "da, va rog" sign up, because the opposite would be odd.
- **The reply stays** the one for "stop", which says how to come back.

## Files you OWN

- `sites/saloon/marketing/bots/src/bots/whatsapp/keywords.ts`, `whatsapp.test.ts` beside it

## Files you must NOT touch

- `messages.ts`, `handler.ts`, any `.env`

## Acceptance

- Each phrase above leaves or signs up, and each of them as the start of a longer sentence doesn't.
- "Nu, mulțumesc 🙂" and "NU MULTUMESC." leave.
- The salon bots' tests and the root check exit 0. Deploy step: none, the bot isn't live.

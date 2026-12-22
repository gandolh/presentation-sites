# Task 51: Copy IBAN says "copied" only when it is

**Depends on:** none.

**Builder:** Sonnet: one component.

**Before you start:** run `brief-board guide`.

Filed 2026-12-22 by an improvements sweep over the estate's repos. The code was read again before filing. Line numbers
are from that day.

## Context

A donor presses "Copy" next to the parish's IBAN and pastes it into the bank's app. If copying failed, the button must
say so.

`churchix/packages/ui/src/islands/CopyIban.tsx:20-39` falls back to an old way of copying when the browser refuses the
new one, ignores its result and says "Copiat!" in any case. In an app's built-in browser both can fail. The donor then
pastes whatever was copied before into the field for the account.

## Decisions

All settled. None is open.

- **"Copiat!" shows only when one of the two ways reports success.**
- **Otherwise the IBAN is selected on the page** and the button says "Selectat. Copiază-l de aici."
- **The result is read out by a screen reader**, as today.

## Files you OWN

- `churchix/packages/ui/src/islands/CopyIban.tsx` and its test

## Files you must NOT touch

- `Hero.astro`, `GivingChannels.astro`

## What to do

1. Test the three cases: the new way works, only the old one works, neither does.
2. Read both results.

## Acceptance

- In the third case "Copiat!" never shows and the IBAN is selected.
- The repo's check exits 0. Deploy step: `churchix`, the owner's.

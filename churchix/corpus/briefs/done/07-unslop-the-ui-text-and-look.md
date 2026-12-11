# Task 07: Unslop Churchix's UI text and look

**Depends on:** [brief 06](../done/06-find-the-ai-tells-in-the-ui-text.md) (the findings, in [wiki/ai-tells.md](../../wiki/ai-tells.md) and [todos/unslop-the-ui.md](../../todos/unslop-the-ui.md)).

**Runs before:** nothing.

**Builder:** Sonnet.

**Before you start:** run `brief-board guide`, passing `--project churchix` to its commands ([corpus/CLAUDE.md](../../CLAUDE.md), "brief-board").

## Context

Brief 06 found 30 word changes and 3 look changes in the parish template, listed row by row in the todo with `file:line`, today's text, the proposed text and the pattern. The text is Romanian: the patterns apply, the English word lists don't, and `„…”` is the right quote. Paths are relative to `churchix/`.

Re-checked 2026-12-11: every quoted string still sits at its line (grep). The glyph generator named in `icons.ts` (`@material-symbols/svg-400`) is not in the repo or in `node_modules`, so the two new glyphs are copied from that package's `outlined/check.svg` and `outlined/warning.svg` (version 0.50.0), the same source the file already states.

## Decisions

All settled, none open.

- Owner, 2026-12-09: "Go with recommended for all of them" (the page's recommendation on each Owner call).
- Controller, 2026-12-11: a change to what the approved design shows stays an Owner call and is left. Owner calls 1, 2 and 3 change drawn text (the board drew every verb, the `Un spațiu al păcii` line and the messages), so they are **left and listed**. Call 6 (the dash in the parish name) is (a) keep. Call 5 is (a) keep, the register stays; the spelling half is not worth a change that the todo's proposed text doesn't make. Call 4 (cut `Vom reveni cu un răspuns cât mai curând.` at `contact.astro:87`, a page the board did not draw) is applied, recommendation (b).
- The look rows use the board's drawn alert glyphs: a check for success, a triangle with a mark for error (`PomelnicForm.tsx:384`, `:385`); the Facebook link drops its icon.

## Steps

1. **Labels and dashes.** Apply the todo's rows for the footer, `GivingChannels`, `CampaignCard`, `PomelnicForm`, `AnnouncementList` and `ErrorLayout`. Move the literals in `e2e/giving.spec.ts:85` and `e2e/shots.spec.ts:60` from `Trimite Pomelnicul` to `Trimite pomelnicul`.
2. **Contact, Despre, Program.** Apply the todo's rows for `contact.astro`, `despre.astro`, `program.astro`, plus owner call 4.
3. **The look.** Add `check` and `warning` to `packages/ui/src/components/icons.ts` (outline and fill from the package named above), point `Alert.astro`'s success and error tones at them, and drop the icon from the Facebook link in `Footer.astro`.
4. Corpus: fold the outcome into `wiki/ai-tells.md` and `wiki/status.md`, log, `bash corpus/lint.sh`.

## Files you OWN

`packages/ui/src/components/{Footer,GivingChannels,CampaignCard,AnnouncementList,Alert}.astro`, `icons.ts`, `packages/ui/src/layouts/ErrorLayout.astro`, `packages/ui/src/islands/PomelnicForm.tsx`, `apps/parohia-harlesti-bacau/src/pages/{contact,despre,program}.astro`, `e2e/giving.spec.ts`, `e2e/shots.spec.ts`, and `corpus/`.

## Acceptance

- [ ] Every todo row is applied or noted as already changed; owner calls 1, 2, 3 and 5 are left and listed.
- [ ] `npm run check` in `churchix/` passes (typecheck, lint, format, conventions, build), and the package tests the corpus names pass.
- [ ] One before/after shot of the Alert and Footer sections, light 1280x800 and dark 390x844, looked at.
- [ ] `bash corpus/lint.sh` passes.

## Owner steps

- Deploy: `node cli.ts churchix deploy` from the vps-deploy checkout (static markup only).
- Decide owner calls 1, 2, 3 (drawn text) and 5.

## Outcome (2026-12-11)

Built in commit 740d45d. All 30 word rows and the 3 look rows applied (every quoted text still matched; none already changed), plus owner call 4. Owner calls 1, 2, 3 and 5 are left (the board drew them), call 6 kept. Of `npm run check`: typecheck, lint, conventions and build pass; `format:check` fails on five files that were already unformatted at HEAD (`e2e/floor.ts`, `e2e/shapes.ts`, `packages/schemas/src/index.ts`, `PomelnicForm.tsx` by one blank line, `theme.css`), none changed by this brief beyond its strings. The three files this brief touched that Prettier would reflow were reformatted. `Alert` has no caller and the Facebook link shows only when `site.json` has a `facebook` URL (it has none), so the look rows have no visible shot; the contact page's after shot was looked at in light 1280x800 and 390x844. The `check` and `warning` glyphs come from `@material-symbols/svg-400` 0.50.0.

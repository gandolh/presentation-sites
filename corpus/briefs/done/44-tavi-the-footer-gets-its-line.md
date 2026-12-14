# Task 44: tavi, the footer gets its line

**Depends on:** nothing.

**Builder:** Sonnet: one sentence, its style and the pages that mention the placeholder.

**Before you start:** run `brief-board guide`.

## Context

The footer of Tavi's live site still shows a dashed box that reads "[Tavi's line, in his own words]". Asked on 2026-12-12, the owner said to write one: "It is a site with only presentation reasons." This brief puts a finished sentence there and takes the box away.

## Decisions

All settled. None is open.

- **The line:** "A watch that has stopped often needs no more than a clean and fresh oil."
- **It is the site's voice, not a quote.** No quotation marks, no "I" and no name beside it: Tavi is a real friend of the owner, and these aren't his words. It stays true to the site's rule that what it says about watches is right.
- **It reads as plain footer text**, in the colour and size of the paragraph beside the name. No dashed border, and the `fill` class and `data-fill` attribute go.
- **The two other questions for Tavi close with it.** The movement stays the generic 21,600 vph train, and the site keeps no contact line. If he ever sends words of his own, they replace this sentence.

## Files you OWN

- `sites/tavi/src/components/Footer.astro`, and the style rule for `.fill` if nothing else uses it
- `sites/tavi/README.md`, `sites/tavi/PRODUCT.md`, `sites/tavi/DESIGN.md` and the docs site's page, where they mention the dashed placeholder
- `corpus/wiki/decisions-tavi.md` (the "Tavi's own line" default), `corpus/todos/tavi-own-line.md`, `corpus/wiki/status.md`, `corpus/log.md`

## Files you must NOT touch

- `sites/tavi/src/movement/`, the other chapters, the other sites
- `design/tavi/`: it is the approved drawing, kept as it was

## Acceptance

- The built page shows the sentence at 390 px and 1280 px, with no dashed border, and its contrast is at least 4.5:1.
- `grep -rn "in his own words\|data-fill" sites/tavi --include=*.astro --include=*.css --include=*.md` finds nothing.
- `npm run check` passes.

## Owner steps

- Deploy tavi.

## Outcome (2026-12-14)

Built. The footer's dashed box is now a plain paragraph: "A watch that has stopped often needs no more than a clean and fresh oil." It takes the colour and size of the paragraph beside the name (`.foot-repairs p` joined the `.foot-name p` rule); the `.fill` rule, the `fill` class and `data-fill` are gone. README, PRODUCT, DESIGN, the docs site's pages and `decisions-tavi.md` say the same; the todo `tavi-own-line.md` is closed.

- Built at 390 px and 1280 px: the sentence shows with no border (0 px), 15 px, contrast 5.89:1 on the paper.
- `grep -rn "in his own words\|data-fill" sites/tavi` finds nothing; `npm run check` exit 0.
- Owner step: deploy tavi (`node cli.ts tavi deploy`).

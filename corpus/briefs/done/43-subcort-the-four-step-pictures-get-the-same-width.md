# Task 43: subcort, the four step pictures get the same width

**Depends on:** brief 24 (built; it put the pictures in plate 02).

**Builder:** Sonnet ([routing.md](../../routing.md)): one grid rule and one test.

**Before you start:** run `brief-board guide`.

## Why

Brief 24's walk measured the step pictures on the home page at 1280 px: step 01's picture is 245.5 px wide and the other
three are 220.5 px. Step 01's heading sits about 18 px lower than its neighbours'. The controller's call, 2026-12-11 (the
owner may overturn it): make all four the same width and align the headings.

Whether to keep or remove the pictures after the deploy is brief 24's own open question and stays with the owner. This
brief does not touch it and builds nothing that depends on the answer: if the pictures are removed, this rule goes with
them.

## The cause (read 2026-12-11, `sites/subcort/src/pages/index.astro`)

- `.steps` is `grid-template-columns: repeat(4, 1fr)`; `.step` has `padding: 24px 24px 8px 0`, and `.step + .step` adds
  `padding-left: 24px` and a 1 px `border-left`. So step 01's content box is the column minus 24 px, the others the column
  minus 49 px (24 + 24 + 1). At 1280 px the column is 269.5 px: 245.5 against 220.5, the 25 px the walk found.
- The picture fills its column (`StepPicture.astro` `.step-pic`, 4:3, capped at 448 px). A 25 px wider picture is 18.75 px
  taller, which pushes step 01's `.step__head` down by the 18 px the walk measured.
- Between 801 and 1099 px the grid is `1fr 1fr` and the same happens: steps 01 and 03 have `padding-left: 0`, steps 02 and 04
  have 24 px plus the border (the `.step:nth-child(3)` rule resets step 03). Under 801 px there is one column and all four
  already match.

## Decisions

All settled. None is open.

- **All four pictures are the same width at every viewport, and each row's headings share one top edge.** Pictures keep
  4:3, the 448 px cap and "sits at the column's start" past it.
- **The grid stays 4, 2 and 1 columns** (brief 24). The page keeps its hairlines: the 1 px rules between columns and above
  the second row stay where they are, and step 01 stays flush with the plate's left edge.
- **The method: unequal columns, equal content.** Keep each step's padding. Size the columns so every content box has the
  same width `c`:
  - four columns: `c = (W - 171px) / 4`, with `W` the grid's width (the three borders, 24 px of padding on step 01's
    right and 48 px on each other step's two sides, 24 + 3 × 48 + 3 = 171). Columns: first `c + 24px`, the other three
    `c + 49px`. As CSS: `grid-template-columns: minmax(0, calc((100% - 171px) / 4 + 24px)) repeat(3, minmax(0, calc((100% - 171px) / 4 + 49px)))`;
  - two columns (801 to 1099 px): `c = (W - 73px) / 2`; first `c + 24px`, second `c + 49px`. Step 03 (first of row 2) has no
    border and 24 px of padding, like step 01, so one pair of columns serves both rows.
  A builder who finds that a simpler rule meets the acceptance (for example the same padding and border on every step,
  with the grid starting 24 px left of the plate's text edge) may use it, but the hairlines and step 01's flush left edge
  are fixed.
- **No change** to `StepPicture.astro`, the pictures, the crew, the copy, zona's text-only steps, or any token.

## Files you OWN

- `sites/subcort/src/pages/index.astro` (the `.steps` and `.step` rules in plate 02's styles only)
- `e2e/subcort.spec.ts`
- `sites/subcort/DESIGN.md` only if a sentence there names the column padding
- corpus: `wiki/status.md`, `log.md`

## Files you must NOT touch

- `sites/subcort/src/components/StepPicture.astro`, `src/art/`, `public/images/steps/`, `design/subcort-art/`
- `src/content/zone.ts`, `src/pages/zona.astro`, other sites, `churchix/`

## Steps

1. Change the two grid templates (four and two columns) as decided.
2. **Test** in `e2e/subcort.spec.ts`, in the step pictures' `describe`, with motion allowed: at 1280, 1100, 1099, 801 and 390 px,
   the four `.steps .step-pic` boxes have the same `width` (within 0.5 px) and the same `height`; at 1280 and 1100 the four
   `.step__head` boxes have the same `y`; at 1099 and 801 the heads of steps 01 and 02 share a `y`, as do 03 and 04.
3. Check by eye that nothing else moved: shots of plate 02 at 1280 × 800, 1100 × 800, 900 × 800 and 390 × 844, before and
   after. The hairlines must meet the same way.
4. The Floor specs (overflow, contrast, focus) must still pass at the widths they run.
5. Record: Outcome with the measured widths before and after, a status line, a log entry.

## Acceptance

- [ ] At 1280 px the four step pictures have one width (the walk measured 245.5 and 220.5 before), and the four headings one `y`.
- [ ] The same holds at 1100, 1099 and 801 px (per row at the two-column widths) and at 390 px.
- [ ] Step 01 is still flush with the plate's left edge, and the column hairlines and the row rule are where they were.
- [ ] The question of keeping or removing the pictures is untouched.
- [ ] `npm run check` exits 0. `SITES=subcort npx playwright test -c e2e` passes, the Floor specs and the new test with it.
      `bash corpus/lint.sh` passes.

## Outcome (2026-12-11)

Built in b2c9c95, Ready for deploy, with the brief's column method: `--step-pic` is the shared content width, and the columns
are sized around it at four and at two columns.

| Viewport | Widths before (step 01 / others) | Now |
|---|---|---|
| 1280 | 247.5 / 222.5 | 228.8 all |
| 1100 | 222.5 / 197.5 | 203.8 all |
| 900 | 369 / 344 | 356.5 all |
| 390 | 332 | 332 |

- **One premise was wrong.** Step 03 was never reset between 801 and 1099 px: with Astro's scoping `.step + .step` beats
  `.step:nth-child(3)`, so it sat 24 px in with a stray rule on its left. The reset is now `.step + .step:nth-child(3)`,
  so at two columns that rule is gone; the other hairlines are where they were.
- At 1280 step 01's narrower column wraps its heading, `Solicitare & măsurători`, onto two lines. The four headings still
  start on one line.
- The new test covers 1280, 1100, 1099, 801 and 390 px; it failed on the old code (25 px apart).
- Keeping or removing the pictures stays the owner's open question from brief 24.

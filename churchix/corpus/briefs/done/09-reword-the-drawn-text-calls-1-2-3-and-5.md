# Task 09: reword the text the board drew, owner calls 1, 2, 3 and the spelling half of 5

**Depends on:** [brief 07](07-unslop-the-ui-text-and-look.md) (it left these four calls for the owner because the approved board drew the text).

**Runs before:** nothing.

**Builder:** Sonnet.

**Before you start:** run `brief-board guide`, passing `--project churchix` to its commands ([corpus/CLAUDE.md](../../CLAUDE.md), "brief-board").

## Context

[wiki/ai-tells.md](../../wiki/ai-tells.md), "Owner calls", lists six calls. Brief 07 applied call 4 and kept call 6, and left 1, 2, 3 and 5 because they change words the board drew. The owner, 2026-12-09: "Go with recommended for all of them". On 2026-12-11 the owner confirmed that this covers the words the board drew too: the approval was of the look, not of those words. Paths are relative to `churchix/`.

All line numbers and strings below were re-read on 2026-12-11.

## Decisions

All settled, none open.

- **Call 1, option (b).** `Donează` is the one verb for the act of giving; `Transfer bancar (IBAN)` is the one name for the bank transfer, everywhere.
- **Call 2, option (b).** The home page's `Un spațiu al păcii și al regăsirii` becomes `Ridicată în 1846, resfințită în 2012`, both facts from `despre.astro:23` and `:26`.
- **Call 3, option (b).** The three messages as the page proposes them (rows below).
- **Call 5.** The register stays as it is (option a): buttons singular (`Trimite`, `Citește`), sentences plural (`Puteți`, `Scrieți`). The spelling goes (option b): `dumneavoastră` in sentences, `dvs.` only in a form label.
- **Call 6** stays (a): the dash in the parish name is kept.
- **Not changed:** `Donație online cu cardul` (`GivingChannels.astro:59`), `Donație prin SMS` (`:166`) and `Ofrandă (Donație)` (`PomelnicForm.tsx:152`) are nouns naming a payment channel or the offering line of the pomelnic, not a second verb or a second name for the transfer. `Donează online` (`GivingChannels.astro:99`), the header and bottom-bar `Donează`, and `Hero.astro:47`'s default already say `Donează`.

## The rows

Call 1, the verb:

| file:line | today | new |
|---|---|---|
| `apps/parohia-harlesti-bacau/src/pages/index.astro:83` | `ctaLabel="Sprijinește parohia"` | `ctaLabel="Donează"` |
| `apps/parohia-harlesti-bacau/src/pages/donatii.astro:17` | `title="Sprijină parohia"` (the page's `h1`; its `<title>` at `:15` is already `Donează`) | `title="Donează"` |
| `packages/ui/src/components/CampaignCard.astro:39` | `const ctaLabel = isProject ? "Susține proiectul" : "Contribuie";` | `const ctaLabel = "Donează";` (drop the ternary; `isProject` stays used elsewhere in the file) |

Call 1, the transfer:

| file:line | today | new |
|---|---|---|
| `packages/ui/src/components/Hero.astro:46` | `accountHeading = "Donații prin transfer"` | `accountHeading = "Transfer bancar (IBAN)"` |
| `packages/ui/src/components/Footer.astro:81` | `<h3 ...>Donații prin transfer</h3>` | `Transfer bancar (IBAN)` |
| `packages/ui/src/components/Footer.astro:19` | `label: "IBAN donații"` | `label: "Transfer bancar (IBAN)"` |

`GivingChannels.astro:107` already reads `Transfer bancar (IBAN)`.

Call 2:

| file:line | today | new |
|---|---|---|
| `apps/parohia-harlesti-bacau/src/pages/index.astro:184` | `Un spațiu al păcii și al regăsirii` | `Ridicată în 1846, resfințită în 2012` |

The paragraph under it (`site.tagline`) and the `Citește istoricul` link stay.

Call 3:

| file:line | today | new |
|---|---|---|
| `packages/ui/src/islands/PomelnicForm.tsx:237` | `A apărut o eroare la trimitere. Vă rugăm încercați din nou.` | `Trimiterea nu a reușit. Încercați din nou.` |
| `packages/ui/src/islands/PomelnicForm.tsx:118` | `... Vă rugăm să aduceți pomelnicul la biserică sau să sunați la parohie, iar numele vor fi pomenite la Sfânta Liturghie.` | `... Aduceți pomelnicul la biserică sau sunați la parohie, iar numele vor fi pomenite la Sfânta Liturghie.` (the first sentence, `Trimiterea pomelnicului online nu este încă disponibilă pe acest site.`, stays word for word: `e2e/giving.spec.ts:69` matches it) |
| `apps/parohia-harlesti-bacau/src/pages/index.astro:171` and `anunturi/index.astro:23` | `message="Reveniți curând pentru noutățile parohiei."` under the title `Niciun anunț momentan` | delete the `message` prop; the title stays (`EmptyState.astro` makes `message` optional and renders no line without it) |

Call 5, the spelling (in sentences only):

| file:line | today | new |
|---|---|---|
| `apps/parohia-harlesti-bacau/src/pages/contact.astro:92` | `„Trimite mesajul” deschide aplicația dvs. de email, cu mesajul completat.` | `... aplicația dumneavoastră de email ...` |
| `apps/parohia-harlesti-bacau/src/pages/contact.astro:126` | `Aplicația dvs. de email s-a deschis ...` | `Aplicația dumneavoastră de email s-a deschis ...` |

`contact.astro:107` (`label="Mesajul dvs."`) is a form label and keeps `dvs.`. `PomelnicForm.tsx:154` and `GivingChannels.astro:180` already spell `dumneavoastră`.

## Steps

1. Re-grep each `today` string first; a row already changed is noted in the outcome, not redone. Grep the whole repo (the app, `packages/`, `e2e/`, `docs/`) for each old string, and for the old labels `Donații prin transfer`, `IBAN donații`, `Sprijin`, `Susține proiectul`, `Contribuie`, so no copy is missed (generated files under `.astro/` and `dist/` are not sources).
2. Apply the rows.
3. **The e2e specs.** On 2026-12-11 a grep over `e2e/` found no spec that matches any old or new string above: `giving.spec.ts:69` asserts only the unchanged first sentence of `PomelnicForm.tsx:118`, and no spec names the five verbs, the two transfer labels, the home line or the two messages. Re-check, run `npm run test:e2e` for the specs that cover the giving, pomelnic, contact and home pages, and move any literal that fails.
4. Corpus: fold the outcome into `wiki/ai-tells.md` (the "Owner calls" section: calls 1, 2, 3 and 5 applied on this date, 6 kept) and `wiki/status.md`, add a log entry, `bash corpus/lint.sh`.

## Files you OWN

`apps/parohia-harlesti-bacau/src/pages/{index,donatii,contact}.astro`, `apps/parohia-harlesti-bacau/src/pages/anunturi/index.astro`, `packages/ui/src/components/{Hero,Footer,CampaignCard}.astro`, `packages/ui/src/islands/PomelnicForm.tsx`, `e2e/` (only to move a literal), and `corpus/`.

## Acceptance

- [ ] Every row above is applied or noted as already changed; a repo-wide grep finds none of `Sprijinește parohia`, `Sprijină parohia`, `Susține proiectul`, `Contribuie`, `Donații prin transfer`, `IBAN donații`, `Un spațiu al păcii`, `A apărut o eroare`, `Reveniți curând`, `Vă rugăm să aduceți`, or `dvs.` in a sentence.
- [ ] `npm run check` in `churchix/` passes the typecheck, lint, conventions and build steps; `format:check` is the one brief 07 noted as failing on five files unformatted at its start, so run it and say whether any file this brief touched is among its failures (those it touched must be clean).
- [ ] The e2e specs for giving, pomelnic, contact and home pass.
- [ ] One before/after shot of the home page's hero and the line under `Despre parohia noastră`, and of the giving page's heading and transfer card, light 1280x800 and dark 390x844, looked at.
- [ ] `bash corpus/lint.sh` passes.

## Owner steps

- Deploy: `node cli.ts churchix deploy` from the vps-deploy checkout (static markup only).

## Outcome (2026-12-11)

Built in 5518a65, Ready for deploy. Every row is applied and none was already changed; the grep of the acceptance finds no
old string in a source. The one other `Sprijină` is the campaign's own summary (`lucrari-biserica.md`), the parish's text.

- `npm run check` exits 0, `format:check` with it: brief 07's five unformatted files are clean now.
- The full e2e passes on phone and desktop and no literal had to move.
- The site has no dark theme, so the shots are light at 1280 and 390. At 390 the new home heading takes two lines, broken
  at its comma.
- `Donează` on a campaign card and the pomelnic form's failed-send line do not show with the parish's data (no card link,
  no form address), so those two were checked in the source only.

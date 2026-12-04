# Task 27: auto-service, the copy unslopped and cut to the facts

**Depends on:** nothing.

**Builder:** Sonnet ([routing.md](../../routing.md)): a fixed list of copy changes in one site.

**Before you start:** run `brief-board guide`, then `brief-board show 27`.

## Context

The owner, 2026-12-02: "I think we can use anidoodle and sprite-gen for some cool interactions in the bavauto
presentation site too. Something like speeding speedometer on the hero section and/or a BMW car with M power. Unslop
the text, make it less narative and maybe unslop some parts."

BavAuto Gorj is `sites/auto-service`. This brief is the text. The hero picture is brief 28.

Brief 23 found the site lightly slopped. It left six dash rows in [todos/unslop-the-ui.md](../../todos/unslop-the-ui.md)
("auto-service") and four warm lines as owner call 1 in [wiki/ai-tells.md](../../wiki/ai-tells.md), recommending the
cut. It kept every other string the board drew word for word (its Keep group K2). "Less narrative" answers owner call
1 and asks for more. Several ledes and asides carry no fact: they say how the shop feels, not what it does.

**This overrides one ruling.** ai-tells.md's K2 ("every other string the twins show word for word") no longer protects
auto-service's ledes. The owner's ask of 2026-12-02 wins over the 2026-11-13 board copy for the lines below. The
design record in `design/estate-redesign/auto-service/` stays as history: its README says the code wins.

## Decisions

All settled. None of them is open.

- **The rule for a cut.** A sentence goes when it carries no fact a BMW owner can check. A fact stays: the price of
  nothing, the deviz before the work, the warranty, the models, RAR, the family, the hours. The honest hedge `probabil
  o rezolvăm` stays (K2's note). Every name, number and range stays as written.
- **The six todo rows go in as written.** They are the dashes in three meta descriptions and the `— acasă` label in
  `Nav.astro:22`, `Footer.astro:38` and `LegalLayout.astro:24`.
- **Owner call 1 is answered: cut.** Its four lines are rows 1, 3, 9 and 11 below.
- **The cuts,** proposed in Romanian. The file paths are under `sites/auto-service/src/`:

  | # | File and line | Today | Proposed |
  |---|---|---|---|
  | 1 | `components/About.astro:11` | `Suntem câțiva oameni care reparăm BMW-uri de ani buni, pentru că asta ne place cu adevărat să facem, nu pentru că „a ieșit așa”.` | „Suntem câțiva oameni care reparăm BMW-uri de ani buni.” |
  | 2 | `components/About.astro:15` | `Tocmai pentru că suntem puțini, fiecare mașină trece prin mâini pe care le cunoști. Îți explicăm pe înțeles ce are, îți dăm un deviz corect și îți spunem sincer când o lucrare nu merită banii.` | „Fiecare mașină trece prin mâinile acelorași oameni. Îți explicăm pe înțeles ce are, îți dăm devizul în scris și îți spunem când o lucrare nu merită banii.” |
  | 3 | `components/About.astro:19` | `Suntem doar niște pasionați care îți tratează mașina ca pe a noastră.` | „Îți tratăm mașina ca pe a noastră.” |
  | 4 | `components/About.astro:27` | `Elevație desenată a atelierului, nu o fotografie de stoc.` | „Elevație desenată a atelierului.” |
  | 5 | `components/WhyUs.astro:33` | `Un atelier de familie nu poate concura cu un dealer la dimensiune. Poate, în schimb, să te trateze ca pe un vecin, nu ca pe un număr de bon.` | cut the paragraph; the four reasons below it say why |
  | 6 | `components/WhyUs.astro:13` | `Fără call-center, fără consilier care pasează mai departe. Discuți direct cu mecanicul care îți ia mașina în primire.` | „Discuți direct cu mecanicul care îți ia mașina în primire.” |
  | 7 | `components/Process.astro:29` | `Fără bătăi de cap și fără costuri care apar din senin. Știi tot timpul la ce pas ești.` | cut the paragraph; the five steps say it |
  | 8 | `components/Services.astro:13` (the default lede, home) | `De la revizia de rutină la lucrările pe care nu le face oricine. Dacă nu găsești aici ce-ți trebuie, sună-ne, probabil o rezolvăm.` | „De la revizia de rutină la distribuție, VANOS și codări. Dacă nu găsești aici ce-ți trebuie, sună-ne, probabil o rezolvăm.” |
  | 9 | `components/Faq.astro:21` | `Dacă nu găsești răspunsul aici, sună-ne, îți răspundem cu drag.` | „Dacă nu găsești răspunsul aici, sună-ne.” |
  | 10 | `pages/servicii.astro:27` | `De la revizia de rutină la lucrările pe care nu le face oricine. Fiecare intrare de aici pleacă de la o diagnoză, nu de la o presupunere.` | „Revizii, mecanică, electrică și codări, doar pe BMW. Fiecare lucrare pleacă de la o diagnoză.” |
  | 11 | `pages/despre.astro:25` | `Suntem câțiva oameni dintr-o familie care repară BMW-uri pentru că asta le place cu adevărat. Atât.` | „Suntem câțiva oameni dintr-o familie care repară BMW-uri.” |
  | 12 | `pages/servicii.astro:36` | `Fiecare intrare de aici are un simbol în bord și o cauză de găsit. Dacă lucrarea ta nu e în listă, sună-ne, probabil o rezolvăm.` | „Dacă lucrarea ta nu e în listă, sună-ne, probabil o rezolvăm.” |
  | 13 | `components/Contact.astro:17` and `pages/contact.astro:24` | `Cel mai rapid e un telefon. Dacă preferi să scrii, trimite-ne un mesaj pe WhatsApp, poți atașa și o poză cu martorul aprins sau cu piesa.` | „Cel mai rapid e un telefon. Pe WhatsApp poți trimite și o poză cu martorul aprins sau cu piesa.” |

  Row 8 drops a vague claim and names three jobs the services list holds. Row 2's „în scris” is the trust table's own
  fact (`Deviz scris, în avans`); `corect` and `sincer` go because they are feelings. Rows 5 and 7 leave an h2 with no
  lede, so check the spacing under each heading against the sections that have one.

- **Kept, on purpose.** The hero (`Hero.astro`): its lede is the promise, in facts. The services' descriptions, the
  process steps and the FAQ answers are facts. `Services.astro:52`'s footer line offers free advice on the phone, a
  real offer. So do the tagline, the independence disclaimer and the WIP banner.
- **Not settled here, and reported instead.**
  - The trust table says `Garanție 12 luni` (`TrustBand.astro:5`, also `Process.astro`'s `12 luni`). The FAQ says
    `minim 2 ani` for parts (`faq.ts:17`). Which is true is a business fact for the owner, not a copy call.
  - `Trei oameni` (`Hero.astro:13`) and `Nouă lucrări` (`servicii.astro:35`) type numbers the code also holds
    (`site.stats.family`, `services.length`). This brief leaves them alone.
- **PRODUCT.md's voice gets one dated line.** Brand Personality still says "genuine passion", and it stays. A sentence
  under it reads: "2026-12-02 (owner): less narrative. A line carries a fact a BMW owner can check, or it goes."
- **"Maybe unslop some parts" of the look:** brief 23's detector found one hit on this site (the map's grid), judged
  Keep. Nothing else to change. The hero picture is brief 28.

## Files you OWN

- the strings above in `sites/auto-service/src/components/About.astro`, `WhyUs.astro`, `Process.astro`,
  `Services.astro`, `Faq.astro`, `Contact.astro`, `Nav.astro`, `Footer.astro`, `src/layouts/LegalLayout.astro`,
  `src/pages/servicii.astro`, `despre.astro`, `contact.astro`, `src/content/site.ts` (the `description` line only)
- the CSS for the removed ledes in `src/styles/global.css` (`.why .slede` and the like, only if a rule is left
  without a use)
- `sites/auto-service/PRODUCT.md` (the one line)
- corpus: `todos/unslop-the-ui.md`, `wiki/ai-tells.md` (owner call 1 and K2's scope, in place), `wiki/status.md`,
  `log.md`

## Files you must NOT touch

- `src/content/site.local.ts` (gitignored real data), `faq.ts`, `services.ts`, `TrustBand.astro`, `Hero.astro`,
  `JobCard.astro`
- `index.astro` and the hero picture (brief 28), the legal pages' text, other sites

## Steps

1. Shots: home, `/servicii/`, `/despre/` and `/contact/` at 1280 × 800 and 390 × 844 (dark, the site's only look),
   before. Use `npm run auto-service -- dev:mock` or the mock build.
2. The six todo rows, then rows 1 to 13. Where a paragraph goes, remove its element, not only its text.
3. `git grep -n -e pasionați -e "cu drag" -e "cu adevărat" -e "nu de la o" -e "nu o fotografie" -e " — " --
   sites/auto-service/src` should print only the thrown error message in `components/Icon.astro:57`, which is not
   copy (it prints 13 lines today). `git grep` keeps the gitignored `site.local.ts` out of the output.
4. The PRODUCT.md line.
5. Shots after, same four pages and sizes. Check the h2s that lost their lede (Why us, Process) sit at the rhythm of
   their neighbours.
6. Record:
   - in the todo, mark the "auto-service" section done with the date and this brief's number;
   - in `wiki/ai-tells.md`, replace owner call 1's "Choose" sentence with the answer, and note in K2 that
     auto-service's ledes left it on 2026-12-02. Edit lines in place: the page is at 198 of 200 body lines;
   - a status line, a log entry, the Outcome, with the warranty question and the two typed numbers as owner items.

## Acceptance

- [ ] The six todo rows and the 13 rows are in, word for word as proposed. Rows 5 and 7 leave no empty element.
- [ ] The step 3 grep prints only `Icon.astro:57`.
- [ ] `git diff` changes no number, price, hour, name, model or range.
- [ ] `SITES=auto-service npx playwright test -c e2e` passes after `npm run auto-service:build:mock` (the contrast
      spec reads `dist`): the floor specs and the job card's (it matches
      `Deschis acum`, the town and the hours, none of them changed).
- [ ] `npm run check` exits 0. `bash corpus/lint.sh` passes.

## Owner steps

- After the build: `node cli.ts auto-service deploy` from the vps-deploy checkout. End move: `ready_for_deploy`.
- Say which warranty is true, `12 luni` (trust table) or `minim 2 ani` for parts (FAQ).

## Owner decisions

- Asked 2026-12-02 (owner): "Unslop the text, make it less narative." It answers ai-tells owner call 1 (cut) and
  lifts K2 for auto-service's ledes.
- Controller's calls (owner may overrule): the hero lede stays as the promise; row 8 names distribuție, VANOS and
  codări in place of "lucrările pe care nu le face oricine"; the Why us and Process ledes go entirely, where a
  shortened sentence was the alternative.

## Outcome (2026-12-04)

Built, Ready for deploy. The six dash rows and rows 1 to 13 are in word for word; the step 3 grep prints only
`Icon.astro:57`. The Why us and Process ledes were removed with their elements, and the two CSS rules they left unused
(`.slede strong`, `.why .slede`) are gone; Process's h2 got `#proc-title + .panel` (28 px, 24 px on phones) so it sits
at the gap the other headings have. Shots before and after were taken at 1280 and 390 for the four pages and looked at.
PRODUCT.md has the dated line. No number, price, hour, name or model changed. The mock build, the auto-service e2e
(24 passed, 282 skipped, before and after), `npm run check` and the corpus lint all exit 0.

Owner items: which warranty is true, `12 luni` (trust table, `Process.astro`) or `minim 2 ani` for parts (`faq.ts:17`);
both left as they were. `Trei oameni` and `Nouă lucrări` still type numbers the code holds.

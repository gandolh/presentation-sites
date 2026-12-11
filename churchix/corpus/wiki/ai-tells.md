---
summary: Result of brief 06 (research only, 2026-12-01) for the Churchix parish template and its one parish app - what an unslop pass over the Romanian UI text and the look would change (30 word changes, 3 look changes, 6 owner calls), what was searched, what stays and why, and what the pass would touch and cost. Read before giving the go on todos/unslop-the-ui.md.
updated: 2026-12-01
---

# AI tells in Churchix's text and look

Brief 06 read the UI text in `packages/ui/src/` and `apps/parohia-harlesti-bacau/src/` against the `unslop` skill's 31
patterns, and ran impeccable's detector over the same source for the look. It changed no code. The 33 proposed changes
are in [todos/unslop-the-ui.md](../todos/unslop-the-ui.md), which waits for the owner's go. The text is Romanian, so the
patterns were applied and the English word lists were not. Liturgical phrases and the parish's own proper names are
Keep (decisions Q1, [decisions](decisions.md)).

## Summary

| Part | Measure | Count |
|---|---|---|
| Words | Strings read | 213 in 23 files that hold UI text (hand count: each ternary branch and each template literal once, each `aria-label`, `title`, `alt`, placeholder and default prop once; class lists and the parish's `site.json` facts left out) |
| Words | Files read | 49 files in the two paths: the 23 above and the 7 content files read in full, the other 19 (CSS, glyph data, helpers, types) by grep |
| Words | Findings by verdict | 30 Change, 6 Owner, 15 Keep |
| Words | By pattern (Change / Owner / Keep) | 17 title case: 11/0/0. 13 dashes: 5/1/4. 11 two names: 6/2/0. 27 feeling for fact: 3/1/1. 23 filler: 2/1/0. 19 quotes: 2/0/1. 29 passive: 1/0/0. 24 hedging: 0/1/0. 20 chatbot: 0/0/4. 10 triplets: 0/0/3. 12 range: 0/0/1. Ellipsis: 0/0/1 |
| Look | Files the detector read | 42: 29 `.astro`, 5 `.ts`, 4 `.tsx`, 4 `.css`. The 7 content files (`.json`, `.md`) it can't read |
| Look | Detector hits by rule | 3: `overused-font` 2, `em-dash-overuse` 1 |
| Look | Judged findings | 14: 3 Change, 0 Owner, 11 Keep (the 3 hits included) |

Churchix is lightly slopped. It has no "Oops", no "Successfully", no emoji, no gradients, glows, bounce or pulse, and its
curly quotes are all correct Romanian `„…”`. The board's sentence-case ruling was never applied to 11 labels (the board
flagged 8 of them and left them), so that is the largest group. The rest are strays: 5 dashes, 6 labels that name one thing
two ways, and 8 padded or mis-quoted lines, most on the pages the board did not draw (Contact, Despre, the 404).

## What was searched

- **Paths.** `packages/ui/src/` (layouts, components, islands, primitives, lib, styles) and
  `apps/parohia-harlesti-bacau/src/` (pages, content, styles, lib). Not searched: code comments, the dev-only note in
  `PomelnicForm.tsx:258` (shown only when `import.meta.env.DEV`), `docs/`, the corpus, `e2e/` titles. The build has no
  server, so no server message reaches the screen. The Zod messages in `@churchix/schemas` fail the build and are never shown.
- **Greps.** Dashes `—` and `–`, `…`, curly quotes `“ ” ‘ ’`, mismatched `„…"`, `!` in strings, emoji ranges, and
  `Oops|Whoops|Uh oh|Successfully|Something went wrong|Please|Welcome|Get started|Let's|Click here|Ups|Felicit|vă rugăm|în vederea|cu scopul|experien|pasiune|unic|excep|calitate`.
  Then every file with UI text was read in full. Results: 6 em dashes in code strings and 2 in demo content, 1 en dash (the parish name), 0
  emoji, 0 curly quotes besides `„…”`, 2 mismatched closing quotes (`contact.astro:92`, `:126`), 4 lines with `!`,
  1 ellipsis, 4 `vă rugăm`.
- **Approved design.** `design/estate-redesign/churchix/` (parent repo): `directions/`, `manifests/` (board notes),
  `critiques/`, `judge/`, and the twins in `work/churchix/twins/` (Home, Donații, Pomelnice, Program and the direction
  sheet, which draws the states). Not drawn: Despre, Contact, the 404, the announcement list and article, the SMS and
  card blocks. The twins' text was extracted with the tags stripped.
- **Detector.** `node impeccable/scripts/detect.mjs --json packages/ui/src apps/parohia-harlesti-bacau/src`, run
  2026-12-01 from `churchix/` with the run folder's working copy (parsers present, stderr clean, no DEGRADED), exit 2
  (findings). The repo has no `.impeccable/config.json`; `DESIGN.md` sits at the app root. The detector read TSX, JSX,
  CSS and Astro; the content files and the `.json` are read by hand. Hits are in the session scratchpad, not the repo.
- **By hand for the look.** greps for `gradient|blur|animate|bounce|pulse|uppercase|tracking|border-l-|border-r-|border-s-|border-b-`
  over both paths (the only side-edge hit is `Card.astro:45`, a bottom edge), then each main screen against the product
  slop test.

## The words, before and after

The 15 findings that show each pattern best. Every Change is in the todo with all the others.

| file:line | today | proposed | pattern |
|---|---|---|---|
| `packages/ui/src/components/Footer.astro:21` | `Termeni și Condiții` (Terms and Conditions) | `Termeni și condiții`. Also lines 19, 20, 22 and 7 more labels. The board drew these and flagged them against its own sentence-case ruling | 17 |
| `packages/ui/src/components/GivingChannels.astro:62` | `Donare rapidă și securizată, găzduită de procesatorul de plăți.` (Fast and secure donation, hosted by the payment processor.) | `Plata se face pe pagina procesatorului de plăți.` (Payment happens on the processor's page.) The second sentence stays | 27 |
| `packages/ui/src/components/GivingChannels.astro:196` | `completând Formularul 230 —` | `completând Formularul 230,` | 13 |
| `packages/ui/src/components/CampaignCard.astro:122` | `Obiectiv atins — mulțumim!` (Goal reached, thank you!) | `Obiectiv atins, mulțumim!` | 13 |
| `packages/ui/src/components/GivingChannels.astro:180` | `*Suma este facturată lunar de operatorul dumneavoastră de telefonie.` (The amount is billed monthly by your phone operator.) | `Operatorul dumneavoastră de telefonie facturează suma lunar.` The `*` marks nothing in the lines above it, so it goes | 29 |
| `packages/ui/src/components/AnnouncementList.astro:27` | `Citește mai mult` | `Citește`, the word `index.astro:132` uses for the same link | 11 |
| `packages/ui/src/layouts/ErrorLayout.astro:25` | `Pagina pe care o căutați nu există sau a fost mutată. Vă rugăm să reveniți la pagina principală a parohiei.` | the first sentence only; the button below says `Înapoi la pagina principală` | 23 |
| `apps/parohia-harlesti-bacau/src/pages/contact.astro:17` | `Vă așteptăm la biserică și vă stăm la dispoziție pentru orice întrebare.` (We await you at church and stand at your disposal for any question.) | `Adresa parohiei, harta și un formular pentru cereri de rugăciune și mesaje.` (What the page holds.) | 27 |
| `apps/parohia-harlesti-bacau/src/pages/contact.astro:92` | `Apăsând „Trimite mesajul" se va deschide aplicația dvs. de email cu mesajul completat, gata de trimis.` | `„Trimite mesajul” deschide aplicația dvs. de email, cu mesajul completat.` The closing quote was a straight `"` | 19 |
| `apps/parohia-harlesti-bacau/src/pages/contact.astro:126` | `... apăsați „Trimite" în email pentru a finaliza trimiterea. Mulțumim!` | `... Verificați mesajul și apăsați „Trimite” în email ca să-l trimiteți.` | 19 |
| `apps/parohia-harlesti-bacau/src/pages/contact.astro:111` | `Vă rugăm să nu includeți date sensibile (CNP, date bancare).` | `Nu includeți date sensibile (CNP, date bancare).` | 23 |
| `apps/parohia-harlesti-bacau/src/pages/contact.astro:103` | `label="Email"` (the Pomelnice form says `Adresă de email`) | `label="Adresă de email"`. Same for `Nume` at `:102` | 11 |
| `apps/parohia-harlesti-bacau/src/pages/despre.astro:17` | `Biserica „Sfinții Trei Ierarhi” din Hârlești — o scurtă istorie a comunității.` | `Istoria bisericii „Sfinții Trei Ierarhi” din Hârlești și a comunității.` | 13 |
| `apps/parohia-harlesti-bacau/src/pages/despre.astro:36` | `Slujitorii parohiei` under the heading `Conducerea parohiei` | cut: it restates the heading | 27 |
| `apps/parohia-harlesti-bacau/src/pages/despre.astro:14` | `title="Despre parohie"`, while the page's `h1` is `Despre parohia noastră` | `title="Despre parohia noastră"`. Same for `program.astro:15` (`Program slujbe` against `Programul slujbelor`) | 11 |

### Keeps

| file:line | today | why it stays | pattern |
|---|---|---|---|
| `apps/parohia-harlesti-bacau/src/content/site.json:4` | `„Sfinții Trei Ierarhi” – Hârlești` | the parish's own name, drawn on the board in the `h1`, `<title>` and footer | 13 |
| `apps/parohia-harlesti-bacau/src/content/announcements/hramul-parohiei.md:2` | `Hramul bisericii — Sfinții Trei Ierarhi` | demo announcement, the parish's content; the board drew it | 13 |
| `apps/parohia-harlesti-bacau/src/content/announcements/program-postul-mare.md:4` | `Deniile — programul perioadei` | demo content, not UI text | 13 |
| `packages/ui/src/islands/PomelnicForm.tsx:258` | `Niciun endpoint configurat — setați` | shown only in the dev server (`import.meta.env.DEV`), never in the build | 13 |
| `packages/ui/src/islands/PomelnicForm.tsx:90` | `Dumnezeu să vă ajute!` | liturgical blessing, drawn on the direction sheet | 20 |
| `packages/ui/src/islands/CopyIban.tsx:72` | `Copiat!` | status of a button press, drawn on the direction sheet | 20 |
| `packages/ui/src/islands/PomelnicForm.tsx:249` | `Se trimite…` | a status that does run; drawn on the direction sheet | ellipsis |
| `apps/parohia-harlesti-bacau/src/pages/index.astro:186` | `Vă invităm să luați parte la sfintele slujbe` | fallback only when `site.tagline` is empty, which it never is here; formal register (Q1) | 20 |
| `apps/parohia-harlesti-bacau/src/pages/donatii.astro:18` | `Orice dar, mic sau mare` | an idiom, not a range; drawn on the board | 12 |
| `apps/parohia-harlesti-bacau/src/pages/anunturi/index.astro:15` | `Noutăți, rânduieli și evenimente` | the three real kinds of announcement the collection holds | 10 |
| `packages/ui/src/islands/PomelnicForm.tsx:130` | `Scrieți numele de botez ale celor vii` | liturgical instruction; the e2e spec finds the field by it | 10 |
| `packages/ui/src/islands/PomelnicForm.tsx:131` | `ex: Ioan, Maria, pr. Vasile` | three example names, not padding | 10 |
| `packages/ui/src/islands/PomelnicForm.tsx:154` | `Ofranda dumneavoastră este opțională` | drawn word for word; parish register | 27 |
| `apps/parohia-harlesti-bacau/src/pages/despre.astro:22` | `„Sfinții Trei Ierarhi”` | `„…”` is correct Romanian typography, not pattern 19 | 19 |
| `packages/ui/src/components/Footer.astro:97` | `Urmărește-ne` | the standard social heading, shown only when a parish sets a link | 20 |

## The look, before and after

The detector found 3 hits and the hand search added 11 candidates. Churchix's look is the approved look; nothing in the
detector's gradient, glow, stripe, bounce or pulse families is present.

| file:line | today | verdict and fix | rule or test point |
|---|---|---|---|
| `packages/ui/src/layouts/BaseLayout.astro:0` | `10 em-dashes in body text` | Keep. `BaseLayout.astro` has none, so the count is a page-level sum from `ErrorLayout`; the real dashes are the 5 word Change rows | `em-dash-overuse` |
| `packages/ui/src/styles/fonts.css:66` and `:76` | `font-family: "Inter` | Keep, 2 hits. Inter is the parish's `fontBody` seed and the board dismissed the same rule (critique) | `overused-font` |
| `packages/ui/src/components/Card.astro:45` | `border-b-2 border-b-secondary` on `featured` | Keep. DESIGN.md's featured edge, drawn; a bottom edge, not a side stripe | border accent |
| `packages/ui/src/styles/theme.css:71` | `--shadow-board: 0 4px 12px` at 10% | Keep. A 12 px blur under a 1 px edge is the drawn raised card, not a wide soft halo | border + soft shadow |
| `apps/parohia-harlesti-bacau/src/pages/despre.astro:41` | a round `person` disc beside each name | Keep. A plain avatar slot, beside the name and not over a heading; the critique ruled only on its contrast | icon tile |
| `packages/ui/src/components/EmptyState.astro:32` | a glyph above the title | Keep. Drawn on the direction sheet | icon over heading |
| `apps/parohia-harlesti-bacau/src/pages/contact.astro:119` | a `secondary-container` box in a card | Keep. DESIGN.md names a tonal callout inside a card (the beneficiary line) | card in card |
| `packages/ui/src/components/Header.astro:112` | the `Donează` button is a pill, the others are rounded | Keep. The board kept it as "the one filled pill" | one control, two shapes |
| `packages/ui/src/components/GivingChannels.astro:169` | `uppercase` on the SMS keyword | Keep. The keyword is a code the donor types; `e2e/giving.spec.ts:32` matches `toUpperCase()` | all-caps text |
| `packages/ui/src/layouts/BaseLayout.astro:69` | `transition:animate="fade"` | Keep. A page fade, not a bounce; `e2e/floor-motion.spec.ts` guards motion | gratuitous motion |
| `packages/ui/src/components/Alert.astro:23` and `:27` | success wears the `diversity_1` people glyph, error a `campaign` megaphone | Change. The board drew a check and a triangle (`PomelnicForm.tsx:385`, `:384`). `Alert` is unused today | glyph with no link to the message |
| `packages/ui/src/components/Footer.astro:100` | the Facebook link wears `diversity_1` | Change. Drop it; the text names the link | decoration that names nothing |

## Owner calls

1. **One verb for giving (pattern 11).** Five verbs for one act: `Donează` (header, bar, hero default), `Sprijinește
   parohia` (`index.astro:83`), `Sprijină parohia` (`donatii.astro:17`), `Susține proiectul` and `Contribuie`
   (`CampaignCard.astro:39`). The bank transfer has three names: `Donații prin transfer` (`Hero.astro:46`,
   `Footer.astro:81`), `Transfer bancar (IBAN)` (`GivingChannels.astro:107`) and the footer link `IBAN donații`. The
   board drew all of them. Choose: (a) keep, a verb per place; (b) `Donează` for the action and `Transfer bancar (IBAN)`
   for the transfer everywhere. Recommend (b).
2. **`Un spațiu al păcii și al regăsirii` (`index.astro:184`, pattern 27).** The board drew it. It would fit any parish
   site. Choose: (a) keep; (b) `Ridicată în 1846, resfințită în 2012`, both facts from `despre.astro:22`. Recommend (b).
3. **Drawn messages with filler or no cause (23).** `A apărut o eroare la trimitere. Vă rugăm încercați din nou.`
   (`PomelnicForm.tsx:237`, and it lacks `să`), `Vă rugăm să aduceți pomelnicul la biserică` (`:118`) and `Reveniți
   curând pentru noutățile parohiei.` (`index.astro:171`, `anunturi/index.astro:23`). Choose: (a) keep the board's words;
   (b) `Trimiterea nu a reușit. Încercați din nou.`, `Aduceți pomelnicul la biserică`, and drop the `Reveniți curând`
   line under `Niciun anunț momentan`. Recommend (b); `e2e/giving.spec.ts:69` matches only the first sentence of `:118`.
4. **`Vom reveni cu un răspuns cât mai curând.` (`contact.astro:87`, pattern 24).** A promise with no time in it, on a
   form that only opens the visitor's own email. Choose: (a) keep; (b) cut it. The parish decides what it promises.
   Recommend (b).
5. **`dvs.` or `dumneavoastră`, and `tu` or `dumneavoastră` (11).** The text says `dvs.` three times (`contact.astro:92`,
   `:107`, `:126`) and `dumneavoastră` twice (`PomelnicForm.tsx:154`, `GivingChannels.astro:180`). Buttons use the
   singular (`Trimite`, `Citește`), sentences the plural (`Puteți`, `Scrieți`). Choose: (a) keep, the usual Romanian UI
   habit; (b) `dumneavoastră` in sentences and `dvs.` only in a label. Recommend (a) for the register, (b) for the
   spelling.
6. **The dash in the parish name (13).** `site.json:4` writes `Parohia Ortodoxă „Sfinții Trei Ierarhi” – Hârlești`, an en
   dash used as a dash, in the `h1`, the tab title and the footer. Choose: (a) keep, the parish's own name; (b) a comma.
   Recommend (a). The two demo announcements carry em dashes (`hramul-parohiei.md:2`, `program-postul-mare.md:4`); the
   parish replaces them with its own.

Curly apostrophes: 0 lines in 0 files. Romanian text here has no apostrophes; the estate-wide call does not apply.

## Found while reading (no pattern, outside the counts)

- `PomelnicForm.tsx:119` and `:118` send the reader to "sună la parohie" while `site.json:39` has `"phone": ""`: no number is shown anywhere.
- `contact.astro:135` shows "Aplicația dvs. de email s-a deschis" 500 ms after any submit, even if no mail client opened.
- `index.astro:219` hard-codes `Duminica, ora 09:30` beside `schedule.json:57`, which holds the real time.
- `content/staff/paroh.md:2` is the placeholder `Pr. Paroh (de completat)`, live on `/despre`.
- `Footer.astro:52` labels a nav `Linkuri footer` (an English word) and `BottomBar.astro:41` calls the bar `Locuri principale`.
- `Footer.astro:21` and `:22` link to `/termeni` and `/confidentialitate`; no such pages exist (the board's Ask 3 is still open).
- `index.astro:77` passes the parish photo with no `imageAlt`, so `Hero.astro:79` gives it `alt=""`.

## What the pass would do

- **Files:** `Footer.astro`, `GivingChannels.astro`, `CampaignCard.astro`, `PomelnicForm.tsx`, `AnnouncementList.astro`,
  `ErrorLayout.astro`, `Alert.astro` (plus the `icons.ts` generator for two glyphs) under `packages/ui/src/`; `contact.astro`,
  `despre.astro`, `program.astro` under the app. Owner calls 1 to 4 add `Hero.astro`, `index.astro`, `donatii.astro` and
  `anunturi/index.astro`.
- **Tests that move.** `e2e/giving.spec.ts:85` and `e2e/shots.spec.ts:60` look up `Trimite Pomelnicul`; Playwright matches a
  string name as a case-insensitive substring, so they pass, but their literal should become `Trimite pomelnicul`.
  `giving.spec.ts:30` (`Formularul 230`), `:49` (`Copiat!`) and `:69` are untouched. No other spec asserts a changed string.
- **Deploy.** The change is static markup: `node cli.ts churchix deploy` from the vps-deploy checkout, after
  `npm run check`. The board's earlier work is already waiting on the same deploy ([status](status.md)).
- **Size.** Sonnet. Three commits: the labels and dashes, the Contact, Despre, Program and 404 text, then the two alert glyphs and the footer icon.

[Brief 06](../briefs/done/06-find-the-ai-tells-in-the-ui-text.md) is the spec.

## Built (2026-12-11)

[Brief 07](../briefs/done/07-unslop-the-ui-text-and-look.md) applied the 33 changes and owner call 4. Calls 1, 2 and 3 took option (b) in [brief 09](../briefs/done/09-reword-the-drawn-text-calls-1-2-3-and-5.md), which also settled call 5: the register stays, sentences spell `dumneavoastră` and `dvs.` is only in the form label `Mesajul dvs.`. Call 6 stays as is.

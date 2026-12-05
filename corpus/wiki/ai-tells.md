---
summary: Result of brief 23 (research only, 2026-12-01) for the four Romanian business sites (auto-service, saloon with its WhatsApp bots, subcort, tractari) and the English watch site tavi - what an unslop pass over their text and look would change (37 word changes, 1 look change, 8 owner calls), what was searched, what stays and why, and what the pass would touch and cost. Built by briefs 25, 27 and 40 (2026-12-04 and 2026-12-05) with every owner call answered.
updated: 2026-12-05
---

# AI tells in the business sites' text and look

Brief 23 searched the text and the look of `sites/{auto-service,saloon,subcort,tractari,tavi}/src/` and the saloon's
WhatsApp bots for the marks of machine-made writing (the `unslop` skill's 31 patterns) and for the look tells
impeccable's detector knows. It changed no code. The 38 proposed changes are in
[todos/unslop-the-ui.md](../todos/unslop-the-ui.md); briefs 25 and 27 (2026-12-04) and
[brief 40](../briefs/done/40-unslop-the-bots-subcort-tractari-and-tavi.md) (2026-12-05) built them. The Romanian copy was judged on the
patterns, not the English word lists. churchix and `sites/design-study/` are out of scope.

## Summary

| Part | Measure | Count |
|---|---|---|
| Words | Files read | 110 files hold UI text (script): 29 auto-service, 25 saloon, 23 subcort, 12 tractari, 18 tavi, 3 bot files. Read by hand, except the 9 legal pages, which got the greps only |
| Words | Strings read | 1,182 distinct strings found by script (JSX text, attribute strings, literals of two or more words, no class lists, each ternary branch once). A floor, not a census |
| Words | Findings by verdict | 37 Change rows, 7 Owner calls (24 strings listed, plus 27 emoji lines and 24 apostrophe lines), 4 Keep groups |
| Words | Change rows by pattern | 13 dashes: 28; 20 chatbot openers: 4; 27 feeling for fact: 3; 19 quotes and apostrophes: 2; 11, 23, 24: 1 each; typed capitals: 1 (a row with two patterns counts under both) |
| Look | Files the detector read | 176: 85 `.astro`, 64 `.ts`, 22 `.tsx`, 5 `.css`. The sites have no `.html`; nothing is out of its reach |
| Look | Detector hits by rule | 20: `design-system-font-size` 17, `codex-grid-background` 3 |
| Look | Judged findings | 20 judged by hand, all Keep (each family counted once, the five numbered-label cases as five). The 20 hits: 7 Keep, 12 in one Owner call, 1 Change |

The five sites are lightly slopped; the saloon's bots are not. No site string has an "Oops", a "Successfully", a
"Welcome to" or a title-case label, and the look is the approved look. The mechanical tells are dashes (28 rows: the
board took them out of the copy, so these are the strays in meta descriptions, `aria-label`s and the bots). The
feeling-for-fact lines (`cu drag`, `pasionați`, `fără compromisuri`, `premium`, `impecabil`) cluster in the saloon's
copy and bot replies and in auto-service's about text. The board drew nearly all of them word for word, so they are
owner calls, not changes. The look has one small change and one owner call about a type ramp.

- **auto-service:** 6 Change (dashes), 1 Owner call (4 warm lines); look: 1 hit (a grid), Keep.
- **saloon site:** 4 Change; look: no change; Owner call 2. Built in brief 25 (2026-12-04).
- **saloon bots:** 21 Change (16 dashes, 5 chatbot openers); Owner calls 3, 4, 5.
- **subcort:** 3 Change; look: 1 Change, 12 hits in Owner call 8.
- **tractari:** 2 Change; look: 5 drawn glows, halos and tiles, all Keep.
- **tavi:** 1 Change; Owner calls 6, 7; look: no hit, all Keep.

## What was searched

- **Words.** Every `.astro`, `.tsx` and content `.ts` file under the five `src/` folders (layouts and legal pages
  included), and the bots' `messages.ts`, `replies.ts` and `campaigns/presets.ts`; the other bot files hold no customer
  text. Out: tests, `site.local*.ts`, `images.ts`. Tavi's labels are in `src/movement/parts.ts` and `src/bench/tools.ts`.
- **Greps** (`grep -rnI`): `—`, `–`, `…`, curly quotes, `!`, emoji ranges, the English UI phrases (Oops, Whoops, Uh oh,
  Successfully, Something went wrong, Please, Welcome, Get started, Let's, Click here), the Romanian ones (`Ups`,
  `Felicit`, `Bine ați venit`, `vă rugăm`, `în vederea`, `cu scopul`) and a puffery list (`de excepție`, `unic`, `pasiune`,
  `premium`, `impecabil`, `modern`, `dedicat`, `cu drag`, `suflet`, `esențial`, the English pattern 7 and 31 words).
  Results: no emoji in a site string; the only `!` are the greetings the buttons prefill into WhatsApp (`Bună ziua!`,
  `Bună, Ana!`, Keep); 20 em dashes in strings (6 in auto-service, 3 in subcort, 11 in the bots, plus 5 bot lines with en-dash hour ranges) and 3 hyphens used as
  dashes in the saloon; the only curly quotes in Romanian text are `Testimonials.astro:23`; every puffery hit is in a
  row or a Keep group below.
- **Reading and the approved design.** Every file by hand, each string grepped in the twins
  (`design/estate-redesign/<site>/work/<site>/twins/`, with `directions/`, `manifests/` and the controller rulings;
  tavi's `sketch.html`, `prototype.html`, `direction.md`, `critique.md`). The boards were approved 2026-11-13, tavi's sketch 2026-11-24.
  A string the twins show word for word is Keep unless the tell is a dash, hyphen-as-dash, quotes or typed capitals.
  The board kept today's copy except where its rulings say so (dashes out, `L‒V` figure dashes). The twins do not draw
  subcort's Zonă page, tavi's chapters 2 to 6, the legal pages or any meta description.
- **Detector.** `node impeccable/scripts/detect.mjs --json sites/auto-service/src sites/saloon/src sites/subcort/src
  sites/tractari/src sites/tavi/src`, run 2026-12-01 from the run folder's working copy with its parsers (stderr empty,
  no "DEGRADED"; it exited 2, meaning hits). It read the type ramp of `DESIGN.md` where one exists (auto-service, subcort); the repo has no `.impeccable/config.json`,
  and with hits the no-config run was not needed. It misses conditional `inset` stripes and SVG fills, so stripes, glows,
  gradients, uppercase, numbered labels and icon tiles were grepped by hand. Slop test: impeccable's `reference/operate.md`.
- **Not checked.** Rendered contrast, overflow and motion; the templates as Meta holds them; the gitignored `site.local.ts`.

## The words, before and after

All 37 rows are in the todo. The ones that show each pattern:

| file:line | Today | Proposed | Pattern |
|---|---|---|---|
| `sites/auto-service/src/content/site.ts:26` | `Atelier independent specializat BMW în Târgu-Jiu — afacere de familie.` | Atelier independent specializat BMW în Târgu-Jiu, afacere de familie. | 13 |
| `sites/subcort/src/pages/zona.astro:66` | `Lista de mai sus e orientativă — ne deplasăm și în afara ei, în toată {site.region}.` | Lista de mai sus e orientativă. Ne deplasăm și în afara ei, în toată {site.region}. | 13 |
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:70` | `• Manichiură — de la 80 lei` | • Manichiură: de la 80 lei | 13 |
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:80` | `Ce frumos, abia așteptăm să te răsfățăm!` | Bine, hai să stabilim programarea. | 20, 27 |
| `sites/saloon/marketing/bots/src/bots/responses/replies.ts:130` | `Ce bine, abia aștept să te văd! ✨ Programările le facem rapid pe WhatsApp,` | Programările le facem rapid pe WhatsApp, | 20, 27 |
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:118` | `Hmm, nu sunt sigură că am înțeles.` | Nu am înțeles mesajul. | 20, 24 |
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:82` | `Spune-ne, te rugăm:` | Spune-ne: | 23 |
| `sites/saloon/src/components/Testimonials.astro:23` | `“{t.quote}”` | „{t.quote}” | 19 |
| `sites/tractari/src/layouts/Base.astro:15` | `Tractări auto NON-STOP în ${site.region}` | Tractări auto non-stop în ${site.region} | typed capitals |
| `sites/tractari/src/content/site.ts:10` | `Sunați 24/7.` | Sună 24/7. (the page says "Sună acum", "Ai rămas") | 11, one message in two forms of address |
| `sites/tavi/src/pages/index.astro:98` | `each mesh's ratio beside it` | each mesh’s ratio beside it | 19 |

English gloss: dash rows end the sentence or take a colon; the chatbot rows drop "How lovely, we can't wait to pamper you!",
"So nice, I can't wait to see you!", "Hmm, I'm not sure I understood" and "please". Every price, hour and name stays.

## The look, before and after

The 20 hits and 20 hand-judged findings are settled below; none touches what the board drew.

| file:line | Today | Verdict and reason | Rule |
|---|---|---|---|
| `sites/subcort/src/layouts/LegalLayout.astro:114` | `font-size: 0.94rem` | Change: `0.9375rem`, the 15 px step the rest of the site uses. The legal pages are not on the board | `design-system-font-size` |
| `sites/auto-service/src/styles/global.css:928` | `.map {` | Keep: map placeholder grid, in the servicii twin | `codex-grid-background` |
| `sites/subcort/src/styles/global.css:191` | `.field {` | Keep: the sage plot's grid; board notes "grid on field (decoration, quieted)". Also `pages/index.astro:312` | `codex-grid-background` |
| `sites/subcort/src/styles/global.css:546` | `font-size: 1.4px;` | Keep: SVG user units (`TentScale.tsx:172` is an SVG `<text>`), not CSS pixels; also `:549`. The two `1.125rem` hits (`global.css:441`, `MobileMenu.tsx:51`) are Keep too: that is the ramp's lede size, in a string the detector can't parse | `design-system-font-size` |
| `sites/saloon/src/styles/global.css:298` | `box-shadow: var(--shadow-glow);` | Keep: the green button's glow is today's; the board's critique dismissed `dark-glow` | glow |
| `sites/tractari/src/components/Coverage.astro:37` | `<radialGradient id="hub-glow">` | Keep: `hubGlow` in the acoperire twin; also the lane gradient `Hero.astro:34` and the mark halo `Nav.astro:71` | glow, gradient |
| `sites/tractari/src/components/Services.astro:88` | `<span class="well" aria-hidden="true">` | Keep: icon tiles over headings, drawn in the home twin (`well`), as are the lead tile `:65` | icon tile |
| `sites/subcort/src/components/MobileMenu.tsx:51` | `aria-[current=page]:shadow-[inset_3px_0_0_var(--color-signal)]` | Keep: a current-link stripe the detector misses; drawn in `direction.html` (`inset 3px 0 0`) | side stripe |
| `sites/saloon/src/components/Sterilization.astro:32` | `{String(i + 1).padStart(2, "0")}` | Keep: numbered steps, drawn (`01` in the servicii twin). Also auto-service `Process.astro:34` (ruling 7), subcort's "Planșa 01" plates (`corturi.astro:47`), tractari's step nodes, tavi's numbered chapters (sketch) | numbered labels |

Also Keep, each drawn or false: uppercase wordmarks (`auto-service/src/styles/global.css:238`,
`tractari/src/styles/global.css:193`); hairline column dividers named `border-left` or `border-right` (auto-service
`global.css:361`, subcort `pages/index.astro:195`, tractari `Process.astro:141`, tavi `styles/global.css:437`:
separators, not card stripes); tractari's plate gradients (`Process.astro:65`) and status line above the h1
(`Hero.astro:10`, ruling 4); auto-service's icon wells beside headings; the saloon's photo-placeholder gradients
(`Hero.astro:65`) and card shadow (`global.css:333`, designed elevation per the critique); tavi's slider ticks
(`Slider.tsx:49`) and endless clock animation (`global.css:1691`, with a pause control and a reduced-motion rule).
Slop test: the controls are the ones a visitor of that business expects; no invented affordance.

## Owner calls

1. **Auto-service's warm lines (drawn word for word).** Answered 2026-12-02 (owner): cut, and built in brief 27 with
   the ledes that only said how the shop feels. `pasionați` was on the brief's puffery list.

   | file:line | Today | Proposed | Pattern |
   |---|---|---|---|
   | `sites/auto-service/src/components/Faq.astro:21` | `Dacă nu găsești răspunsul aici, sună-ne, îți răspundem cu drag.` | Dacă nu găsești răspunsul aici, sună-ne. | 27 |
   | `sites/auto-service/src/components/About.astro:20` | `doar niște pasionați care îți tratează mașina ca pe a noastră.` | Îți tratăm mașina ca pe a noastră. | 27 |
   | `sites/auto-service/src/components/About.astro:12` | `pentru că asta ne place cu adevărat să facem, nu pentru că „a ieșit așa”.` | cut after "ani buni" | 27, 9 |
   | `sites/auto-service/src/pages/despre.astro:25` | `care repară BMW-uri pentru că asta le place cu adevărat. Atât.` | care repară BMW-uri. | 27 |

2. **Saloon claims and warmth (drawn).** Keep Ana's tagline `Unghii care vorbesc despre tine` (`site.ts:22`, also her
   ad) and her sign-off. Answered 2026-12-02 and built in brief 25: the six claims are rewritten, the first-person warmth stays (`About.astro:15` `Pun suflet în fiecare set de unghii`, `Loyalty.astro:21` `Ne ținem evidența, tu te bucuri de unghii frumoase.`).

   | file:line | Today | Proposed | Pattern |
   |---|---|---|---|
   | `sites/saloon/src/content/site.ts:23` | `dedicată fiecărei cliente în parte` | cut | 27 |
   | `sites/saloon/src/content/faq.ts:17` | `Lucrez doar cu produse premium, profesionale, și pun accent pe igienă impecabilă` | Lucrez cu produse profesionale. Instrumentarul este sterilizat, iar consumabilele sunt de unică folosință acolo unde e cazul. | 4 |
   | `sites/saloon/src/components/Sterilization.astro:22` | `Curățenie fără compromisuri` | Cum lucrez curat | 4 |
   | `sites/saloon/src/components/Sterilization.astro:24` | `Sănătatea ta contează la fel de mult ca aspectul unghiilor. Iată cum am grijă de igienă la fiecare programare.` | Iată ce fac pentru igienă la fiecare programare. | 27 |
   | `sites/saloon/src/content/services.ts:21` | `pentru unghii rezistente și un aspect impecabil.` | pentru unghii rezistente. | 4 |
   | `sites/saloon/src/content/services.ts:28` | `design-uri unice, adaptate stilului tău.` | design-uri adaptate stilului tău. | 4 |

3. **Emoji in the bots.** Answered 2026-12-05 and built in brief 40: dropped, keycaps kept; the template bodies' marks go with call 4. `messages.ts` has emoji on 23 lines (19 decorative, 4 menu keycaps), `replies.ts` on 4 (pattern 18);
   the site has none. Choose: keep the chat tone, or drop the decorative ones. Recommended: drop them, keep the keycaps
   that the menu's `1`-`4` answers rely on (`keywords.ts:28-31`).
4. **"cu drag", Meta templates and ad copy.** Answered 2026-12-05: rewrite at the first template submission; brief 40 left the templates and `presets.ts` as they are. `cu drag` appears 7 times in the bots. Three `TEMPLATE_BODIES` are the templates
   Meta approves by name: `messages.ts:28` (`Te așteptăm cu drag!`), `:31` (`Îți reamintim cu drag că mâine te
   așteptăm`), `:35` (`ne-ai bucura enorm cu o părere:`). Choose: rewrite at the first template submission (the bots run
   mock senders in the scaffold, so nothing is live), or keep. Recommended: rewrite then, not before. The ad copy
   `campaigns/presets.ts:25` (`Cele mai iubite manichiuri de la Ana Saloon, Târgu-Jiu.`) is outside the brief's list;
   "cele mai iubite" is a claim, so it gets the same call.
5. **One name and one voice in the bots.** Answered 2026-12-05 and built in brief 40: `Unghii by Ana` and Ana's first person in the replies; the templates follow at call 4's rewrite. The site says `Unghii by Ana` (`sites/saloon/src/content/site.ts:21`); the bots say
   `Ana Saloon` 10 times. `whatsapp/messages.ts:43` speaks as a salon (`Suntem salonul tău de manichiură din Târgu-Jiu.`),
   `responses/replies.ts:118` as Ana (`Spune-mi cu ce te pot ajuta:`), as the site does. The same answer exists twice:
   `messages.ts:92` (`Ne găsești în Târgu-Jiu, județul Gorj.`) and `replies.ts:133` (`Ne găsești în Târgu-Jiu, Gorj.`).
   Choose: the site's name and Ana's first person everywhere, or leave both sets. Recommended: one name, one voice; the
   legal name `Ana Saloon S.R.L.` stays in the legal text.
6. **Curly apostrophes in tavi.** Answered 2026-12-05: keep curly; brief 40 turned the one straight line. 24 lines in 4 files write `’` (the sketch does too); 1 line writes `'`. Unslop's pattern 19
   says straight. Estate-wide call; recommend keep curly. The one straight line is a Change row.
7. **Drawn slogans.** Answered 2026-12-05: keep all four. `sites/tavi/src/components/Hero.astro:14` `Tavi loves clocks and watches.` (a feeling; the critique
   praised it), `sites/tractari/src/components/Services.astro:51` `Un singur lucru, făcut bine.`,
   `sites/tractari/src/components/Process.astro:28` `Un apel, și suntem pe drum.`, `sites/subcort/src/pages/index.astro:48`
   `Un spațiu pregătit, oriunde ai nevoie de el.` Choose: keep, or reduce each to the fact. Recommended: keep all four.
8. **Subcort's type ramp (12 detector hits).** Answered 2026-12-05 and built in brief 40: `big` 24 px and `small` 15 px are in `DESIGN.md`. `DESIGN.md` has no 15 px or 24 px step, and the twins draw both: 15 px
   (`0.9375rem`: `components/Footer.astro:157`, `171`, `190`; `pages/corturi.astro:266`, `index.astro:258`,
   `zona.astro:96`; `styles/global.css:245`, `410`, `482`, `531`) and 24 px (`pages/contact.astro:101`, `121`). Choose: add
   the two steps to `DESIGN.md` (no visual change), or move the CSS onto the ramp (the look moves). Recommended: add them.

## Keep list

- **K1 Facts and names:** hours, phones, prices, addresses, `BavAuto Gorj`, `Unghii by Ana`, `AXA Tractări`, `BMW AG`, ANPC,
  legal names and the demo banners (`Site demonstrativ…`, a disclosure the board drew).
- **K2 Drawn, plain copy:** every other string the twins show word for word (hero ledes, FAQ answers, process steps,
  coverage lines); auto-service's ledes left it on 2026-12-02 (brief 27). Includes the honest hedges `probabil o rezolvăm` and `orientativ`.
- **K3 Typography that is correct:** `„BMW”`, `„Încarcă harta”` (Romanian quotes), `EU–US` and `nr. 28–30` (number ranges), the
  legal pages' numbered clauses, `·` in page titles (`Contact · BavAuto Gorj`), the capital wordmark `SUBCORT`
  (`Nav.astro:24`, drawn), the prefilled `Bună ziua!` greetings.
- **K4 Plain labels:** `Sună acum`, `Încarcă harta`, `Deschide meniul`, tavi's `Take apart`, `Wind`, `Pause`; tavi's
  chapter prose (sourced figures, no tell found); the bots' menu words (`SERVICII`, `PRETURI`), which `detectIntent` matches.

## Found while reading

No pattern fits these, so they are outside the counts and the todo.
- Numbers typed twice: `sites/auto-service/src/pages/servicii.astro:35` `Nouă lucrări` (the same file counts
  `services.length` at `:28`); `sites/auto-service/src/components/Hero.astro:13` `Trei oameni` (`site.stats.family` is a
  setting); `Garanție 12 luni` (`TrustBand.astro:5`) against `minim 2 ani` in `faq.ts:17`.
- Subcort: `pages/index.astro:79` `8‒20 m`, `:83`, `:87` and `corturi.astro:40` repeat `tents.ts`; `HeroScene.astro:23` says
  `15 × 10 m`, `tents.ts:18` `10 × 15 m`. Tractari: `Footer.astro:4` `const year = 2026`; `site.ts:17` `responseMinutes: 30`
  is read by nothing while `Services.astro:17` says `în câteva minute`.
- Saloon bots type the hours and prices (`messages.ts:70-72`, `:95-97`; `replies.ts:14-22`); the site's `site.local.ts`
  can change them.
- Tavi: the footer's `[Tavi’s line, in his own words]` is the open todo `tavi-own-line.md`. Saloon: `Testimonials.astro:19` draws a rating with `ph:quotes` (added in 5c627f6); dormant, `testimonials.ts` is empty.

## What the pass would do

- **Files.** 18: auto-service `content/site.ts`, `pages/contact.astro`, `pages/servicii.astro`, `Nav.astro`, `Footer.astro`,
  `LegalLayout.astro`; saloon `content/site.ts`, `content/faq.ts`, `Testimonials.astro`; the bots' `messages.ts` and
  `replies.ts`; subcort `zona.astro`, `pages/index.astro`, `Nav.astro`, `LegalLayout.astro`; tractari `Base.astro`,
  `content/site.ts`; tavi `pages/index.astro`. Owner calls add `Faq.astro`, `About.astro`, `despre.astro`, `services.ts`,
  `Sterilization.astro`, `presets.ts` and subcort's `DESIGN.md`.
- **What moves with a string.** No e2e spec asserts any changed string (the specs match `Deschide meniul`, `Deschis acum`,
  hours in `L‒V` form, tavi's headings). The bots' tests match `/nu îți mai trimitem mesaje/i`
  (`whatsapp.test.ts:145`, kept), `/Manichiură/`, `/lei/`, `/Târgu-Jiu/` (`:186-188`, kept) and `/serviciu|program|disponibilitate/i`
  (`:170`, kept by `Bine, hai să stabilim programarea.`). The saloon's hours label and range feed only `hoursTable`
  (the JSON-LD reads `opens` and `closes`).
- **Deploy.** Each site: `node cli.ts saloon deploy`, `auto-service deploy`, `subcort deploy`, `tractari deploy`, `tavi deploy`,
  from the vps-deploy checkout, after the owner's go. The bots are scaffold code with mock senders and deploy nowhere.
- **Size.** Sonnet. Two commits: the 37 mechanical rows, then the owner calls the owner accepts. Checks: `npm run check`
  once after the last change; no screenshots needed, since only text and one icon change.

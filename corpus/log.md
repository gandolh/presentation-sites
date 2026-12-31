# Log

## [2026-09-27] audit | improvements sweep — 11 briefs

Read-only survey of the whole repo (the five sites, `@sites/kit`, the docs-sites,
`marketing/bots`, root config; churchix only for health, since it keeps its own
17-item backlog). Lenses: correctness, security, performance, DX/docs,
dependencies, accessibility. Everything was checked against the running code:
all five sites built at their sub-path, `astro check` on each, churchix typecheck
+ build (10 pages), 66 bots tests, `npm audit` in both workspaces, corpus lint.

**24 raw findings → 11 briefs** (two pairs merged because each pair has one
cause and one fix). Dropped as not real, by design, or linter-owned:
- the removed production-data guard (removed by request);
- design-study's `noindex` and missing OG tags (deliberate for a study);
- subcort's menu, which is a disclosure rather than a modal, so it needs no initial focus move;
- a UTF-8 chunk-split theory in the webhook (Meta escapes non-ASCII);
- Phosphor's deprecated `List`/`X` names;
- a non-constant-time verify-token compare (the token is low value);
- two style nits.

Headline: the root `<site>:build` scripts have exited 1 since the docs-sites
landed (`-w sites/<x>` now selects the nested docs-site too). Every `og:image` is
relative, and two are SVG. `astro` 7.2.4 carries a new critical advisory.

Ranked **Now:** 01–08. **Next:** 09 (needs an origin decision), 10, 11. See
[`wiki/status.md`](wiki/status.md) for the one-line list.

**Watch** — named, not spec'd:
- The docs-site scaffolding is copied six times (`build-diagrams.mjs`,
  `Diagram.astro`, `content.config.ts`, `tsconfig.json` and `.gitignore` are
  byte-identical, and `sync-corpus.mjs` differs only in data). One copy sits in
  churchix, outside the workspace, so sharing it needs a decision.
- The mobile-menu focus-trap logic is duplicated across three React islands.
- Nothing stops placeholder CUI or phone values reaching a production build.
  Revisit at real launch.

## [2026-08-23] design | auto-service reworked — *Bordcomputer*, the site as the car's cluster

The owner was happy with the business idea and unhappy with the UI/UX. Three
complaints, all correct and all one root cause: "flat and lifeless", "doesn't
feel like a BMW place", "too much text, too little to look at". The old site was
thin — hero, four trust items, one 2x2 wall of paragraphs, footer — so the
design had nothing to look at and fell back on prose. He also confirmed there is
**no photography and none coming**, which meant the gap could only be closed by
making the interface itself worth looking at.

Ran the direction round with four **coded** comps rather than descriptions
(no image generation on this machine, and a coded comp is the build anyway):
Bordcomputer (the instrument cluster), Katalog (ETK exploded parts plate),
Terminal de diagnoză (green-phosphor diagnostic transcript), and the category
standard played straight. The roll assigned Bordcomputer; the owner kept it.

Why it holds: the page *is* the binnacle at night. Near-black graphite bezel,
steel wells stepping up out of it, silver-white printed legends, and **one amber
illumination that lights only what is live** — the call, the focused field, the
active step. The M tri-color survives as LED segment coding in canonical order,
never as decoration, so the brand commitment is kept without the old blue. One
brushed-aluminium trim panel is the single light material and carries the
conversion moment. Three check-control chips let a panicked owner tap his own
symptom straight into a pre-filled WhatsApp message, which is a real UX gain
over a paragraph.

The no-photography constraint became the system: `Gauge.astro` draws the
instrument as server-rendered SVG, `BayScene.astro` is an authored line
elevation of the workshop labelled in-page as a drawing, and `Icon.astro` is one
closed 1.75-stroke pictogram set that is the site's only iconography. The photo
gallery was **deleted** rather than filled with stock, and the empty
testimonials component went with it. `images.ts` stays as a dormant seam.

Motion is one authored moment: the **ignition sweep** (anime.js v4) — needles
sweep the full scale and settle on load, the way a cluster does at position II.
Everything is legible before JS; the sweep is suppressed under reduced-motion.

Two finish-review rounds. The first found eight material fixes (amber used as
decoration, a flat fill standing in for the trim material, green surfaces, a
hero-metric stat trio, the dial missing on mobile); the second caught that my
own fix for dial scale had broken the headline onto four lines and pushed the
proof band out of the first viewport — fixed by taking the dial's scale from
column overhang instead of from the copy. Final disposition: ship. DESIGN.md was
rewritten from the built world and the design detector went 89 findings -> 0.

## [2026-08-23] design | subcort reworked again — *Montaj*, the site as a drawing set

The *scoarța* rework shipped earlier the same day was rejected by the owner as
"too traditional" — a fair read: the rug reference carries heritage whether or
not the grammar is used structurally. Re-rolled the direction round (round 2 of
re-rolls), which eliminated every candidate shown so far, and derived a fresh
grounded list from contemporary angles.

Four were built as **rendered comps** rather than described, at the owner's
request, all drawing the *same* 15 × 10 m marquee so the comparison was fair:
A Tensiune (engineered wireframe, signal-orange load paths), B Semnal (Swiss
transit signage — the roll's assignment), C Montaj (exploded axonometric
assembly drawing), D Volum (architecture-studio minimalism). The owner picked
**C**.

Why it holds: Subcort's product is not a tent, it is an *erection* — somebody
arrives, puts a structure up to plan, and takes it away. The artifact that
already exists for that work is a drawing. So the site is the drawing set:
numbered plates, one shared model, exploded views, dimension lines, numbered
callouts, a title block.

`src/lib/draft.ts` is the core and replaced `weave.ts`. It owns the marquee
model in metres plus the projection and annotation primitives; the WebGL hero,
the exploded plate, the scale plan and the OG card all project from it, so no
two drawings can disagree about the tent. The colour system is one semantic
rule — **the object is ink, every annotation is orange** — which also means
section numbering is finally earned: a drawing set is a numbered register.

Fonts moved Onest → **IBM Plex Sans + Mono**, mono reserved strictly for
measurement and sheet codes. The hero's authored moment is now an *assembly*:
the layers start separated exactly as the plate draws them and settle into the
structure.

Four bugs found and fixed during the pass, all written into `DESIGN.md` so they
don't recur: Euler-order rotation put the roof slopes outside the tent (panels
are now explicit corner points); the exploded plate overflowed its hand-set
viewBox (now computed from geometry); the drawing's callout numbers disagreed
with the key printed beneath it; and the comp's brighter orange measured 4.12:1,
under AA, so the signal darkened to #C2481E.

Verified across six pages, desktop and mobile: zero horizontal overflow, zero
contrast failures, reduced-motion never downloads Three.js, no-JS renders full
content, keyboard focus visible, mobile menu traps focus. Detector 0 findings,
`astro check` clean, all four sites build.

## [2026-08-23] design | subcort reworked onto the *scoarța* visual system

The owner asked for a total UI/UX rework of `subcort`, keeping the business
idea. Ran the impeccable direction round: the roll dealt "Buletin" (a
meteorological observation sheet), the owner re-rolled, and from the second hand
picked **Scoarța oltenească** — the Gorj flat-weave rug — over the roll's
"Târgul" and the erection-drawing pick.

Why it holds: a tent is a woven cloth stretched on a frame, and so is a rug, so
the reference is structural rather than decorative. The rug's anatomy is also a
page — a pale field left alone, a woven border, horizontal registers, motifs on
a grid with no curves.

Two owner constraints were pinned before building and drove everything:
**light throughout** (the previous system's dark canopy hero, footer and page
headers are gone entirely) and **structural-only motif** (the weave draws rails,
dividers, icons and data bars; never wallpaper or flourish — that restraint is
the defence against the souvenir look). Dyes are ranked, not interchangeable:
indigo structures, madder emphasises, ochre warms.

The core of the build is `src/lib/weave.ts`, a weave engine: every graphic mark
is a character-grid chart rendered to crisp SVG rects at build time. It replaced
the icon set, the dividers, the border rails, the capacity bars, the favicon and
the OG card. There is no icon library.

Stack added on the owner's call: **Three.js** for a marquee built entirely from
primitives (no downloaded model — matching the precedent `tractari` set), driven
by **anime.js** through a raising sequence, plus **Motion** for the two React
islands. Fonts moved from Bitter/Mulish to **Onest**, which is Romanian-designed
and draws the comma-below diacritics correctly.

`PRODUCT.md` kept its product truth intact — the no-CTA decision was
re-confirmed with the owner and still holds — but its two visual design
principles and the forest-green anti-reference were rewritten, since they
described the replaced world. `DESIGN.md` was replaced outright.

Dropped as dead: `src/content/gallery.ts`, the six stock gallery JPGs, the five
illustrated SVG scenes, and `scripts/gen-placeholders.mjs` (replaced by
`gen-og.mjs`, which draws the OG card in the weave grammar). The site now ships
no photography at all.

Verified in the browser across six pages, desktop and mobile: zero horizontal
overflow, zero WCAG AA contrast failures, all tap targets ≥24px, reduced-motion
lands on the finished structure, no-JS still renders full content, keyboard
focus visible from the skip link, mobile menu traps focus. The impeccable
detector reports 0 findings. Two real defects were found and fixed during the
pass — Motion silently no-ops when animating SVG geometry through props (the
scale plan never drew), and `padding-block` does not lay out on inline elements
(nav links were 18px tall). Both are written into `DESIGN.md` so they don't
recur.

## [2026-08-23] bootstrap | corpus/ created

Bootstrapped the root `corpus/` workspace while adapting the repo to
`my-personal-skills` v0.29.0: `CLAUDE.md`, `index.md`, `routing.md`, `lint.sh`,
and the wiki spine (`overview`, `architecture`, `decisions`, `status`,
`open-questions`). Scope is the monorepo layer only — the per-site docs under
`sites/saloon/docs/`, `sites/auto-service/docs/` and `churchix/docs/corpus/` were left in
their existing shape (see `wiki/open-questions.md`).

Same pass pruned dead references and unused assets: the `showcase/*` scripts,
README section and launch config left behind when that site moved out
(`93eba5d`); the unreferenced root `hero-desktop.png`; `saloon` gallery
placeholders 07-09 and `subcort`'s `hero-tall.svg` + duplicate
`images/favicon.svg` (with their generators trimmed so they stay gone); the empty
`.playwright-mcp/` directory; and `churchix/skills-lock.json`, a stale pin to a
standalone impeccable install that the plugin now ships.

## [2026-08-23] cleanup | one doc shape, "corpus" freed, config de-coupled

Deeper pass over the repo layout. Root stays flat (five project directories) —
the grouping under `sites/` was considered and declined.

**Docs.** `sites/saloon/docs/` → `sites/saloon/docs/`, `sites/auto-service/docs/` →
`sites/auto-service/docs/`, `churchix/docs/corpus/` → `churchix/docs/wiki/`. "Corpus"
now names only this workspace. Files whose names collided were renamed for their
real job: `sites/saloon/docs/DESIGN.md` → `docs/tokens.md` (a token export, not the
impeccable design doc) and `sites/auto-service/docs/PRODUCT.md` → `docs/brief.md`.
`saloon/ADR.md` moved to `sites/saloon/docs/ADR.md`. ~30 files of references rewritten;
0 dead links across 98 markdown files. Wrote READMEs for `auto-service`,
`subcort` and `tractari`, which had none.

**Image-source bug.** `build` was mock everywhere while `dev` and `preview`
defaulted to real, so `npm run saloon:build` silently shipped placeholders.
`saloon` and `auto-service` now build real by default with `build:mock` as the
escape hatch. Verified both ways in the emitted HTML.

**Config de-coupling.** The root `.gitignore` hardcoded all four site names; its
rules are now site-agnostic `**/` patterns, so adding a site needs no edit there.
`.vscode/launch.json` went from 2 sites to all 5. Added the missing
`placeholders` script to `saloon` and `auto-service`.

**Stale docs pruned.** `churchix/CLAUDE.md` still documented `npm run deploy`,
`npm run pre-deploy`, `cp .env.example .env` and `scripts/deploy.ts` — all
removed with the deploy tooling in `6d2f237`. Replaced with the current commands.

Verified: 4 Astro builds, a sub-path build, churchix typecheck + build, 66 bots
tests, corpus lint.

Recorded two decisions (one doc shape; duplication between sites accepted) in
`wiki/decisions.md`.

## [2026-08-23] restructure | sites/ + npm workspaces + @sites/kit

Moved the four presentation sites into `sites/` and made the root an
**npm-workspaces** root (`sites/*`, `packages/*`). One lockfile, one hoisted
`node_modules`, one `npm install`. `churchix/` stays outside the workspace —
verified it keeps its own lockfile and appears nowhere in the root one.

Extracted `packages/site-kit` (`@sites/kit`) from code that was byte-identical
across sites: `withBase()`, the `createImages()` mock/real pipeline, and the
`SiteOverridesOf` type. Deleted the four copies of `src/content/url.ts` and
repointed 33 imports. Each site keeps a small `images.ts` supplying its own
`hasReal` data to shared logic.

The package ships TypeScript source with no build step, so each site declares
`vite.ssr.noExternal: ["@sites/kit"]` — without it the static build tries to
require raw TS from node_modules.

Fixed a real bug the extraction exposed: `SiteOverrides` mapped arrays through
`Partial<T[]>`, widening every element to `T | undefined`. That is wrong about
runtime (the spread merge replaces arrays wholesale) and produced 3 pre-existing
`astro check` errors in saloon and subcort. Confirmed the affected files were
byte-identical to HEAD before fixing, so the errors predated this work. The
corrected type lives in the kit; all four sites now typecheck clean.

Also dropped a dead ngrok `allowedHosts` entry from tractari's Vite config, and
fixed the VSCode launch configs, which pointed at a per-site
`./node_modules/.bin/astro` that workspaces no longer create.

This **revisits two decisions** recorded earlier the same day — "sites are
self-contained, no hoisting" and "duplication between sites is accepted".
Both are rewritten in `wiki/decisions.md` with what superseded them and why;
the second now carries the bar for what may enter the shared package
(identical logic, not similar logic) and what cannot (`import.meta.glob` for
`site.local.ts`, which resolves relative to its caller).

Verified from a clean `node_modules`: `npm install`, `npm run build` (4 sites),
`astro check` on all four, 66 bots tests, churchix install + typecheck + build,
0 dead links across 99 markdown files, corpus lint.

## [2026-08-23] deps | everything to latest stable, 0 vulnerabilities

Root workspace was reporting 4 vulnerabilities (3 high), churchix 13 (8 high).
Both are now **0**, on latest stable, with pin styles preserved per entry
(`saloon` keeps carets, the other three keep exact pins, churchix keeps carets).

**Sites: Astro 6.4.2 -> 7.2.4** (plus @astrojs/react 5->6, Vite 7->8, Tailwind
4.3.3, React 19.2.8, three 0.185.1). The vulnerabilities were all Astro and its
esbuild / sharp / vite subtree.

**churchix: Astro 5.7 -> 7.2.4**, zod 3 -> 4.4.3. Two breakages, both real:

- `ViewTransitions` was renamed `ClientRouter` in Astro 5 and removed in 6.
  churchix was still on the old name. Same component, one-line rename in
  `packages/ui/src/layouts/BaseLayout.astro`.
- `packages/config/tsconfig.json` extended `../../tsconfig.base.json`. npm
  symlinks that package into `node_modules/@churchix/config`, where `../../`
  escapes to `node_modules/` instead of the churchix root. Vite 8's oxc
  transform resolves tsconfig extends chains where esbuild did not, so the
  indirection started failing `astro sync`. The package is now self-contained
  and the root `tsconfig.base.json` is a thin alias pointing back at it.

**Two versions deliberately not latest:**

- `typescript` stays on 6.0.3. `@astrojs/check@0.9.10` peers on `^5 || ^6`; TS 7
  is not supported by the Astro checker yet.
- `@types/node` tracks the declared engines floor (22.x), not 26.x. Typing
  against a newer runtime than the package claims to support would allow APIs
  missing on the minimum supported Node.

**One package held back:** `@fontsource-variable/big-shoulders-display` stays at
5.2.5. Its 5.3.0 dropped the `"./*.css"` export entry, breaking
`import ".../wght.css"`; the extensionless form resolves but TypeScript then
cannot see it as CSS. Upstream renamed the font — the maintained package is
`@fontsource-variable/big-shoulders`, and switching means changing the
font-family in tractari's `global.css`. That is a visual decision, not a
dependency bump, so it is documented in `sites/tractari/README.md` and left for
a deliberate call.

Verified from clean installs on both workspaces: `npm audit` 0/0, 4 site builds
+ churchix build (10 pages, unchanged), `astro check` clean on all five, font
output byte-for-byte unchanged per site (14/6/10/6 woff2), real-vs-mock image
switching, sub-path builds, 66 bots tests.

## [2026-08-23] design | saloon — de-templated the page rhythm

Audit-and-fix pass over `sites/saloon` (via the `redesign-existing-projects`
skill) to remove the "generated" feel. The design *system* was not the problem —
tokens, Fraunces/Manrope pairing, contrast math and reduced-motion coverage are
all deliberate. The tells were all in repetition:

- **Eight sections opened with a byte-identical stamp** (`heading-lg` +
  `gold-divider` in a `max-w-2xl` div). Headings now vary in composition —
  stacked, or split with a supporting line right-aligned on the baseline.
- **The gold divider went from 8 uses to 2**, reserved for the two warm personal
  moments (Ana's intro, the loyalty panel).
- **Two 3-up equal-card grids** (Services, Sterilization) sharing the *same*
  circular icon badge. Services is now a salon price list — rows with hairline
  rules and the price right-aligned, which is both less generic and closer to
  how a printed salon menu actually reads. Sterilization is a numbered protocol
  with a sticky heading column.
- **One vertical drumbeat** across nine sections. Added `.section--airy` /
  `.section--tight` and applied them so the page breathes unevenly.
- **Everything mounted at once.** Reveals now cascade via the `--i` index-delay
  language the mobile menu already used.

Left alone on purpose: the Romanian copy (specific and in Ana's voice, not
slop), the palette and fonts, and the FAQ accordion — the skill flags accordions
as a cliché, but it carries FAQPage JSON-LD and progressive disclosure is right
for it on mobile.

**A recorded decision was respected, not flipped.** `saloon/DESIGN.md` bans
uppercase eyebrows above section titles ("the inconsistent per-section eyebrow
scaffold was removed"). A first pass added one to Sterilization; it was removed
and the variation achieved through composition instead. DESIGN.md's
section-cadence note was updated to describe what is now true.

Verified: `astro check` clean, all 4 sites build, 6 FAQ questions still in the
JSON-LD, all 6 gallery images + alt text intact, 4 WhatsApp links and both
booking-section links still present.

## [2026-08-23] design | saloon — browser pass, two above-the-fold bugs fixed

Verified the de-templating pass in a real browser (agent-browser MCP) at
1280x577 and, via an iframe, at 390px. Reading the code had missed two genuine
defects, both about what a visitor sees before scrolling:

- **Desktop:** the uncapped `4/5` hero image rendered 670px tall, made the hero
  894px, pushed the headline 321px down and put the WhatsApp CTA at y=591 in a
  577px viewport — **below the fold**. Capped the image
  (`md:h-[27rem] lg:h-[30rem]`), tightened the padding, made the columns
  `1.05fr/0.95fr`. Hero 894 -> 672px, CTA 591 -> 488px, headline 56 -> 64px.
- **Mobile:** the image was `order-1`, so a phone opened on a wordless photo
  with no headline and no booking button. Removed the order swap — text first
  in source order. Headline now at y=191, CTA at y=392, both above a 560px fold.

Also gave the FAQ its right-hand third a job: the accordion is capped at a
readable measure, which left ~430px of orphaned void, so the "Nu ai găsit
răspunsul?" WhatsApp prompt now lives there as a sticky aside (it stacks below
the accordion on mobile).

Both hero rules are recorded in `sites/saloon/DESIGN.md` with the measurements,
alongside the section-rhythm modifiers.

Verified: `astro check` clean, all 4 sites build, accordion still opens, 6
gallery images load at both widths, no horizontal overflow at 390px.

Note for future UI work: browser verification is now expected — reading source
and built HTML would not have caught either of these.

## [2026-08-23] design | saloon — three frontend skills run over the site

Ran the three skills that had been skipped, in order. Each found things the
previous pass had not.

**web-design-guidelines** (Vercel WIG, fetched fresh). Real gaps, all fixed:
no designed `:focus-visible` (the UA outline was doing the work, while
DESIGN.md already named gold as the focus colour); the skip link sat at
`top:16px` under the 33px fixed banner, so the first thing a keyboard user hits
collided with it; no `touch-action: manipulation`; desktop nav links were 52x18
against a 24x24 minimum; hero image not marked `fetchpriority="high"`; hours and
price columns not tabular. Verified live: gold ring `2px rgb(201,169,97)`, nav
target now 52x26. Corrected one false finding of my own along the way -- the
site *does* have a skip link, my grep just missed "Sari la continut".

**design-taste-frontend.** Mode: redesign-preserve, dials 6/5/3 matched to the
existing site. Two mechanical failures were **mine, from the previous pass**:
the split-header pattern (heading left, explainer right) I had added to Services
and Gallery is banned by that skill as a decorative device that splits a
section's single message -- reverted to stacked headers; and the hero's
`md:pt-28` exceeded the `pt-24` cap. Also fixed en-dashes in rendered Romanian
copy, and replaced both `window.addEventListener("scroll")` handlers (nav state,
mobile bar) with IntersectionObserver -- a hard ban in that skill and a genuine
improvement. Verified both still behave: nav `false->true->false`, bar
`hidden->shown->hidden`.

Fraunces is explicitly banned by that skill as an LLM-default serif. Kept, with
justification: it is the committed brand in DESIGN.md and this is preserve mode.

**high-end-visual-design.** Written for greenfield agency builds, so most of it
does not apply here. Selected the one compatible vibe archetype (Editorial
Luxury) and took three things: a fixed film-grain layer at 0.035, one motion
curve site-wide replacing bare `ease-out`, and slightly heavier reveal travel.
**Declined three of its directives on the record:** eyebrow pill badges
(DESIGN.md bans eyebrows and the taste skill caps them), Ethereal Glass / OLED
black (light-only brand), and Double-Bezel glass cards (DESIGN.md: "no
glassmorphism").

Left alone: two en-dashes in `confidentialitate.astro` (the EU-US DPF name and
the ANPC address range). Legal copy does not change without the owner saying so.
Also flagged but not changed: 8 components hand-roll SVG icon paths, which the
taste skill bans. Pulling a React icon library into `.astro` components would be
worse than the thing it fixes; raising it rather than "fixing" it.

All three skills' rules that now bind this site are written into
`sites/saloon/DESIGN.md` (Interaction & Motion, Texture, Punctuation), including
a correction: an earlier entry there described split headers as an approved
variation, which is no longer true.

Verified: `astro check` clean, all 4 sites build, nav + mobile-bar observers
behave, gallery loads at both widths, CTA still hit-testable through the grain.

## [2026-08-23] design | saloon — icons moved to one Phosphor family

Replaced every hand-rolled SVG icon path in saloon (8 components, 16 glyphs)
with Phosphor, after the taste skill flagged hand-rolled icons and the owner
cleared adding a library.

`astro-icon` + `@iconify-json/ph` for the `.astro` components: the SVG is
inlined at build, so there is no runtime and no sprite request. The one React
island (`MobileMenu.tsx`) uses `@phosphor-icons/react` named imports at
`weight="light"`, keeping the same family; the island bundle is 6.8 KB, so the
imports tree-shook as intended.

This also fixed the underlying defect the icons were hiding: stroke widths had
drifted to 1.5, 1.6 and 2.0 across components. One family, one weight.

Verified in the browser: all 16 icons inline into the HTML, 15 paint on desktop
and the 16th is correctly `md:hidden` (the mobile bar), the mobile menu still
opens, its X renders, and Escape still closes it with the focus trap intact.
`astro check` clean, all 4 sites build, 0 vulnerabilities after the install.

Corpus updated alongside: the decision and its measured cost in
`wiki/decisions.md`, the icon stack in `wiki/architecture.md`, saloon's row in
`wiki/status.md`, and the iconography rule in `sites/saloon/DESIGN.md`.

## 2026-10-01 — corpus and README caught up with the docs-sites and design-study

The monorepo docs had stopped tracking the repo after `design-study` (2026-08-23)
and the per-site Starlight docs-sites (`eda07a0`). `overview.md` no longer claims
"no dependency hoisting" (the workspaces decision replaced that) and has a
`design-study` row; `architecture.md` lists the `sites/*/docs-site` glob, explains
name-based workspace selection, and gains a **Docs sites** section;
`status.md` mentions both; the README documents `npm run <site>:docs` and adds a
docs-site step to "Adding a new site"; `decisions.md` records why the docs-sites
live inside their site. Every rendered docs page's banner now names its real
source, `sites/<site>/<src>`, instead of a `corpus/` that is not its source.
Checked while writing: no site's docs-site has a diagram yet, so the committed
`public/diagrams/` HTML is a mechanism, not content.


## 2026-10-02 — page heads carry absolute URLs, and every site has a PNG social card

Briefs 09 and 10, the last two from the 2026-09-27 audit. The canonical origin
is now where vps-deploy serves the sites, `/<site>/`: each
config sets `site: PUBLIC_SITE ?? "https://example.com"`, and the kit's new
`absoluteUrl()` builds every crawler-facing URL. The agent took the brief's
recommendation without asking the owner; the decision is in `decisions.md` and
can be revisited. The canonical path now defaults to the rendered page, so the
legal pages stop claiming the home page. saloon, subcort and tractari ship
1200×630 PNG cards rendered from HTML in their own faces (19 / 26 / 112 KB). The
SVG cards are gone.

## 2026-10-06 — both open questions answered

churchix gets a corpus of its own: brief 12 moves its wiki and its 17 numbered
work items into `churchix/corpus/`, sorting each item into todo, done or
superseded against the code. saloon and auto-service keep their checklists.
subcort and tractari stay in the repo and stay deployed. Both recorded in
decisions.md; open-questions.md is empty.

## [2026-10-07] done | Brief 12: churchix runs its own corpus

churchix's wiki and its 17 numbered work items moved into `churchix/corpus/`
(`67ace22`), with this corpus as the model, and churchix's lint passes. Checked
against the code, 15 items are done, 07 is superseded by the 2026-06-18 redesign,
and 17 (the audit follow-ups) is still open. The dependency table went to
churchix's `wiki/status.md`, the conventions to `wiki/conventions.md`, and the
swarm plan and the 2026-05-30 UI audit to churchix's log. The churchix docs site
builds from the new paths. This corpus, the README and `routing.md` now point at
`churchix/corpus/` instead of `churchix/docs/wiki/`, and `decisions.md` notes that
"corpus" now names two workspaces. The ADRs keep two dead links, since the brief
barred touching them.

## [2026-10-07] cleanup | saloon's old todo lists deleted

The owner judged them outdated. Gone: `docs/todo/ROADMAP.md` and `TODO.md`,
`marketing/ads/todo.md` (the ad plan), and the five `marketing/bots/<bot>/todo.md`
plans written before the bots were built. Every pointer to them was removed:
the bots' "Plan:" header comments, `COMPLIANCE.md` (a bot's API is now looked up
in `marketing/README.md`), `SCAFFOLD_PLAN.md`, `MARKETING.md`, the saloon README
tree, and `wiki/status.md`. `marketing/README.md` lost its "plan-only, no code
yet" opening and now maps the real `src/` layout. `docs/STATUS.md` keeps its
"what's left" summary, which still matches the code (the `TODO(impl)` markers
and the mock contact and CUI data in `site.ts`), minus the roadmap's B1–B5 step
codes. Bots: `npm run check`, 70 tests pass.

## [2026-10-09] brief | Brief 13 filed: tractari hero reads "sauMehedinți"

Found during the README refresh; nothing fixed. `Hero.astro:39-40` ends a line with "sau" and starts the
next with `{site.counties.at(-1)}`, and Astro drops the break between them, so the live page shows the
words run together (also in the current `dist/`). The fix needs a tractari redeploy, which the owner
runs from the deploy repo.

## [2026-10-18] brief | Brief 14 filed: the five sites' docs sites move from Starlight to Docusaurus

The owner's call (2026-10-18), one brief in every repo with a docs site; churchix has its own (its brief 18). The marketing sites stay Astro. Building each site's docs through Docusaurus found 13 links to source files that are dead on the live sites today. The old sync leaves `src/...` links relative; 14 sends them to GitHub. It also declares `sharp` in `sites/subcort`, whose `gen-og.mjs` relied on the docs-sites' copy. The deploy waits on vps-deploy brief 11.

## [2026-10-19] done | Brief 13: the space before a wrapped expression stays

`afc6898`. Astro drops a line break that sits between text and an expression opening the next line. The tractari hero lede now keeps "sau {last county}" on one line and reads "Olt sau Mehedinți?". A sweep of every `.astro` and `.tsx` file found the same wrap on the saloon and auto-service terms pages ("aparține" run into the business name), fixed the same way. Copy unchanged; `astro check` and the three builds pass. Live after the owner redeploys tractari, saloon and auto-service.

## [2026-10-19] done | Brief 14: the five docs sites run on Docusaurus

One commit per site (`22194b7`, `aa1dbc3`, `fe3639c`, `17abb94`, `f17663d`) and one for the mentions (`9dfb1aa`). Docusaurus 3.10.2 on React 19.2.8, one copy across the workspace. Every published URL is kept, plus `/search/`, and the dark sites lost their do-nothing toggle. The sync resolves links against the source file, so the 13 dead links to source files now open on GitHub, and a broken link fails the build. subcort declares the `sharp` its `gen-og.mjs` uses. Three gotchas the skill's guide does not list: `readme.md` is served at its folder's URL unless it has a `slug:`, `:::note[Title]` is not rendered in a `.md` page, and `@docusaurus/tsconfig`'s `baseUrl` fails TypeScript 6. The details are in the brief's outcome. The deploy waits on vps-deploy brief 11.

## [2026-10-23] todo | Brief 15 filed: Base UI for the phone menus

The owner asked for Base UI in the projects that still hand-build their
widgets. Brief 15 moves the four
sites' `MobileMenu` islands to Base UI `Dialog` and records the JS cost; the
`.astro` widgets stay zero-JS. churchix has its own brief 19.

## [2026-10-23] done | Brief 15: the phone menus on Base UI

Brief 15 is built. The four
`MobileMenu` islands are Base UI `Dialog`s, and the hand-written traps, Esc
handlers and scroll locks are gone. subcort keeps Motion, through the popup's
`render` and a `keepMounted` portal, and portals into its header, whose
`backdrop-filter` places the panel. The other three portal to `<body>`, which
stops tractari's demo banner and auto-service's call dock showing over the
open menu. The cost is about +20 kB gzip a site. The decision and the size
table are in [decisions-ui.md](wiki/decisions-ui.md), split out of
`decisions.md`, which was at its line limit.

## [2026-10-31] maintenance | README and images checked; still current

A README refresh pass with the readme-docs standard. The README already met it, every relative link resolves, and its status matches [status.md](wiki/status.md). The six images are desktop home pages at 1440×720; the site changes since they were taken on 2026-10-09 are the phone menus on Base UI and the docs sites' move to Docusaurus, neither of which they show, so none was retaken. Checked: `npm install` at the root and `npm run tractari:dev` answering on port 4321.

## [2026-11-02] maintenance | Briefs reset

Part of an estate-wide reset. The fifteen briefs in `briefs/done/` are folded
into the wiki and deleted, and churchix's nineteen with them (its own log has
the entry); brief numbering restarts at 01 in both corpora. The old briefs
read like the grilling that fed the first corpus. The last commit that held
them is `79a267e`: read one with
`git show 79a267e:corpus/briefs/done/10-raster-social-cards.md`. Brief numbers
in the entries above refer to that set.

New page: [site-patterns.md](wiki/site-patterns.md), the as-built patterns the
audit fixes left across the sites (social cards, opening hours, the phone
menus, the WebGL hero pause, carousel keys, the bots body cap, dependency
hygiene). [architecture.md](wiki/architecture.md) gained the Docusaurus
gotchas. [status.md](wiki/status.md) dropped its brief list for a dated line
per area.


## [2026-11-09] todo | Brief 01: Hallmark against taste-skill 2.5 on one site

From the owner's review of popular design skills: nutlope/hallmark and
leonxlnx/taste-skill 2.5.1 both target small-business websites, which is
this repo's work. The brief is a bake-off on the auto-service home page,
built in `design-study/` and never in the live site. The owner judges, and
the winner becomes the company-site skill in the owner's library. It waits
on the owner's grilling on 2026-11-10. See the
[brief](briefs/superseded/01-hallmark-against-taste-skill-on-one-site.md).


## [2026-11-10] brief | Briefs 02-08: the pin, the harness, Base UI with the theme switch, four redesigns

Written from the owner's three calls of 2026-11-09 (Base UI 1.9.0 pinned, Tailwind, conventions enforced) and the grilling of 2026-11-10.

- [02](briefs/done/02-pin-base-ui-exactly.md): saloon's `^1.9.0` becomes `1.9.0`. Three sites already pin; the lockfile resolves 1.9.0.
- [03](briefs/done/03-the-house-style-and-the-quality-harness.md): Prettier with `prettier-plugin-astro` (about 3,790 changed lines of 30,147 at width 120, 188 of 274 files), `astro check` per site (0 errors, 8.5 to 14.6 s each), ESLint with the Astro plugin (50 s typed, because `astro-eslint-parser` has no `projectService`), the tsconfig flags, `check`, `check:fast`, `.claude/rules/`, a root `CLAUDE.md`.
- [04](briefs/done/04-base-ui-by-the-conventions.md): the four phone menus on the swipeable `Drawer` (Q40), wrappers under `ui/`, and the Light / Dark / System switch (Q18). No Tailwind brief: the sites are on Tailwind v4 already.
- [05](briefs/done/05-auto-service-redesign-with-hallmark-on-the-estate-board.md), [06](briefs/done/06-saloon-redesign-with-hallmark-on-the-estate-board.md), [07](briefs/done/07-subcort-redesign-with-hallmark-on-the-estate-board.md), [08](briefs/done/08-tractari-redesign-with-hallmark-on-the-estate-board.md): a Hallmark redesign per site, on the estate board (Q39). 05 holds the shared steps.

Brief 01, the Hallmark against taste-skill bake-off, moved to `briefs/superseded/` under the same answer to Q39; its links in this log and in [status.md](wiki/status.md) now point there. `design-study` gets no redesign brief (it is a study), and the repo has no server, so no server brief. Churchix's briefs are in its own corpus.

## [2026-11-10] brief | Briefs 04-08: no theme switch on the client sites

The owner answered Q18 for the client sites: the Light / Dark / System switch goes in the apps only, and
auto-service, saloon, subcort and tractari each keep the one look designed for each. Brief 04 is renamed
[Base UI by the conventions](briefs/done/04-base-ui-by-the-conventions.md) and loses the switch, its stopgap
palette, its stored key, its cookie-page sentence and its acceptance; the phone menus on `Drawer` (Q40) and the
rest stay. The owner questions about dark-first and "never dark" are settled and removed. Briefs 05-08 add no
switch: saloon and subcort stay light, auto-service and tractari stay dark. Brief 03 already vendors
`house-style` (Q6) at width 120.

## [2026-11-10] brief | 02 Pin Base UI exactly in saloon

`sites/saloon/package.json` now pins `@base-ui/react` at `1.9.0` (was `^1.9.0`); the lockfile range followed. No
installed version moved. Saloon's build passes.

## [2026-11-11] brief | 03 The house style and the quality harness, with Astro

house-style 1.1.0 vendored in `vendor/house-style/`, with its tools pinned at the root and `.npmrc` saving exact
versions. Prettier at width 120 with `prettier-plugin-astro`, one reformat commit (`c1f4892`, 129 of 170 files),
skipped by `.git-blame-ignore-revs`. ESLint: `houseStyle()` plus `eslint-plugin-astro`, and the house shapes and
typed rules applied to `.astro` files (`project: true`). The four live sites take `erasableSyntaxOnly` and
`noImplicitOverride`, saloon and auto-service `noUncheckedIndexedAccess`; every site's `typecheck` is `astro
check`. `npm run check` (60.7 s), `check:fast` (8-11.5 s with one changed file), `check:conventions` (knip,
dependency-cruiser, `check-base-ui --warn-only`, `check-structure`). A root `CLAUDE.md` and
`.claude/rules/sites.md`; corpus/CLAUDE.md hands its repo-wide sections to the root.

Step 1's measurements: `exactOptionalPropertyTypes` 0 errors in all four live sites; `noUncheckedIndexedAccess`
subcort 86, tractari 5; lint 27.9 s, of which the bots take 2.7 s, so they stay in the root lint; the
`@vitest/eslint-plugin` pin stays because the house config imports it. Lint went from 26 errors to 0; seven
warnings stay (six `!` in the bots' tests, one `process.env` read in the bots). The bots' `TODO(impl)` comments
became `// Live wiring:` notes, listed in [saloon-bots-live-wiring.md](todos/blocked/saloon-bots-live-wiring.md). The
reformat's compare (esbuild over 101 files, the five sites built before and after) and every count are in the
[brief's outcome](briefs/done/03-the-house-style-and-the-quality-harness.md); the decisions are on
[decisions-house-style.md](wiki/decisions-house-style.md). Waits on a deploy of the five sites. Questions on the
board: format design-study too, drop the unused `gsap`, turn on `exactOptionalPropertyTypes`.

## [2026-11-12] brief | 04 Base UI by the conventions

The four phone menus moved from `Dialog` to a swipeable `Drawer` (Q40) through a per-site `src/components/ui/Drawer.tsx`.
The `.mobile-menu*` rules (saloon, auto-service, tractari) and subcort's `.menu-btn*` and `.menu-panel*` are gone from
`global.css`; their motion is utilities on the parts (`data-starting-style:`, the swipe variable, `motion-safe:`),
and `motion` left the menu. `check-base-ui` went from 4 errors (rule 3) and 1 warning (rule 9) to 0 and is strict in
`check:conventions`. A Playwright spec (`npm run test:e2e`, 4 projects, touch emulation) covers Esc, X, tap outside,
swipe up, a link, focus back to the button and no horizontal scroll at 390; the full-screen panels have no outside to
tap. Before and after screenshots (1280 and 390, closed and open) match pixel for pixel except the X icon in saloon and
auto-service (about 110 px, antialiasing). Waits on a deploy of the four sites. Details in the
[brief's outcome](briefs/done/04-base-ui-by-the-conventions.md).

## [2026-11-13] approval | 05 auto-service redesign, "The job card"

The owner approved the auto-service redesign direction "The job card" (runner-up "Bordcomputer, serviced") on the estate
redesign board, with every question on the board standing as proposed: the quote form leaves `PRODUCT.md`, all nine
service descriptions stay on home, and the Bordcomputer world is replaced. The build follows, one commit for the tokens
and one per screen.

## [2026-11-13] brief | 05 auto-service redesign, "The job card"

Built from the approved board: tokens and Encode Sans Variable, then home, servicii, contact, despre and the legal layout, one
commit each, then the shared Floor checks (the root `e2e/`: contrast over the built pages, focus ring, reduced motion, 390
overflow, taking the site from the Playwright project, for saloon, subcort, tractari and churchix to reuse) and the docs.
`DESIGN.md` is rewritten from what shipped, the Bordcomputer calls are recorded as changed in `wiki/decisions-ui.md`, and
`PRODUCT.md` drops the quote form. At 1280 the pages differ from the comps by 0.07-0.08% of pixels. Waits on `node cli.ts
auto-service deploy`. Details in the [brief's outcome](briefs/done/05-auto-service-redesign-with-hallmark-on-the-estate-board.md).

## [2026-11-13] approval | 06 saloon redesign, "Menu beside the work"

The owner approved the saloon redesign direction "Menu beside the work" (runner-up "Daylight studio") on the estate
redesign board, with every question on the board standing as proposed: the phone booking bar is docked from the first
paint with a round call button, the direction is B, and the facts pair (`3+ ani de experiență`, `1 la 1`) stays hidden
until the real number is set. The build follows, one commit for the tokens and one per screen.

## [2026-11-13] brief | 06 saloon redesign, "Menu beside the work"

Built from the approved board: tokens (the one light `@theme`, Fraunces and Manrope pinned at 5.3.0), then the home page
(the Services menu card moved into the hero, the docked phone bar, bands and raised cards, the notice in flow) and the
legal layout, one commit each, plus `e2e/saloon.spec.ts` (first screens, dock, clip check) and the shared Floor checks
from the root `e2e/` (whose focus spec now reads the outermost 2 px shadow and skips iframes). `DESIGN.md` and
`docs/tokens.md` are rewritten from what shipped, and the four reopened lines are recorded as changed in
`wiki/decisions-ui.md`. Waits on `node cli.ts saloon deploy`. Details in the
[brief's outcome](briefs/done/06-saloon-redesign-with-hallmark-on-the-estate-board.md).

## [2026-11-13] approval | 07 subcort redesign, "On your ground"

The owner approved the subcort redesign direction "On your ground" (runner-up "Montaj, mounted") on the estate redesign
board, with every question on the board standing as proposed: the direction is B and reopens the near-white sheet, the
language face and the plate-head spine, the hero keeps `Vezi dimensiunile și dotările` as a neutral link-button, and the
hero keeps both lede sentences word for word. The build follows, one commit for the tokens and one per screen.

## [2026-11-13] brief | 07 subcort redesign, "On your ground"

Built from the approved board: tokens (the sage ground and field with its 32 px grid, paper cards, Commissioner pinned at 5.3.0),
then home, corturi, servicii, zona, contact and the legal layout, one commit each, the OG card regenerated, and
`e2e/subcort.spec.ts` (first screens, the hero's still frame and off-screen pause, the size picker, clip, column and gap
checks) beside the shared Floor checks. `DESIGN.md` is rewritten from what shipped, `PRODUCT.md` principle 5 changed, and the
reopened lines are recorded as changed in `wiki/decisions-ui.md`. The hero tent's motion is unchanged. At 1280 the pages differ
from the comps by 0.19-0.39% of pixels. Waits on `node cli.ts subcort deploy`. Details in the
[brief's outcome](briefs/done/07-subcort-redesign-with-hallmark-on-the-estate-board.md).


## [2026-11-13] approval | 08 tractari redesign, "Lines first"

The owner approved the tractari redesign direction "Lines first" (runner-up "Night road, lit") on the estate redesign board,
with every question on the board standing as proposed: the hero is type on the ground with the board of three named lines,
the 3D scene moves to Cum funcționează as its plate, the road spine goes, the call takes near-black ink, `responseMinutes`
stays out of the page and the page has nine `tel:` links. The build follows, one commit for the tokens and one per section.

## [2026-11-13] brief | 08 tractari redesign, "Lines first"

Built from the approved board: tokens, then hero with the board and the call dock (one observer on the dispatcher's plate
drives the header call and the dock), servicii, acoperire, cum funcționează (the 3D scene as a plate) and the footer, one
commit each; `gsap` and the road spine are gone, near-black ink sits on every orange. `e2e/tractari.spec.ts` (first screens,
one orange call per frame, the dock with and without script, the plate's call with the scene blocked, the scene's pause,
no phone number wraps, clip and gap checks) runs beside the shared Floor checks. `DESIGN.md` is rewritten from what shipped,
`PRODUCT.md`'s structural move changed and the reopened lines are recorded as changed in `wiki/decisions-ui.md`. At 1280 the
page differs from the twin by 0.47% of pixels. Waits on `node cli.ts tractari deploy`. Details in the
[brief's outcome](briefs/done/08-tractari-redesign-with-hallmark-on-the-estate-board.md).

## [2026-11-20] maintenance | The redesigns' board pages copied into the repo

The estate redesign board is a private canvas, so `design/estate-redesign/` now holds a copy of each site's page on it and the build behind it, one folder per site (auto-service, saloon, subcort, tractari, churchix): the directions, the judges' and the controller's rulings, the critique, the token hand-off, the board's notes, the owner's decisions, the proposed screens as HTML with renders, and today's shots from before the redesign. They are the design record of briefs 05-08 and churchix brief 05, which built them. Prettier skips the folder.

## [2026-11-24] plan | Tavi Ceasornicaru: the approved sketch, the decisions and briefs 09-20

The owner approved direction A, "The workshop explained", of the Tavi Ceasornicaru sketch: an interactive wristwatch
movement on warm paper, wound, slowed down and taken apart over seven chapters, for a friend who mends wristwatches.
The sketch, the three.js prototype, the direction, the critique, the renders and the generator are copied into
`design/tavi/` (commit `02c3a96`; its README says which file wins). The calls are on the new
[wiki/decisions-tavi.md](wiki/decisions-tavi.md): English and light only (the first English site here), drawn not
photographed, no contact yet; Astro with Base UI controls and vanilla three.js 0.187.0 in one island; one part table
with two renderers; the fallback ladder with the 3D in chapter 5 and the hero left as the drawing; no docs site in
v1; and the owner's defaults (a quiet repair line, the generic 21,600 vph train, Tavi's line as a placeholder, small
seconds over the fourth wheel). Twelve briefs, 09 to 20, build it one at a time, with a design-critic pass after 11 and
after 17. Tavi's own line is an owner todo ([todos/tavi-own-line.md](todos/tavi-own-line.md)). The deploy needs a
`tavi` stack in vps-deploy, filed there separately. Until brief 09's first step adds `design/` to ESLint's and knip's
ignores, `npm run check` fails on the copied generator.

## [2026-11-24] brief | 09 tavi, the workspace, the page shell and the checks

`design/` is out of ESLint and knip, which turned `npm run check` green again (its own commit). Then `sites/tavi`
(package `tavi-ceasornicaru`) on the repo's pins, with Newsreader and Plex Mono from Fontsource and the origin from
`PUBLIC_SITE` (fallback `https://example.com`); the wiring into every check and port 4705 for Playwright; one
stylesheet with every token of the approved sketch (the part colours as `--color-part-*`, emitted static for the 3D
island; spacing stays `--space-*`, since Tailwind 4 would size `max-w-*` from `--spacing-*`); the layout and its head
script (`js`, `data-playing`); `src/lib/playback.ts`; the header with seven chapter links, the global Pause and the
Chapters drawer below 64rem, mounted in the header as subcort's is; the chapter sections with their ids and heads;
`DESIGN.md`, `PRODUCT.md` and `README.md`; and `e2e/tavi.spec.ts`. The phone menu spec's map now names each menu's
island, button, title and X. The root `CLAUDE.md` and the sites rules carry tavi's English exception. Not deployed:
vps-deploy has no `tavi` stack yet. Details in the
[brief's outcome](briefs/done/09-tavi-the-workspace-the-shell-and-the-checks.md).

## [2026-11-24] decision | The owner's answers on Tavi: 3D in the hero, a docs site later, invented people and real watches

The owner confirmed the three defaults (quiet repair line, the generic 21,600 vph train, the placeholder for Tavi's
line) and small seconds at 8 o'clock. Revised: the 3D movement lives in the hero too (briefs 11 and 16 updated), a
docs site comes later (brief 21), and copy may invent anything about Tavi but must use real, checked facts for every
mechanism, brand, part name and ratio (decisions-tavi.md, Copy; briefs 13-18 updated, brief 18's review step
dropped). See [wiki/decisions-tavi.md](wiki/decisions-tavi.md).

## [2026-11-24] brief | 10 tavi, the part table, the drawing at build time and the hero poster

The movement is one part table in `sites/tavi/src/movement/`: `parts.ts` holds the sketch's 21,600 vph train as a
spec and each part's metal, prose shade, layer, lift window and label anchor; `calibre.ts` derives every position
from the meshing rules; `clock.ts` ports the prototype's `stateAt(t)` with the amplitude as a parameter. `node:test`
checks the meshes, the modules, 4,320:1, the escape wheel at 72 and 360 degrees, 21,600 beats an hour and the fork's
bankings (`npm run tavi:test`, the last step of `npm run check`). The design record's SVG generator is ported to
`src/movement/svg/` (hero, whole and chapter poses), string-identical to it, and `Movement.astro` draws it at build
time. The hero shows the drawing ticking in CSS at the sketch's size: 0 differing pixels against the sketch at
1280 x 800. Not deployed: vps-deploy has no `tavi` stack yet. Details in the
[brief's outcome](briefs/done/10-tavi-the-part-table-and-the-drawing-at-build-time.md).

## [2026-11-24] brief | 11 tavi, the hero, the contents band and the footer

The first screen, the map of the chapters and the footer, as the sketch draws them. The hero holds the head "Six
beats every second", the lede, the one blue button to chapter 1 and the drawing in one sized box, `.hero-stage`,
which brief 16's 3D island fills without moving the page. The contents band is a labelled `<nav>` of seven numbered
links on paper-2: seven across on a desktop, two columns on a phone (357 px tall at 390), chapter 7 to the footer.
Its class is `.contents-band` because Tailwind's own `contents` utility erased a `.contents` band. The footer keeps
the repair line and Tavi's line as a dashed placeholder, with no contact line; nothing on the first screen says
repair. No JavaScript added. Sloplint 0 FAIL (3 REFLEX kept, as the sketch did); the shots match the sketch's
renders at 1280 x 800 and 390 x 844, differences listed in the outcome. Built in one commit, `44f7a7f`, which the
2026-11-24 rollout deployed. A design-critic pass follows. Details in the
[brief's outcome](briefs/done/11-tavi-hero-contents-band-and-footer.md).

## [2026-11-24] brief | 12 tavi, the chapter engine, on chapter 1's steps

First, the design-critic's fixes after brief 11: the header's Pause keeps its width when it turns into Play (both
labels in one grid cell), and the contents band's lines are balanced; the footer wordmark's nit was measured and left.
Then the chapter engine: a figure's state lives on its element (`lib/figure.ts`: `data-step`, `--e`, `data-focus`,
`--slow`, one event), a plain module script runs the steps at the reading line, the part names (focus by subtraction)
and the current-chapter mark (`lib/chapters.ts`), and each figure's tray is a React island with a Base UI Toggle Pause
on the page's play state and a RadioGroup Speed. Chapter 1 runs on it with the sketch's four steps and the opened
barrel. Steps are 46svh on a desktop; the one-column layout (figure at 30% of the screen, a lower reading line)
starts at 64rem. `tavi.spec.ts` checks the scroll, focus, current mark, both Pauses, speed, keyboard, reduced motion
and no scripting; 61 passed. Not pushed. Details in the
[brief's outcome](briefs/done/12-tavi-the-chapter-engine-on-chapter-1s-steps.md).

## [2026-11-24] brief | 13 tavi, chapter 1, Energy: winding the spring and taking the barrel apart

First, the design-critic's fixes after brief 12: every Pause is a toggle (the header's keeps its word and name and
shows pressed while paused; the ruling is in decisions-tavi.md), the header scrolls away on short one-column screens,
the tray keeps the word Pause on a phone, and the part names' focus ring clears the word before; the empty band above
the tablet's drawing was measured as the lift's travel room and left. Then chapter 1's own controls on a Base UI
`Slider` wrapper: Wind (0 to 41 h) redraws the mainspring with `springPath` and turns the arbor and ratchet wheel
(`--wind`, from the first paint); Take apart (0 to 100%) is the figure's `--e`, re-posed by each step. The hints under
steps 1 and 2 point at the tray with a small slider glyph. The tray is two compact rows on a phone and one row from 50
to 64rem. `tavi.spec.ts` covers both sliders, the keyboard, the phone tray, reduced motion and the short screens; 76
passed. Not pushed. Details in the
[brief's outcome](briefs/done/13-tavi-chapter-1-energy-winding-and-taking-apart.md).

## [2026-11-25] todo | Task 22: Three sites build without the chunk-size warning

Filed from the owner's ask to fix the build warnings in the most active repos (more than 10 commits outside the corpus
in two days). design-study, subcort and tractari print Vite's 500 kB chunk warning for their three.js scene chunks (519 to 885 kB), which already load on demand. The brief splits three.js by size, and moves a site's limit only for a single module that stays over 500 kB.

## [2026-11-25] brief | 15 tavi, chapters 3 and 4: escapement and balance, driven by the clock

Chapters 3 and 4 are drawn by the clock, not by CSS. `lib/clockFigure.ts` runs one frame loop per figure: it writes
the escape wheel's, the pallet fork's and the balance's rotations and the hairspring's path from `stateAt(t)`, moves
`t` by real time over the figure's `--slow` with a frame's step clamped at 0.25 s, and asks for frames only while the
page plays, the figure is on screen and the tab is visible. A hold (`data-hold`, `lib/figure.ts`) is the figure's
own: chapter 3's first four steps each hold one phase of a beat (locked, unlocking, the impulse, the other stone
locked), the tray's Pause shows pressed while it lasts, and un-pressing it releases the hold and plays the page if it
was paused. The close-up (`movement/svg/escapement.ts`) cuts the pallet stones from the clock's own motion, so a tooth
rests on a locking face, slides down an impulse face and drops on the other stone at the moments the clock gives;
`node:test` checks that no tooth runs into a stone or the fork and that the impulse pin leaves the notch clear.
Chapter 3 opens at 1/10 with a beat counter; chapter 4 shows the hairspring breathing, the lift window as a thin arc
and the amplitude. `window.taviPose` poses both in development. `tavi.spec.ts` covers the opening speed, the held
phases, the play state left alone, 12 degrees a beat, the loop's stops, reduced motion and no scripting. The board was
not updated: brief-board was not available in this session. Not pushed. Details in the
[brief's outcome](briefs/done/15-tavi-chapters-3-and-4-escapement-and-balance.md).

## [2026-11-25] brief | 16 tavi, the 3D movement and the fallback ladder

The prototype's three.js movement is in the site as one React island, `components/together/MovementFigure.tsx`,
with the scene in `src/three/` on three.js 0.187.0 (bundled, imported only by the island; subcort, tractari and
design-study stay on 0.185.1). It wraps the hero's drawing (`client:idle`, loading once the hero is on screen, phones
included) and chapter 5's new `whole` poster (`client:visible`, 200px early; a phone gets "Turn it in 3D" unless the
hero already loaded three.js). The scene reads the part table and the clock, and samples every outline from the
drawing's own builders, so its first frame is the poster's flat view, the plate within 2 px; the first drag or
arrow key eases to the prototype's tilt. Without WebGL the poster stays, with one line in chapter 5; a lost context
swaps it back. Gear outlines are screen-width `LineSegments2` lines: one-pixel lines read at half the drawing's
weight at device pixel ratio 2. 80 draw calls; the scene chunk is 154.5 kB gzip, the island 2.0 kB. The phone header
is now `position: relative`, so the Chapters drawer stays over the canvas. Chapter 5 has its head, one step and its
tray; brief 17 adds the rest. The board was not updated: brief-board was not available in this session. Not pushed.
Details in the [brief's outcome](briefs/done/16-tavi-the-3d-movement-and-the-fallback-ladder.md).

## [2026-11-25] brief | 17 tavi, chapter 5: together, apart, with labels

Chapter 5 takes the movement apart in seven steps, in the order watchmakers do and the part table's lift windows run
(the balance cock and balance, the pallet bridge and fork with the winding parts, the two big bridges, the wheels and
the barrel, everything apart, put back); steps 2 to 5 frame, light and label their own parts. Its tray has a Take apart
/ Put back button that runs the slider over the prototype's timing (a jump under reduced motion), Take apart and Turn.
On a desktop the 3D view labels the parts in two columns from a pure layout (`src/three/labels.ts`, `node:test`: no
two leaders meet at 1280 x 800 and 1440 x 900, turned 0 and ±30 degrees), each label a button, fading while its anchor
is behind another part; a click lights a part and ghosts the rest. Phones get a parts list under the figure that
lights and frames a part with its label alone. Without the 3D view the poster comes apart through lift groups from the
same windows. The figure keeps the choice and the turn (`data-pick`, `data-turn`). The steps' order deviates from the
brief's list, which put the train before the pallet fork. The board was not updated: brief-board was not available in
this session. Not pushed. Details in the
[brief's outcome](briefs/done/17-tavi-chapter-5-together-apart-with-labels.md).

## [2026-11-25] brief | 18 tavi, chapter 6: the bench, drawn

Chapter 6 draws Tavi's bench from above, at real size on a 240 x 164 mm mat: a typed tool table and its SVG builders
in `sites/tavi/src/bench/` (`node:test`: every tool on the mat, none on another, the movement at the NH35's 27.4 mm,
the loupe's lens over the balance). Bergeon's 4040 holder holds the hero's drawing, still; beside it a 2611 loupe, the
30081 set of five screwdrivers in their colour code, a Dumont No. 5 and a brass pair of tweezers, a 7013 oiler and an
oil cup. Six steps: the whole bench, then each tool lit by focus by subtraction; each tool's name in the prose lights
it. Step 3 slides the loupe over the balance (a jump under reduced motion); nothing loops, so the figure has no tray.
Ten `--color-tool-*` tokens carry the coloured caps and the loupe's body. The blades are steel, not the brief's blued
steel, which no source showed. `three/view.ts` now ends a take-apart run exactly on its target, which a chapter 5 check
met once the page grew. The page's HTML is 131 kB gzip (107 before). The board was not updated: brief-board was not
available in this session. Not pushed. Details and sources in the
[brief's outcome](briefs/done/18-tavi-chapter-6-the-bench-drawn.md).

## [2026-11-25] brief | 19 tavi, the ticking sound and the spring running down

The header gets a Sound toggle, off on every visit, that loads `lib/sound.ts` on its first press and ticks a synthesised
burst on the audio clock at the beat of the moving figure nearest the reading line: six a second at 1×, ten and a hundred
times slower at 1/10 and 1/100, silent while paused, hidden, held or with no figure in view. The clock takes a reserve
(0 to 41 h) that lowers the balance's amplitude and, at zero, stops it. Chapter 5's tray gains Wind: with the barrel's
lid off, the 3D mainspring coils as it is wound, the ratchet wheel steps a tooth at a time, and the reserve falls in
real time (hours and minutes in the readout, a deviation from chapter 1's whole hours). The board was not updated:
brief-board was not available in this session. Not pushed. Details in the
[brief's outcome](briefs/done/19-tavi-the-ticking-sound-and-the-spring-running-down.md).

## [2026-11-25] brief | 22 three sites build without the chunk warning

design-study, subcort and tractari, and tavi too (brief 16's 3D scene gave it the same warning), cut their three.js
chunk with a rolldown `codeSplitting` group capped at 500,000 bytes. three.js splits at its module boundary into two
or three pieces of 148 to 373 kB, loaded only with the scene, so no site needed a raised `chunkSizeWarningLimit` and
`npm run build` prints no warning. Scenes, islands and lazy imports are untouched. Tavi's whole e2e suite: 155 passed,
1 failed (brief 19's Wind check compares a spring value to 1 exactly; it fails without this change too). The board was
not updated: brief-board was not available in this session. Not pushed. Details in the
[brief's outcome](briefs/done/22-three-sites-build-without-the-chunk-warning.md).

## [2026-11-25] brief | 20 tavi, README, PRODUCT.md, DESIGN.md and the social card

The site's three docs were rewritten from what shipped (DESIGN.md gained the chapters table, the Sound and reserve
contracts, the tool tokens, the ladder as built and a list of where the site differs from `design/tavi/`), and the
site got its social card: `scripts/gen-og.mjs` draws the hero's movement with the page's own builder and the
stylesheet's tokens, headless Chrome shoots it, and `npm run tavi:og` writes `public/images/og-image.png` (1200 x 630,
50 KB). `Base.astro` carries absolute `og:image` and `twitter:*` tags. `docs/README.md` lists tavi (no docs site yet),
and `docs/architecture.md` and `docs/adding-a-site.md` each got a line. Brief 14 (chapter 2) was left open in `todo/`;
chapter 2 is described from the code. Not run: sloplint (the hallmark script is not in this container). The board was
not updated: brief-board was not available in this session. Not pushed. Details in the
[brief's outcome](briefs/done/20-tavi-readme-design-md-and-the-social-card.md).

## [2026-11-25] brief | 21 tavi, a docs site

`sites/tavi/docs-site/` is a Docusaurus site at `/tavi/docs/`, built with `npm run tavi:docs`. It renders the site's
README, PRODUCT.md and DESIGN.md and adds four pages from the code: the part table and its two renderers, the chapter
engine and the islands, the 3D island and its fallback ladder, and the copy rule. It is light only, in the site's paper
and type. Unlike the other docs sites it has no diagrams step, and its sync script links no page to the repository's
host. The build exits 0 and a Chromium walk of all eight pages found no broken link and no asset outside the base. It
waits on a `tavi-docs` stack in vps-deploy. Brief 14 stays in `todo/`. Not run: sloplint (not in this container). The
board was not updated: brief-board was not available in this session. Not pushed. Details in the
[brief's outcome](briefs/done/21-tavi-a-docs-site.md).

## [2026-11-28] done | 14 tavi, chapter 2, Wheels: hours into seconds, and the hands

Built on 2026-11-24 (`6d734de`..`bbe20e3`) and paused by the owner before the closeout; closed by the controller on
2026-11-28 from the builder's hand-off. Chapter 2 lights the train one mesh at a time with its ratios, turns the
movement over to the dial, the blued hands and the small seconds over the fourth wheel, and in one column the reading
line starts below the stuck figure (chapter 1 too). Briefs 15-22 build on it. The owner's rollout of 2026-11-28 put
tavi, saloon, auto-service, subcort, tractari, design-study and churchix live at `58033ea`.
[Brief](briefs/done/14-tavi-chapter-2-wheels-hours-into-seconds.md).

## [2026-11-29] fix | Saloon's photos 404 since the release layout

Every saloon release since 2026-11-04 shipped `<img>` tags for `images/real/*.jpeg` that weren't in it: the photos
are git-ignored, the checkout was cloned fresh on 2026-11-01, and the deploy now builds each release from that
checkout. The old flat folder on the box still had them, so they were copied back into the git-ignored folder. The kit
now checks, at build time, that each `hasReal` name has its file: a missing one falls back to its mock with a warning,
and with `REQUIRE_REAL_PHOTOS=1` (vps-deploy sets it for stacks with real photos) the build fails instead. tavi's
tsconfig now excludes `docs-site` like the other sites; its `astro check` ran out of memory on the built docs site.
Owner step: `node cli.ts saloon deploy` from the vps-deploy checkout.

## [2026-12-01] research | sprite-gen and anidoodle for the sites

The owner asked whether either tool should make art for some of the sites. Answer: neither today. sprite-gen makes game
sprites only. Each site's design already names its art source (photographs, one model, one part table, a drawn bay,
four colour seeds) and rules that anidoodle's raster output would break; tavi is the nearest miss. Read from source and
READMEs, nothing installed. The trigger to look again is a new site with no photographs and an illustrated look.
[Page](wiki/research-art-tools.md).

## [2026-12-01] brief | Task 23: Find the AI tells in the business sites' UI text

Filed from the owner's ask of 2026-12-01 to unslop the UIs, one research brief per project with an interface. It reads the UI text against the unslop skill's patterns, presents the findings in `wiki/ui-text.md`, and puts the proposed changes in a todo for the owner's go. No code changes. See [briefs/done/23-find-the-ai-tells-in-the-ui-text.md](briefs/done/23-find-the-ai-tells-in-the-ui-text.md).

## [2026-12-01] brief | 24 subcort, the four step pictures by anidoodle and sprite-gen

The owner overrode the research's "neither" the same day: a proof of concept on subcort's live home page. Grilled in
four questions: the live home page, four step pictures for "Cum funcționează", anidoodle's isometric cutaway, and
sprite-gen's pixel crew moving in three of them. The One-Model Rule bends there with a dated exception, and the tent
keeps `DEFAULT_MARQUEE`'s numbers. The owner installs anidoodle (a pinned clone) and runs the three crew drawings first.
[Brief](briefs/done/24-subcort-step-pictures-by-anidoodle-and-sprite-gen.md).

## [2026-12-01] brief | Task 23 widened to the look

The owner asked for the look as well as the words. The brief now also runs impeccable's detector over the UI source and reads the main screens against its product slop test; a change to an approved look is an Owner call. Its output moves to `wiki/ai-tells.md` and `todos/unslop-the-ui.md`. See [briefs/done/23-find-the-ai-tells-in-the-ui-text.md](briefs/done/23-find-the-ai-tells-in-the-ui-text.md).

## [2026-12-01] done | Task 23: the AI tells in the business sites' text and look

Research only. The five sites and the saloon's WhatsApp bots hold 37 word changes (28 of them dashes, mostly in meta
descriptions, `aria-label`s and bot replies) and 1 look change, with 8 owner calls: warm filler in auto-service's about
text, the saloon's unverifiable claims, the bots' emoji, "cu drag" and Meta templates, one name and one voice in the
bots, tavi's curly apostrophes, four drawn slogans and subcort's type ramp. The board's drawn look has no tell left to
change. Nothing was built. [Page](wiki/ai-tells.md), [todo](todos/unslop-the-ui.md) waiting for the owner's go,
[brief](briefs/done/23-find-the-ai-tells-in-the-ui-text.md).

## [2026-12-02] done | 24 subcort, the four step pictures by anidoodle and sprite-gen

The owner approved step 1's look the same morning ("looks good"). Home plate 02 now shows four isometric cutaways of
one tent corner in one Gorj yard: measuring, the first bay going up, the finished corner at dusk, the strike. Each is a
WebP still (96 KB for all four) that a silent 4 s film draws in once (727 KB in all, fetched only with motion allowed,
near the viewport), and a pixel crew loops in three of them as inline SVG (63 KB raw, 4.3 KB gzipped). The tent comes
from `DEFAULT_MARQUEE` through `design/subcort-art/marquee.json`, a dated exception to the One-Model Rule in DESIGN.md.
`gate.mjs` passes on all four films. The crew needed scripted touch-ups: the measurer's tape and the carriers' legs and
feet. Waits on the deploy, then the owner's keep or remove and the minutes each tool took.
[Brief](briefs/done/24-subcort-step-pictures-by-anidoodle-and-sprite-gen.md), [result](wiki/research-art-tools.md),
art sources and ship tables in `design/subcort-art/README.md`.

## [2026-12-02] brief | 25 to 30: saloon, BavAuto, design-study and tavi, from the owner's asks

The owner's message of 2026-12-02 asked for four of the sites. Six briefs, none built:

- **Saloon.** Brief 25 re-checks contrast in the states the floor spec skips and applies the saloon site's unslop rows
  with owner call 2. Every text pair at rest already passes AA, and the bots wait. Brief 26 runs a critique and then
  a capped polish list: the FAQ opens and closes through `::details-content`, there is one motion curve with three
  durations, and the green hover becomes visible.
- **BavAuto.** Brief 27 cuts the copy to facts: the six dash rows, owner call 1, and K2 lifted for the ledes.
  Brief 28 adds one anidoodle drawing under the hero lede, a speedometer and an M-striped saloon in side elevation,
  where only the needle sweeps, once. It reopens "the gauge is gone" and "nothing large moves" with dated exceptions.
- **design-study.** Brief 29 is research. It re-reads the fourteen renderings and fixes one mockup set for every
  style on a shared fixture. It picks the popular styles to add next to a painterly, Ghibli-inspired one, then files
  the build briefs, the pilot first.
- **tavi.** Brief 30: Tavi's notebook, a ballpoint sketch of a wristwatch in the footer that draws itself in once. It
  uses anidoodle's ballpoint recipe in the site's blued steel and shows no part from the movement or tool tables.

sprite-gen draws nothing on BavAuto or tavi. Both are controller's calls with the alternatives written in the briefs.

## [2026-12-04] done | 25 saloon, the contrast re-checked in every state and the copy unslopped

Added a state test to `e2e/saloon.spec.ts` (hover, keyboard focus, open FAQ answers, help card, phone menu, docked bar,
both viewports): no pair under its minimum, no token changed; lowest text 4.91, icon 3.68, edge 3.41, ring 4.33.
DESIGN.md has the contrast table, the gold-ink rule and the figure-dash range line. The saloon site's four unslop rows and
owner call 2's six lines are built; the bots wait. Ready for deploy.

## [2026-12-04] done | 26 saloon, a designer's polish and smoother interactions, the FAQ first

impeccable's critique ran single-context. It scored 21/28: authored for the salon, with generic motion. Built: eight
polish items, the five fixed ones and three picks. The FAQ answers grow open and fold shut through `::details-content`.
Every transition runs on `--ease-house` and three durations (160/240/320 ms, `0s` under reduced motion). The green hover
deepens to `#0b6a31` with a lift and a larger glow. Links, the nav pill, the outlined buttons, the gallery and the phone
menu fade on the same curve. The picks: the FAQ card no longer clips the focus ring, the menu foot and Bun de știut
links get their approved underline back, and the dock slides out as it slides in. The lowest contrast ratios are
unchanged, and 39 saloon e2e tests pass. Ready for deploy; one owner question (a scroll spy for the nav).
[Brief](briefs/done/26-saloon-designer-polish-and-smoother-interactions.md).

## [2026-12-04] done | 27 auto-service, the copy unslopped and cut to the facts

The six dash rows and 13 copy rows are in (About, Why us, Process, Services, FAQ, Contact, the services, about and
contact pages); owner call 1 is answered (cut) and K2 no longer covers auto-service's ledes. The Why us and Process ledes
are gone, with the two CSS rules they left unused; the Process heading got its own gap above the panel. PRODUCT.md has the
dated "less narrative" line. No number, price, hour, name or model changed. Ready for deploy. Owner: which warranty is
true, 12 luni or minim 2 ani for parts.

## [2026-12-04] done | 29 design-study, research for a mockup library per style and the styles to add

Research only; nothing under `sites/` changed.

- **The re-read** (build, 183 pages; 56 shots) found six styles on one card-grid skeleton. Glassmorphism and Liquid
  Glass look alike on a phone, and Liquid Glass's chrome is a plain blur. The fixes: Liquid Glass is rebuilt light with
  floating, lensing capsules; Spatial UI as one window with ornaments; Skeuomorphism gets a walnut desk; Claymorphism
  loses its white surfaces; and Swiss's phone feed keeps six columns.
- **The library**: twelve components in five states and five screens (landing, pricing, sign-in, account settings, a
  phone reading list), all from one fixture, `src/content/library.ts`. The set is what shadcn/ui, Tailwind Plus,
  Untitled UI, Material 3 and Apple's kits share.
- **Five styles** are added, each with two dated 2025-26 sources: Bento Grid, Pixel Art, Painterly Anime, Y2K Chrome
  and Material 3 Expressive. The painterly treatment was prototyped on all eighteen placeholders.
- **The name** becomes "Nineteen Renderings".
- **Gaps**: the Figma community refused the fetch (403), as did Google Trends (429).
- **Briefs 31 to 39** are filed, with the pilot first.

[Page](wiki/research-design-study-library.md), [brief](briefs/done/29-design-study-mockup-library-and-new-styles-research.md).

## [2026-12-04] done | 31 design-study, the library seam and the Swiss and Claymorphism library pages

- **The seam.** `src/content/library.ts` is the fixture. A `library: true` flag in `styles.ts` makes check-routes
  demand `Library.astro` and `pages/<slug>/library.astro`. The Switcher keeps a library page's place, or falls back to
  the neighbour's feed. Counts come from `styles.length`.
- **Swiss** got `/swiss/library/` on the twelve-column grid, with red marking every state. Its phone feed keeps six
  columns.
- **Claymorphism** got `/claymorphism/library/` as clay. No surface is white: the header, cards and article are lilac,
  and the insets are 0.32/0.28. Every text pair is 4.5:1 or more.
- **Docs.** PRODUCT.md, DESIGN.md and the README carry the research page's lines, and both dossiers are updated.
- **Owner's look.** The owner said continue without changes; the controller's recommendations were applied.
- **Checks.** `npm run check` exit 0, and the build makes 185 pages. Ready for deploy.

[Brief](briefs/done/31-design-study-library-seam-and-the-pilot-swiss-and-claymorphism.md).

## [2026-12-04] brief 32 | design-study: library pages for Minimalism, Brutalism and NeoBrutalism

Three more styles got `library: true`, a `Library.astro` and a route, drawn from the same fixture: Minimalism as one
column of underlines, Brutalism with browser-default controls and file-named frames, NeoBrutalism with 3px outlines and
offset shadows. `npm run check` exit 0; the build makes 188 pages. Ready for deploy.

[Brief](briefs/done/32-design-study-library-minimalism-brutalism-neobrutalism.md).

## [2026-12-04] brief 33 | design-study: library pages for Maximalism, Surrealism and Bohemian

Three more styles got `library: true`, a `Library.astro` and a route from the same fixture: Maximalism as tilted, overlapping
plum frames, Surrealism as arches with upward shadows and photos seen through shapes, Bohemian as paper grain, arches and
earth colours. `npm run check` exit 0; the build makes 191 pages. Ready for deploy.

[Brief](briefs/done/33-design-study-library-maximalism-surrealism-bohemian.md).

## [2026-12-04] brief 34 | design-study: library pages for Ethereal, Skeuomorphism and Neumorphism, and Skeuomorphism's desk

Skeuomorphism's feed and posts now sit on a walnut desk drawn in CSS, with paper cards and a pager that is a physical
toggle. Three more styles got `library: true`, a `Library.astro` and a route: Ethereal as blooms on mist veils,
Skeuomorphism as the era's glossy controls on paper, Neumorphism as raised and pressed controls on one surface.
Measured against the pixels under them, Ethereal's and Neumorphism's quiet colours and Neumorphism's accent missed their
recorded floors, so those tokens were darkened. `npm run check` exit 0; the build makes 194 pages. Ready for deploy.

[Brief](briefs/done/34-design-study-library-ethereal-skeuomorphism-neumorphism.md).

## [2026-12-04] brief 35 | design-study: library pages for the glass trio, Liquid Glass and Spatial UI rebuilt, the library required

Liquid Glass is rebuilt light: plain photos in one column under two floating capsules, a top toolbar and a bottom tab
bar that shrinks as the page scrolls. The capsules lens what passes under them through an SVG backdrop filter in
Chromium and fall back to a blur elsewhere, over an opaque tint that keeps their text at 7.1:1 or more. Spatial UI is
rebuilt as one window with a tab-bar ornament and a pager ornament. Glassmorphism keeps its card grid, and its frost now
renders in Chrome: the CSS minifier had kept only the `-webkit-` line. The three styles got library pages, so every
style has one; the `library` flag is gone and check-routes requires the pages. `npm run check` exit 0; the build makes
197 pages. Ready for deploy.

[Brief](briefs/done/35-design-study-library-glassmorphism-liquid-glass-spatial.md).

## [2026-12-05] brief 36 | design-study: Painterly Anime, a new style

The first of the five new styles. A painted sky band opens every page: a sky gradient, cumulus drawn as SVG ellipses
through turbulence and displacement and drifting 2% over a minute (still under reduced motion), two meadow bands. The
feed is one column of wide entries, the photo left and the text right on one baseline, each with a small landscape
motif. The photos are posterised on luminance only, with a deckled frame and paper grain. The library's controls are
painted bodies behind their labels, so the edges wobble and the text never does. M PLUS Rounded 1c loads on this
theme only. The dossier credits the studio's background art and Kazuo Oga, and its prompt descriptors name neither.
`npm run check` exit 0; the build makes 211 pages; the docs site builds. The owner's look moved to the pull request's
review. Ready for deploy.

[Brief](briefs/done/36-design-study-painterly-anime-theme.md).

## [2026-12-05] brief 37 | design-study: Bento Grid and Material 3 Expressive

Two more of the five new styles. Bento Grid puts everything in flat white tiles of mixed sizes on one dense grid: each
page of four posts is a 2 × 2 photo tile, two text tiles and a 2 × 1 photo tile, then a dark tile counting the posts
beside the pager. Material 3 Expressive is a tonal scheme of flat containers with photos cut into a cookie, a clover, a
pill and a soft square, one overshooting spring for every transition, pressed controls that morph their corners, and a
floating toolbar; its library draws M3's own segmented button, switch, wavy progress and dialog on a scrim. Geist and
Google Sans Flex each load only on their own theme. `npm run check` exit 0; the build makes 239 pages; the docs site
builds. The owner's look moved to the pull request's review. Ready for deploy.

[Brief](briefs/done/37-design-study-bento-grid-and-material-3-expressive-themes.md).

## [2026-12-05] brief 38 | design-study: Y2K Chrome and Pixel Art

The last two of the five new styles. Y2K Chrome is millennium silver: chrome bars and pills with two hard highlights,
foil panels, lilac bubble buttons, sparkles, Unbounded over a Verdana body, a sticky rail from 64rem, and photos in a
chrome bezel with foil dodged over them. Pixel Art is Sweetie 16 and nothing else: Pixelify Sans, boxes edged by hard
4px shadows, hand-drawn 12 × 12 icons, a pause-menu cursor, and photos pixelated by an SVG filter at 6px cells and
posterised to four levels. Each face loads only on its own theme; a script found no colour outside the sixteen in the
Pixel files. `npm run check` exit 0; the build makes 267 pages; the docs site builds. The owner's look moved to the pull
request's review. Ready for deploy.

[Brief](briefs/done/38-design-study-y2k-chrome-and-pixel-art-themes.md).

## [2026-12-05] brief 39 | design-study: renamed "Nineteen Renderings"

The study is "Nineteen Renderings" now: "One blog, nineteen design languages." The name and the prose moved from
fourteen to nineteen in the site's README, PRODUCT.md, DESIGN.md and `site.ts`, the docs site (267 pages, all nineteen
styles listed, "The nineteen" in the sidebar), the corpus's design-styles, overview and status pages, and the root
README's caption. The counts in code already came from `styles.length`. The brief's grep returns only Glassmorphism's
"Fourteen blurred panels", the dated research history, and `count.ts`'s number-to-word table. `npm run check` exit 0;
267 pages; the docs site builds. Owner steps: the vps-deploy stack's title, the root README's screenshot, the deploy.

[Brief](briefs/done/39-design-study-renamed-nineteen-renderings.md).

## [2026-12-05] brief 40 | Unslop the saloon's bots, subcort, tractari and tavi

The owner approved the rest of the unslop pass on 2026-12-05, each owner call at its recommendation. The saloon bots lose their dashes and decorative emoji, write ranges with the figure dash, and speak as Ana under the site's name, `Unghii by Ana`; the menu keycaps stay, and the three Meta template bodies and the ad copy wait for their first submission (owner call 4). Subcort's three dashes go, its legal pages sit on 15 px, and `DESIGN.md` writes down the `big` 24 px and `small` 15 px steps the CSS already used. Tractari's title says "non-stop" and its description "Sună 24/7."; tavi's last straight apostrophe is curly. `npm run check` exit 0; the three sites and subcort's docs build. Owner steps: the three deploys.

[Brief](briefs/done/40-unslop-the-bots-subcort-tractari-and-tavi.md).

## [2026-12-11] done | Task 41: dependency install scripts run only when approved

dc510e9. house-style 1.7.0: `npm ci` fails on an install script `package.json` has not reviewed. root: denied `@swc/core`, `core-js`, `esbuild`. `sites/saloon/marketing/bots`: no dependency has an install script, so no `allowScripts` list. See [the brief](briefs/done/41-house-style-1-7-0-install-scripts-run-only-when-approved.md).

## [2026-12-11] done | Task 42: saloon, the header nav marks the section you are reading

849ed1d. An IntersectionObserver in `Nav.astro` puts `aria-current` on the link of the section in the reading band, in the hover look; nothing at the top of the page, Contact at the bottom. See [the brief](briefs/done/42-saloon-the-header-nav-marks-the-section-you-are-reading.md). Ready for deploy.

## [2026-12-11] done | Task 43: subcort, the four step pictures get the same width

b2c9c95. The columns are sized around one picture width, and step 03 loses a stray left rule at two columns. See [the brief](briefs/done/43-subcort-the-four-step-pictures-get-the-same-width.md).

## [2026-12-12] todo | Task 44 filed: tavi's footer gets its line

The owner, 2026-12-12: "generate one. It is a site with only presentation reasons." [44](briefs/done/44-tavi-the-footer-gets-its-line.md) replaces the dashed placeholder with one sentence in the site's own voice, not a quote.

## [2026-12-12] todo | Task 45 filed: security updates: Astro 7.5 and the docs build

The owner asked for an audit of every dependency, not only npm's, with upgrades where there is a known fault, the end of support or a fix we need. Six business sites are built with an Astro that has two known faults, both in features these sites don't use. [Task 45](briefs/done/45-security-updates-astro-7-5-and-the-docs-build.md) has the versions, the reasons and the checks. The new versions were only resolved in a copy of the lockfile; nothing was installed or changed here.

## [2026-12-12] todo | Task 46 filed: Node 26.15.0 and npm 11.21.3

The owner asked to move every repo to Node 26, and npm with it. [Task 46](briefs/done/46-node-26-15-0-and-npm-11-21-3.md) has the files and the versions; it comes after Task 45. npm 11.21.3 comes with Node 26, and npm 12 waits for Node 27. A trial run in a container passed. No code or version changed here.

## [2026-12-14] todo | Task 47 filed: ImbatranimOS, a page for what it is today

The owner asked for a marketing page for ImbatranimOS here, and said the page should "present what it is for now", since its direction may change. [research-imbatranimos-site.md](wiki/research-imbatranimos-site.md) reads ten comparable projects (Omarchy, Bazzite, Zorin OS, umbrelOS, CasaOS, Home Assistant, Puter, daedalOS, Coolify, Immich), mostly from their GitHub READMEs, and finds two facts the page must get right: there is no public demo, and the compose file publishes on `127.0.0.1`. [Task 47](briefs/done/47-imbatranimos-a-page-for-what-it-is-today.md) builds one English page at `sites/imbatranimos` after the owner picks one of two sketched directions. The owner's ideas of installing it like a program and streaming games from it stay off the page; they belong to ImbatranimOS. Nothing was built.

## [2026-12-14] done | Task 44: tavi, the footer gets its line

The footer's dashed placeholder became one finished sentence in the site's voice, plain footer text, no quotation marks or name. The docs, the decisions page and the status line follow; the todo `tavi-own-line.md` is closed. [Task 44](briefs/done/44-tavi-the-footer-gets-its-line.md). Deploy `tavi`.

## [2026-12-14] done | Task 45: security updates, Astro 7.5 and the docs build

Astro 7.5.1 in the six sites, house-style 1.9.0, and two new overrides (`sockjs`, `css-what`) take root `npm audit` from 54 findings to 0. The built HTML, CSS and assets are unchanged; only minified JavaScript differs. [Task 45](briefs/done/45-security-updates-astro-7-5-and-the-docs-build.md). Deploy the six sites.

## [2026-12-14] done | Task 46: Node 26.15.0 and npm 11.21.3

`.nvmrc` names 26.15.0, `engines` says Node >=26 and npm >=11.21.3 in eight packages, and `@types/node` is 26.6.12 where it was 22. `npm ci` and `npm run check` pass on Node 26 with the same test counts (70 and 96), and the six sites build to the same files as on Node 24. [Task 46](briefs/done/46-node-26-15-0-and-npm-11-21-3.md). Deploy together with Task 45.

## [2026-12-22] done | Task 47: the ImbatranimOS page

`sites/imbatranimos` is one English page on what ImbatranimOS does at `2e39f040`: what it is, what makes it real, a tour, the README's three install lines with what they need, how to reach it from other devices, and what it isn't. The owner picked the Apricot sketch, the path `/imbatranim-os/` and the repository's real address. The captures and the hero's recording come from one run with made-up data, and the claims were all checked again. [Task 47](briefs/done/47-imbatranimos-a-page-for-what-it-is-today.md), [decisions-imbatranimos.md](wiki/decisions-imbatranimos.md). Ready for deploy; it needs a vps-deploy stack first.

## [2026-12-22] todo | Tasks 48 to 51 filed: an improvements sweep

Agents read this repo on 2026-12-22 for faults, dead code and structure, and each finding was read again in the code
before it became a brief. Nothing was built.

- [Task 48](briefs/done/48-the-salons-bot-reads-nu-and-da-as-whole-answers.md), The salon's bot reads "nu" and "da" as
  whole answers: "Nu pot ajunge mâine" opted the client out.
- [Task 49](briefs/done/49-one-failed-message-does-not-stop-the-others.md), One failed message does not stop the
  others: a rejected number blocked every later reminder, and a failed reply lost the rest of a batch.
- [Task 50](briefs/done/50-the-parish-page-names-the-next-service-of-today.md), The parish page names the next service
  of today: "next service" was fixed on the day of the last build.
- [Task 51](briefs/done/51-copy-iban-says-copied-only-when-it-is.md), Copy IBAN says "copied" only when it is: it said
  "Copiat!" also when nothing was copied.

## [2026-12-22] done | Dependencies: faulty packages moved

From a dependency audit, in the root and in `churchix/`. `parse5` 7.3.0 to 8.1.1 (GHSA-wp8c-jm64-5g84, docs builds), with a root override in each because `cheerio` and others still ask for 7; its `entities` goes from 6.0.1 to 9.0.0, and the override goes once they ask for 8. `semver` 6.3.1 to 6.3.2 and 7.8.5 to 7.8.6 (GHSA-rfgr-cjwv-66j6). `npm run check` passes in both, and the site builds and the seven docs builds. Build tools only, so no deploy of its own.

## [2026-12-22] done | Task 48: the salon's bot reads "nu" and "da" as whole answers

"Nu pot ajunge mâine" no longer opts the client out, and a "da" inside a sentence no longer brings back somebody who
left. The stop words still count anywhere. [Task 48](briefs/done/48-the-salons-bot-reads-nu-and-da-as-whole-answers.md).
The bots run in mock mode, so there is nothing to deploy.

## [2026-12-22] done | Task 49: one failed message does not stop the others

A number WhatsApp refuses no longer blocks the reminders and confirmations behind it, and a failed reply no longer
loses the rest of a batch. [Task 49](briefs/done/49-one-failed-message-does-not-stop-the-others.md). The bots run in
mock mode, so there is nothing to deploy.

## [2026-12-22] done | Task 50: the parish page names the next service of today

The box was fixed on the day of the last build. The visitor's browser now picks the service by Romanian time.
[Task 50](briefs/done/50-the-parish-page-names-the-next-service-of-today.md). Ready for deploy: `churchix`.

## [2026-12-22] done | Task 51: copy IBAN says "copied" only when it is

A donor whose browser refuses both ways of copying now sees the number selected, not "Copiat!".
[Task 51](briefs/done/51-copy-iban-says-copied-only-when-it-is.md). Ready for deploy: `churchix`.

## [2026-12-23] todo | Task 52: "nu, mulțumesc" leaves the salon's list

From the owner's answer of the same day. See [the brief](briefs/done/52-nu-multumesc-leaves-the-list.md).

## [2026-12-23] done | Task 52: "nu, mulțumesc" leaves the salon's list

A whole message of "nu", "nu mulțumesc", "nu mersi", "nu vreau" or "nu mai vreau", with or without "vă rog" or "te
rog", now takes the sender off the WhatsApp list; "da, mulțumesc" and "da, vă rog" sign up. See
[the brief](briefs/done/52-nu-multumesc-leaves-the-list.md). No deploy.

## [2026-12-23] todo | Tasks 53 to 55 filed: the third improvements sweep

This repo was read and run on made-up data, in a copy, and each finding was checked again in the code and run again
before it became a brief. Nothing was built, and nothing was tried on the live sites. All three wait: 53 for the
owner's yes to its drawing, 54 and 55 for the owner's yes to editing the legal pages.

- [Task 53](briefs/done/53-the-parish-prayer-request-is-sent-or-says-it-cannot-be.md), waits for its drawing, The
  parish's prayer request is sent, or the page says it can't be: the parish's contact form no longer loses a prayer
  request in silence, and the Form 230 button no longer leads to a missing file.
- [Task 54](briefs/done/54-words-that-lost-the-space-between-them.md), waits for the owner's yes, Words that lost
  the space between them:
  "primești20% reducere" and 52 other places have their space back, and a test keeps it so.
- [Task 55](briefs/done/55-the-workshops-legal-pages-describe-the-site-that-exists.md), waits for the owner's yes,
  The workshop's legal pages describe the site that exists: the workshop's privacy page no longer names a form and a company that never got
  anyone's data, and the salon's skip link works on its legal pages.

## [2026-12-23] unblocked | Tasks 53, 54 and 55: the owner's yes, all three are free to build

The owner answered the sweep's questions on 2026-12-23 with "go with recommended".

- [Task 53](briefs/done/53-the-parish-prayer-request-is-sent-or-says-it-cannot-be.md): the drawing is approved as drawn,
  with the note "Trimiterea mesajelor nu este încă disponibilă pe acest site. Cererile de rugăciune se primesc la
  biserică." The pictures and their README are in
  `design/53-the-parish-prayer-request-is-sent-or-says-it-cannot-be/`, and the task names the drawing.
- [Task 54](briefs/done/54-words-that-lost-the-space-between-them.md) and
  [task 55](briefs/done/55-the-workshops-legal-pages-describe-the-site-that-exists.md): yes to editing the legal pages,
  for missing spaces and for sentences that are untrue of the site, and for nothing else. Brief 05's rule holds for
  every other change to legal text.

All three moved from `blocked/` to `todo/`.

## [2026-12-23] todo | Tasks 56 and 57 filed: two of the owner's answers to the sweep

Two things the third improvements sweep left as questions, which the owner answered on 2026-12-23. Both were read in
the code again before filing. Nothing was run and nothing was built.

- [Task 56](briefs/done/56-the-workshop-says-one-thing-about-its-guarantee.md), The workshop says one thing about its
  guarantee: a visitor to the workshop's site reads the same guarantee everywhere, 12 months on labour and at least 2
  years on parts, and the picture of a shared link says it too.
- [Task 57](briefs/done/57-the-parish-shows-no-campaign-until-there-is-a-real-one.md), The parish shows no campaign
  until there is a real one: the parish's giving page shows no fundraising campaign, and no made-up sums, until a real
  one is added.

## [2026-12-23] blocked | Task 58 filed: the parish's map asks first, waits for its drawing

One more of the owner's answers to the sweep's questions, 2026-12-23: the parish's contact page asks before it loads
Google's map, as the workshop's does. It changes a screen, so the task waits in `blocked/` for the owner's yes to its
drawing on the design board. The panel was built in a copy for that drawing and its behaviour checked there. Nothing
was built in the repo.

- [Task 58](briefs/done/58-the-parish-map-asks-before-it-loads.md), waits for its drawing, The parish's map asks
  before it loads: the parish's contact page asks Google for nothing until the visitor presses "Încarcă harta". It is
  built after task 53, which owns the same page.

## [2026-12-23] unblocked | Task 58: the owner's yes to the drawing, free to build

The owner answered on 2026-12-23: yes to the drawing as drawn, words included.

- [Task 58](briefs/done/58-the-parish-map-asks-before-it-loads.md): the parish's map asks before it loads. The
  pictures and their README are in `design/58-the-parish-map-asks-before-it-loads/`, and the task names the drawing.
  It is built after task 53, which owns the same page.

Moved from `blocked/` to `todo/`.

## [2026-12-24] built | Task 53: the parish's prayer request is sent, or the page says it can't be

With no parish email the contact page shows a note instead of a form that lost the message; with one, the mail address
carries the subject, the name, the email and the whole message. The Form 230 button that led to a missing file is gone.
[Task 53](briefs/done/53-the-parish-prayer-request-is-sent-or-says-it-cannot-be.md). Waits on a deploy.

## [2026-12-24] built | Task 54: words that lost the space between them

53 missing spaces added on the saloon, auto-service and subcort pages. Astro drops the white space at a line break
beside a tag, so `{" "}` goes at such a place; a floor spec, `e2e/floor-words.spec.ts`, now catches it.
[Task 54](briefs/done/54-words-that-lost-the-space-between-them.md). Waits on a deploy.

## [2026-12-24] built | Task 55: the workshop's legal pages describe the site that exists

The auto-service legal pages no longer speak of a form, Formspree, offers consent or a gallery the site doesn't have,
and the salon's skip link works on its legal pages. [Task 55](briefs/done/55-the-workshops-legal-pages-describe-the-site-that-exists.md). Waits on a deploy.

## [2026-12-24] filed | Task 59: the 413 reaches the sender of a body that is too large

The salon bots' test for a streamed body over the limit fails about two times in ten with a reset connection, and the
root check with it. The server closes before the sender has read the 413.
[Task 59](briefs/done/59-the-413-reaches-the-sender-of-a-body-that-is-too-large.md) makes it wait for the sender.

## [2026-12-24] todo | What the prayer-request and legal-page briefs left

Five things the builder of tasks 53, 54 and 55 saw and did not change, and what those tasks did not try.
[Todo](todos/what-the-prayer-request-and-legal-page-briefs-left.md).

## [2026-12-24] built | Task 59: the 413 reaches the sender

The salon bots' server now reads and drops the rest of a body over the limit before it closes, for at most 2 seconds,
so a sender still writing gets the 413 and not a reset. [Task 59](briefs/done/59-the-413-reaches-the-sender-of-a-body-that-is-too-large.md).

## [2026-12-24] built | Task 56: one guarantee on the workshop's site

The home band, the fifth step, the services readout, the FAQ and both social cards say 12 months on labour and at least
2 years on parts. [Task 56](briefs/done/56-the-workshop-says-one-thing-about-its-guarantee.md). Waits on a deploy.

## [2026-12-24] built | Task 57: the parish shows no campaign yet

The giving page no longer shows the demonstration campaign and its made-up sums: it is archived until there is a real
one. [Task 57](briefs/done/57-the-parish-shows-no-campaign-until-there-is-a-real-one.md). Waits on a deploy.

## [2026-12-24] todo | What the 413, guarantee and campaign briefs left

Five things seen while tasks 59, 56 and 57 were built and checked, none changed: two sources of the workshop's share
card, browser tests that know no parish site, a browser run not repeated, a locked parser and two notes for a builder.
[Todo](todos/what-the-413-guarantee-and-campaign-briefs-left.md).

## [2026-12-24] built | Task 58: the parish's map asks first

The contact page asks Google for nothing until the visitor presses "Încarcă harta".
[Task 58](briefs/done/58-the-parish-map-asks-before-it-loads.md). Waits on a deploy.

## [2026-12-24] todo | What the parish map brief left

Three lines under the 413, guarantee and campaign briefs' list: the real map is still to be looked at after the deploy.
[Todo](todos/what-the-413-guarantee-and-campaign-briefs-left.md).

## [2026-12-24] todo | Task 60 filed: the docs build takes `domutils` 4.1 through a small layer of our own

Six advisories name `domutils` up to 4.0.2 and no package above it takes the fix. The owner chose to replace it. A
29-line layer over the fixed 4.1.2, tried in copies of two docs builds, leaves both audits clean and every built file
the same. [Task 60](briefs/done/60-the-docs-build-takes-domutils-through-a-layer-of-our-own.md).

## [2026-12-24] built | Task 60: `domutils` 4.1.2 through a layer of our own

Both lockfiles take the fixed `domutils` through `vendor/domutils-compat/`. The audits went from 36 and 34 high to 0,
and the files of seven docs sites and eight sites are byte for byte the same as before.
[Task 60](briefs/done/60-the-docs-build-takes-domutils-through-a-layer-of-our-own.md). Nothing waits on a deploy.

## [2026-12-24] todo | What the domutils brief left

Five things the builder of task 60 noticed: the decisions page is at the lint's limit, a docs build over a warm cache
differs from the first, two stray folders, the README's table has no row for the new folder, and `churchix/`'s log
has no entry. [The todo](todos/what-the-domutils-brief-left.md).

## [2026-12-24] todo | Tasks 61 to 67 filed: the open todos become briefs

The owner had the Backlog's open todos read on 2026-12-24 and asked for every item to be built, with two rules: stored
data stays as it is, and a person sees no difference without an approved drawing. Each item was checked again in the
code before it became a brief. Nothing was built.

- [Task 61](briefs/done/61-the-workshops-share-card-has-one-source.md), The workshop's share card has one source: the
  workshop's share card is drawn from one page only; the old SVG beside it is gone.
- [Task 62](briefs/done/62-the-raw-html-parser-moves-to-9-2-2.md), The raw HTML parser moves to 9.2.2: hast-util-raw
  moves to 9.2.2, which reads raw HTML with the forced parse5 8.
- [Task 63](briefs/done/63-the-words-check-reads-plain-text-too.md), The words check reads plain text too: the browser
  check for glued words also reads plain text, where two values stand side by side.
- [Task 64](briefs/done/64-the-parishs-pages-are-read-for-glued-words.md), The parish's pages are read for glued
  words: the parish's browser tests look for glued words too.
- [Task 65](briefs/done/65-the-prayer-form-has-a-test-with-an-address-set.md), The prayer form has a test with an
  address set: a browser test runs the parish's contact page with an email address set and reads the mail it opens.
- [Task 66](briefs/done/66-without-scripts-the-parish-gives-its-address-not-a-form.md), waits for its drawing,
  Without scripts the parish gives its address, not a form: with scripts off the parish's contact page gives the email
  address in place of a form that opens an empty mail.
- [Task 67](briefs/done/67-the-decisions-page-gets-room-and-the-readme-its-rows.md), The decisions page gets room and
  the README its rows: the decisions about docs and corpora have a page of their own, and the README names every
  vendored folder and site.

## [2026-12-25] unblocked | Task 66: the owner's yes to the drawing

[Task 66](briefs/done/66-without-scripts-the-parish-gives-its-address-not-a-form.md) is free to build. The pictures
and their README are in `design/66-without-scripts-the-parish-gives-its-address-not-a-form/`. Moved from `blocked/` to
`todo/`.

## [2026-12-25] docs | The sites' own READMEs, written from zero

The eight project READMEs (seven sites and churchix), churchix's `apps/`, `packages/` and `services/`, the saloon's
`marketing/` and `bots/`, and the three `public/images/real/` notes are new. Each site has pictures taken today from
dev servers of `main`, in its own `docs/images/` with a `shots.md`. Longer parts moved to
`sites/subcort/docs/architecture.md`, `sites/tractari/docs/architecture.md`, `sites/design-study/docs/architecture.md`,
`sites/tavi/docs/maintaining.md` and `sites/imbatranimos/docs/maintaining.md`.

What the old ones said and the code doesn't: the saloon's Formspree backup, the garage's `docs/todo/` and photos,
subcort's Plex Sans, churchix's shared `astro.config` and `theme.css`, 47 bot tests (there are 83).

Found while checking: the saloon bots' `ADS_LIFETIME_CAP_MINOR` is read and never used, though `COMPLIANCE.md` rule 7
says the code enforces it. The bots have never been live, so nothing was spent. The README says so; the code is as it was.

## [2026-12-25] built | Task 61: the workshop's share card has one source

`og-image.svg` and the code that drew it are gone from `sites/auto-service`; the PNG, captured from
`scripts/og-card.html`, is the only card. The built site is otherwise the same, byte for byte.
[Task 61](briefs/done/61-the-workshops-share-card-has-one-source.md).

## [2026-12-25] built | Task 62: the raw HTML parser moves to 9.2.2

`hast-util-raw` 9.1.0 to 9.2.2 in both lockfiles, and nothing else. A raw HTML block in Markdown that ends in text keeps
its text now; the docs build dropped it before. The seven docs sites read the same.
[Task 62](briefs/done/62-the-raw-html-parser-moves-to-9-2-2.md).

## [2026-12-25] built | Task 63: the words check reads plain text too

A second test in `e2e/floor-words.spec.ts` reads the plain text of every page on the six sites and fails on a word glued
to a bracket, to a comma or a closing mark before it, or run together at a capital. No page had one.
[Task 63](briefs/done/63-the-words-check-reads-plain-text-too.md).

## [2026-12-25] built | Task 64: the parish's pages are read for glued words

`churchix/e2e/floor-words.spec.ts` reads every page of the parish for words that lost their space, and found none. The
SMS sentence, which no page shows yet, has the space it lacked.
[Task 64](briefs/done/64-the-parishs-pages-are-read-for-glued-words.md).

## [2026-12-25] built | Task 65: the prayer form has a test with an address set

The parish's browser tests start a second server with a made-up address, fill in the prayer form and read the mail the
browser is asked to open. The page didn't change.
[Task 65](briefs/done/65-the-prayer-form-has-a-test-with-an-address-set.md).

## [2026-12-25] built | Task 66: without scripts the parish gives its address, not a form

On the parish's contact page, with an address set and no scripts, one sentence with the address stands where the prayer
form was: its own submit opened an empty mail. It looks as drawn, and nothing changes with scripts on.
[Task 66](briefs/done/66-without-scripts-the-parish-gives-its-address-not-a-form.md). Waits on a deploy of churchix.

## [2026-12-25] built | Task 67: the decisions page gets room and the README its rows

Four sections about where docs live moved whole from `decisions.md` to
[decisions-docs.md](wiki/decisions-docs.md). The README and `docs/` name every vendored folder, seven sites and the six
under `e2e/`. Two stray cache folders are gone.
[Task 67](briefs/done/67-the-decisions-page-gets-room-and-the-readme-its-rows.md).

## [2026-12-25] fix | The footer test reads the sentence that is there

tavi's footer has a sentence in place of the dashed box since task 44, and the test still looked for the box. `docs/architecture.md`
counts the nineteen dossiers that are there.

## [2026-12-25] todo | Two tavi tests count too few frames on the laptop

[The todo](todos/two-tavi-tests-count-frames-too-low-here.md) has the numbers.

## [2026-12-27] todo | Task 68 filed: the open todos become briefs

The owner had the Backlog's open todos read on 2026-12-27 and asked for every item to be built, with two rules: stored
data stays as it is, and a person sees no difference without an approved drawing. Each item was checked again in the
code before it became a brief. Nothing was built.

- [Task 68](briefs/done/68-tavis-frame-and-tick-tests-ask-what-the-page-decides.md), Tavi's tests of frames and ticks
  ask for what the page decides, not for what the machine manages: tavi's frame and tick tests no longer depend on how
  fast the machine draws.

## [2026-12-27] built | Task 68: Tavi's frame and tick tests ask for what the page decides

The browser tests of the watch site turn the frames by hand, read each tick by the time it is planned for, and compare
the reserve with the figure's own clock. Three of them leave out the 3D painting, which held the page's thread for up to
0.7 s on a busy laptop. The site didn't change.
[Task 68](briefs/done/68-tavis-frame-and-tick-tests-ask-what-the-page-decides.md).

## [2026-12-29] todo | Tasks 69 to 70 filed: the open todos, sorted

Every open todo was read against today's code. What was already repaired is closed, what waits on something outside
stays, and the rest became these briefs. Nothing was built.

- [Task 69](briefs/done/69-watch-site-tests-pass-on-a-busy-laptop.md), The watch site's browser tests pass on a busy
  laptop: tavi's browser tests get 120 seconds each and paint 3D only where a test looks at it.
- [Task 70](briefs/done/70-ticks-keep-their-beat-after-a-hold-up.md), The ticks stay on the beat after the page was
  held up: at 1× the watch site's ticking keeps its beat when the page was held up for over a second.

## [2026-12-29] built | Task 69: The watch site's browser tests pass on a busy laptop

A test of the watch site has 120 seconds, and only the five tests that look at the 3D view paint it. Two tests had
leaned on the slow painting and wait for what they read now. The whole suite of the site is green in one run, for the
first time since task 68. The click test now also asks that the clicked part keeps its colour. The site didn't change.
[Task 69](briefs/done/69-watch-site-tests-pass-on-a-busy-laptop.md).

## [2026-12-29] built | Task 70: The ticks stay on the beat after the page was held up

At 1× the ticking of the watch site goes on where the old beat says when the page was held up for over a second. The
figure that the sound follows then has a second to note its clock again. A clock that has stopped still ends the ticks,
and 1/10 and 1/100 work as before. Deploy step: tavi.
[Task 70](briefs/done/70-ticks-keep-their-beat-after-a-hold-up.md).

## [2026-12-31] maintenance | mise.toml beside .nvmrc

`mise.toml` names Node 26.15.0 beside `.nvmrc`, because mise doesn't read that file by itself. `mise install` and
`nvm install` now give the same Node, and a change of the version changes both files.
The same pair is in `churchix/`.

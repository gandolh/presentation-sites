# Task 47: ImbatranimOS, a page for what it is today

**Depends on:** nothing in this repo. Reads the ImbatranimOS repository at `1a54e91` or later, and runs it.

**Builder:** Opus: a new English site, a design stop with the owner between the sketches and the build, and copy that
has to match what the OS does.

**Before you start:** run `brief-board guide`.

## Context

ImbatranimOS is the owner's web desktop: one Docker container running Alpine Linux, used through a Windows 7-style
desktop in a browser tab, with a real shell, real files and real processes. It has a README and a docs site but no page
that tells a stranger what it is and how to run it. The owner asked for one on 2026-12-14, here, and said: "In the
presentation sites we should present what it is for now. It might suffer some changes of direction in the future."

Read, in this order:

1. [research-imbatranimos-site.md](../../wiki/research-imbatranimos-site.md): what ImbatranimOS is today, ten
   comparable projects, the seven patterns the page takes from them, and the owner's two direction ideas that stay off
   the page.
2. The ImbatranimOS repository at the commit you build against: `README.md`, `docs/`,
   `ImbatranimOS/infrastructure/README.md`, `ImbatranimOS/infrastructure/docker-compose.yml`, `marketplace/README.md` and `corpus/wiki/overview.md`. The page's facts come
   from there and from step 2's run, never from this brief's summary.
3. [Brief 09](../done/09-tavi-the-workspace-the-shell-and-the-checks.md) and
   [decisions-tavi.md](../../wiki/decisions-tavi.md): the last new English site, its workspace and its exceptions to the
   repo's rules. Copy its patterns, not its look.
4. [docs/adding-a-site.md](../../../docs/adding-a-site.md): the checklist. This brief does steps 1 to 5, 7 and 8.

## Decisions

### Settled (owner, 2026-12-14)

- **The page presents what ImbatranimOS is now.** Every claim on it is true on ImbatranimOS's `main` at the commit the
  build names. When the OS changes direction, the page changes with it.
- **It lives in this repo**, as a new site.
- **Off the page:** installing ImbatranimOS as a program (a published image or an installer) and streaming an
  installed game to the browser. The owner raised both the same day as ideas for ImbatranimOS itself; the research page
  says what each would take.

### The planner's calls (the owner can change any of them at the design stop)

- **One page, English, one look.** The repo's copy rule gets an ImbatranimOS exception, as tavi's did: English, and
  English prose skills may run over it. The look comes from the design stop; the default is the OS's own, Apricot
  (cream and peach, rounded corners, Figtree, light), so the page and the product look like one thing.
- **Where it lives in the repo:** `sites/imbatranimos`, package `imbatranimos-site`, root scripts `imbatranimos:*`. Base
  from `PUBLIC_BASE`, origin from `PUBLIC_SITE` with the `https://example.com` fallback
  ([decisions.md](../../wiki/decisions.md)).
- **No live demo.** The OS has one owner and a real shell, so a public instance would hand strangers a shell. The page
  says that in a sentence and shows real captures instead.
- **Real captures, not a drawn desktop.** No HTML imitation of the desktop on the page: the OS's first rule is that it
  is real, not simulated, and an imitation would read as a demo. Captures come from a local run with made-up data, the
  way ImbatranimOS's own `docs/images/shots.md` makes them.
- **Today's install, verbatim.** The commands are the ImbatranimOS README's, character for character, with what you
  need first and what the first visit asks.
- **"From your other devices" says what is true.** The compose file publishes on `127.0.0.1`, so out of the box the
  desktop opens only on the computer that runs it. Reaching it from a phone or another computer means changing that
  binding or putting a reverse proxy in front, and off `localhost` the Browser app needs HTTPS. Link the ImbatranimOS
  doc that covers each. Don't copy `ImbatranimOS/infrastructure/README.md`'s "LAN use works with zero config" line: it predates the
  loopback binding.
- **What it isn't, stated:** one owner and no other accounts, no sudo, no two-factor sign-in, not a remote desktop of
  your own computer, no public demo. The README's own list.
- **No docs site.** ImbatranimOS has one at `/imbatranim-os/docs/`; the page links to it and to the repository.
- **No star counts** and no third-party request: fonts through Fontsource, no analytics, no embedded video.
- **The captures are committed.** They show made-up data, not business photos, so the mock and real image split
  ([decisions.md](../../wiki/decisions.md)) has nothing to hide here. They still resolve by logical name through
  `src/content/images.ts`.

### Open, for the owner at the design stop

1. **The path.** `/imbatranim-os/` is the project's address today: it redirects to the owner's desktop (moved to its
   own subdomain on 2026-10-22, live once deployed) and holds the docs at `/imbatranim-os/docs/`. The page there would
   be what a visitor following that address expects, but it needs a vps-deploy change and the desktop living only at
   its subdomain. `/imbatranimos/` is free, but one hyphen away from the desktop's path. Recommended:
   `/imbatranim-os/`, once the desktop's subdomain is live. The build doesn't wait on this: the base comes from
   `PUBLIC_BASE`.
2. **The look**: the two directions from step 3.

## Files you OWN

- `sites/imbatranimos/` (new): `package.json`, `astro.config.mjs`, `tsconfig.json`, `README.md`, `PRODUCT.md`,
  `DESIGN.md`, `public/favicon.svg`, `public/images/`, `docs/shots.md`, `src/layouts/Base.astro`,
  `src/pages/index.astro`, `src/styles/global.css`, `src/components/`, `src/content/images.ts`, `src/content/page.ts`
- `design/imbatranimos/` (new): `claims.md`, the two directions, the sketches and the owner's pick, the way
  `design/tavi/` holds tavi's
- Root: `package.json` (scripts), `package-lock.json`, `eslint.config.mjs`, `knip.config.js`,
  `scripts/check-fast.mjs`, `scripts/conventions.json`, `.vscode/launch.json`, `CLAUDE.md` (the opening paragraph,
  the Commands list, the copy rule), `.claude/rules/sites.md` (the copy line), `docs/README.md` (the site table),
  `README.md` (the table at the top, once it is live)
- `e2e/playwright.config.ts`, `e2e/mobile-menu.spec.ts` (only if the page has a phone menu), `e2e/imbatranimos.spec.ts`
  (new)
- Corpus: `wiki/decisions-imbatranimos.md` (new), `wiki/status.md`, `wiki/overview.md`, `log.md`

## Files you must NOT touch

- The other sites, `churchix/`, `vendor/house-style/`, the other folders under `design/`.
- The ImbatranimOS repository. Read it, run it, take captures. A fix it needs (the LAN line in
  `ImbatranimOS/infrastructure/README.md`, for one) goes to the owner in the outcome.

## Steps

1. **Read** the four sources in Context.
2. **Run it and list the claims.** From a fresh clone of ImbatranimOS's `main`, run it the way its README says, on
   `localhost`, and set the machine up with made-up details. Time the first build and note the RAM and disk the
   container uses at rest and with one Linux app open: those are the page's requirements. Check every fact the page
   will state against the run: the app count, the Marketplace groups, a Linux app install, the phone layout, the
   loopback binding, the first-visit setup. Write `design/imbatranimos/claims.md`: each claim, the file or the step of
   the run that shows it, and the commit.
3. **Two directions, sketched.** Follow the hallmark skill (it is for new pages). Direction A wears the OS's own
   Apricot look. Direction B is the boldest answer that still puts the install and the facts first. Both draw the one
   page from one content fixture built from `claims.md`, at 1280 x 800 light and 390 x 844, with the Floor checks
   (contrast, focus, overflow). Keep them in `design/imbatranimos/`.
4. **Stop for the owner.** Show both sketches, `claims.md` and the open questions. Build only the direction the owner
   picks, with their answers. The brief-board guide says how to park a brief on a question.
5. **The workspace**, by `docs/adding-a-site.md` steps 1 to 5 and 7, as brief 09 did for tavi: the repo's exact pins
   (read them from the root lockfile and tavi's `package.json`), the Node range the other sites carry, Astro's strict preset with the house
   flags and `noUncheckedIndexedAccess`, the wiring into every check, a free port in `e2e/playwright.config.ts`.
6. **The page**, in the picked direction. A suggested order, which the design may change:
   1. **The first screen:** the name, the one line (the README's "A small Linux computer whose screen is a browser
      tab" unless the owner picks another), a capture of the desktop, "Run it" (to the install) and the repository.
   2. **What makes it real**, in three facts: a real shell, real files in a volume, your own machine, set against web
      desktops that keep files in browser storage.
   3. **A tour:** Terminal, Files, System Monitor, the Marketplace, a Linux app in a window, the phone. Each caption
      says what is real in the picture.
   4. **Run it:** what you need (Docker with Compose, the measured RAM and disk, the first build's time), the three
      commands with a copy button, the address, and the first visit, which sets the owner's name and password.
   5. **From your other devices:** what is true today, from the decisions above.
   6. **What it isn't**, and why there is no demo.
   7. **The footer:** the name's joke, the status ("v1, a personal project, still changing"), AGPL-3.0, the
      repository, the docs.
   All copy lives in `src/content/page.ts`, so a change of direction is an edit to one file.
7. **The captures**, from step 2's run: the desktop in motion, Terminal, Files, the Marketplace, a Linux app, the phone.
   Made-up data only. Any address shown is `localhost` or a documentation address (`192.0.2.0/24`), never a real one.
   WebP for stills. The motion is a muted, looping video with a poster still, fetched only when motion is allowed (the
   pattern subcort's step pictures use), not the README's GIF. `sites/imbatranimos/docs/shots.md` says how each was
   taken and at which commit.
8. **The site's docs**: `DESIGN.md` from the picked direction, in the shape the hallmark skill's design-md reference
   gives; `PRODUCT.md` (who it is for: people with Docker who want a small computer of their own in a tab; the one
   thing: see what it is and run it; principles: true today, real captures, the install first; anti-references: a SaaS
   landing page, a fake desktop in the page); `README.md` (what it is, how to run and build it).
9. **`e2e/imbatranimos.spec.ts`**: each in-page link lands; each copy button copies exactly the text shown; the video
   doesn't load under reduced motion and the poster shows; every request stays on the origin.
10. **The repo's own text**: root `CLAUDE.md` (the site in the opening paragraph and the Commands list; the copy rule's
    exception), `.claude/rules/sites.md` (the same), `docs/README.md`'s site table. Corpus:
    `wiki/decisions-imbatranimos.md` (the calls as built, the owner's answers, what was rejected), `status.md`,
    `overview.md`, a `log.md` entry.

## Acceptance

- [ ] `design/imbatranimos/claims.md` lists every claim on the page with where it was checked, and the owner read it
      at the stop.
- [ ] The install commands on the built page are character for character the ImbatranimOS README's at the commit named
      in `claims.md`.
- [ ] `npm run check` exits 0 with the new site in every step: `astro check`, ESLint, Prettier, knip,
      dependency-cruiser, `check-base-ui` strict, `check-structure`.
- [ ] `PUBLIC_BASE=/imbatranim-os npm run imbatranimos:build` builds. Every `src` and `href` in the built
      `index.html` that loads a file starts with `/imbatranim-os/`, and the canonical reads
      `https://example.com/imbatranim-os/` when `PUBLIC_SITE` is unset.
- [ ] `SITES=imbatranimos npx playwright test -c e2e` passes: the Floor specs (contrast, focus, motion, overflow at
      390 px) and `imbatranimos.spec.ts`.
- [ ] A `git grep` over `sites/imbatranimos` and `design/imbatranimos` for the real domain, a machine path, a username
      other than `imbatranim` and a private address finds nothing (type the patterns at the prompt; never write them
      into the repo).
- [ ] The outcome lists the page's weight: the first screen's bytes, and the video's, fetched only with motion allowed.
- [ ] `bash corpus/lint.sh` passes.

## Owner steps

- The design stop (step 4): pick a direction, answer the path.
- A vps-deploy stack for the site at the picked path, and `node cli.ts imbatranimos deploy` from the vps-deploy
  checkout. At `/imbatranim-os/`, also the change that stops that path redirecting to the desktop.
- Any ImbatranimOS fix the outcome lists.

## Owner decisions

- Settled 2026-12-14 (owner): a page for what it is now, in this repo, with the install-as-a-program and game-streaming
  ideas off it.
- Settled 2026-12-14 (planner, the owner can change them at the stop): English, one page, one look, no live demo, real
  captures, today's install verbatim, the network section as written above, no docs site, `sites/imbatranimos`.
- Open: the path and the look, at the stop.

## Outcome (2026-12-22)

Built from sketch A in `sites/imbatranimos`, against ImbatranimOS `2e39f040` (version 1.676.0). Ready for deploy. The
owner's answers and the build's own calls are in
[decisions-imbatranimos.md](../../wiki/decisions-imbatranimos.md); where the page differs from the sketch is the last
section of the site's [DESIGN.md](../../../sites/imbatranimos/DESIGN.md).

- **Claims:** all 34 checked again at `2e39f040`. The README errors listed on 2026-12-18 are fixed there. The image is
  still 338 MB. Memory was read again, four times at rest and five with Firefox open, and the page now says "up to".
  The first build's 194 s and the disk of a new machine keep their 2026-12-18 date.
- **Install:** the three lines in the built page equal the README's at `2e39f040`, compared by script.
- **Captures:** six stills and a 7.8 s recording, all from one run on 2026-12-22 with made-up data
  ([shots.md](../../../sites/imbatranimos/docs/shots.md)).
- **Weight:** the first screen is 218 KB before compression: the page 10 KB, its stylesheet 17 KB, three font files
  52 KB and the desktop still 139 KB. The other five stills add 306 KB as the visitor nears them. The recording is
  279 KB more, fetched only when motion is allowed.
- **Checks:** `npm run check` exits 0. `SITES=imbatranimos npx playwright test -c e2e`: 20 passed. The lowest text
  contrast is 4.87:1. With `PUBLIC_BASE=/imbatranim-os` every file the page loads starts with `/imbatranim-os/`, and the
  canonical is `https://example.com/imbatranim-os/`.
- **Two faults the shared specs didn't catch**, found in the screenshots and now covered by the page's own spec: on a
  phone the clone line pushed the page to 429px wide, and at 1920px "ImbatranimOS" broke before its last letter.
- **The grep** for a domain, a machine path, a private address and a user name finds only the repository's address, in
  `page.ts` twice and in `claims.md` once. The owner asked for it (2026-12-22).
- **Differs from the plan:** no change to `knip.config.js` or `e2e/mobile-menu.spec.ts` was needed (the page has no
  phone menu), and the root `README.md` gets its row once the page is live.

**Owner steps**

1. A vps-deploy stack for `sites/imbatranimos` at `/imbatranim-os/`: the bare path stops redirecting to the desktop, and
   `/imbatranim-os/docs/` stays served. Then `node cli.ts imbatranimos deploy` from the vps-deploy checkout.
2. Once it is live, its first screen in the table at the top of `README.md`, and "not deployed yet" out of the root
   `CLAUDE.md`, `docs/README.md` and the site's README.
3. ImbatranimOS's own text still places the desktop under `/imbatranim-os`: its `README.md` (the Status line),
   `ImbatranimOS/infrastructure/README.md` (line 182) and a comment in
   `ImbatranimOS/infrastructure/docker-compose.yml`.

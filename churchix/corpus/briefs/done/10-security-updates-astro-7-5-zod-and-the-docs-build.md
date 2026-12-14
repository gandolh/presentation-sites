# Task 10: Security updates: Astro 7.5, zod and the docs build

**Depends on:** Step 1 waits for my-personal-skills 70 (house-style 1.9.0); the other steps don't.

**Builder:** Sonnet: pinned versions and the checks that prove them.

**Before you start:** run `brief-board guide`.

## Context

The parish site is built with an Astro that has two known faults, both in features it doesn't use, and `zod`, which checks its content files, can run out of memory on a large list. This brief takes `npm audit` from 52 findings to zero and shows that the site didn't change.

It comes from an audit of every dependency in the estate on 2026-12-12. A package moves for one of three reasons: a known fault, the end of its support, or a fix this repo needs. A newer version alone is not a reason.

## What reaches the running app

Nothing a visitor gets is affected: the site is plain files. Most findings are in the docs site's build.

## What changes

| Folder | `npm audit` today | After |
|---|---|---|
| root | 52 (2 critical, 24 high, 26 moderate) | 0 |

The After column was tested on a copy of each lockfile. On 2026-12-12 that lockfile also went through an install, the typecheck, the tests and a build in a container on Node 26.15.0; Task 11 has the result. No lint, no image build and no run on Node 24 yet; that is this brief's job.

| Package | Now | To | Where | Why |
|---|---|---|---|---|
| `astro` | 7.3.5 | 7.5.1 | `apps/parohia-harlesti-bacau/package.json` | the Node adapter's image endpoint could read a sibling folder; attribute injection in dynamic tag names |
| `zod` | 4.6.5 | 4.6.7 | `packages/schemas/package.json` | memory exhaustion while validating a large constrained list |

Add to `overrides` in the root `package.json`, keeping the entries already there:

```json
{
  "sockjs": {
    "uuid": "^11.1.1",
    "websocket-driver": "^0.8.3"
  },
  "css-what": "^8.1.0"
}
```

- `sockjs`: the docs' dev server (`websocket-driver`, **critical**, `uuid`)
- `css-what`: a crafted CSS selector overflows the parser, under the docs' build tools

These follow inside the ranges the lockfile already allows: `body-parser` 1.20.9, `cross-spawn` 7.1.2, `css-what` 8.1.0, `fast-uri` 3.1.9, `follow-redirects` 1.16.3, `http-proxy-middleware` 2.0.12, `image-size` 2.3.0, `joi` 17.13.9, `minimatch` 11.0.12, `postcss` 8.5.35, `serialize-javascript` 7.1.5, `source-map-js` 1.3.0, `terser` 5.51.4, `undici` 8.14.1, `websocket-driver` 0.8.3, `ws` 7.5.15 and 8.23.2.

## Decisions

All settled. None is open.

- **Node 26 comes next, in Task 11.** This one still runs on Node 24.
- **If one new version breaks something a small change can't fix, leave that one at its old version**, finish the rest, and say so in the outcome and in a todo. Nothing here is worth a rewrite.
- **Never `npm audit fix --force`.** What it offers here are downgrades.

## What to do

1. House-style first, as its own commit: `npm run house-style:sync -- house-style-v1.9.0`, then `eslint` 10.17.0 and `typescript-eslint` 8.75.0 in the `package.json` beside it. Fix what the newer lint finds without lowering a rule.
2. Set the versions and the overrides above. Then `npm install --ignore-scripts`, and `npm update --ignore-scripts serialize-javascript postcss-selector-parser css-what websocket-driver minimatch image-size uuid`, because a plain install keeps the old copies the lockfile already holds. Then `npm audit fix --ignore-scripts`.
3. Run `npm run check` at the root, and the docs build in `docs-site`.

## Files you OWN

- Every `package.json` named above, and `package-lock.json`
- `vendor/house-style/`, through the sync only
- `corpus/wiki/status.md`, the pages that name a version, `corpus/log.md`

## Files you must NOT touch

- The app's source, except where a new version's types or lint force a change. Name each one in the outcome.
- The lint rules and the compiler's flags, and any `.env`

## Acceptance

- `npm audit` reports 0, and `npm ci` passes with install scripts still blocked.
- The checks of the last step all exit 0, and the docs build reports no broken link.
- The site built before and after: the two `dist/` folders differ only in hashed file names and the generator's version.
- The outcome names the owner step: deploy `churchix` and its docs.
- `bash corpus/lint.sh` is clean.

## Outcome (2026-12-14)

Built on Node 24.22.1 in commits 610acaa (house-style 1.9.0 sync, `eslint` 10.17.0, `typescript-eslint` 8.75.0) and 30200c0
(`astro` ^7.5.1, `zod` ^4.6.7, the `sockjs` and `css-what` overrides, lockfile). The sync wrote `vendor/house-style/`
only; the lint found nothing new, so no rule or source file changed. Then `npm install --ignore-scripts`, the `npm
update` of the named packages and `npm audit fix --ignore-scripts` (no `--force`).

- `npm audit`: 0 findings (the root lockfile; it was 52). `npm ci` with install scripts blocked: exit 0.
- `npm run check`: exit 0 (typecheck, lint, format:check, check:conventions, build). The docs build (`npm run docs -w
  docs-site`) exit 0, "Generated static files", no broken-link warning.
- **Test count: 0 tests in 0 test files.** `npm test` runs every workspace's `test` script and none defines one; the
  gate has no test step. Task 11 compares against that.
- Before and after builds of the site: the same 10 pages and the same files outside `_astro/`; the CSS is
  byte-identical. The HTML differs in the hashed names of the scripts it links, and in the inline Astro island
  scripts, which the new Astro minifies another way (same code, other variable names and quotes). `_astro/` has 18 JS
  files against 17 (a new `rolldown-runtime` chunk). No generator tag is built into the pages. The brief expected
  hashed names and the generator version only, so this goes beyond it, but no visible content changed.
- Not checked: the site's behaviour in a browser.

Owner step: deploy the site and its docs, `node cli.ts churchix deploy` and `node cli.ts churchix-docs deploy`, from
the vps-deploy checkout (once for Task 10 and 11 together).

# Task 45: Security updates: Astro 7.5 and the docs build

**Depends on:** Task 44 (tavi's footer line), so the before pictures include it. Step 1 waits for my-personal-skills 70 (house-style 1.9.0); the other steps don't.

**Builder:** Sonnet: pinned versions and the checks that prove them.

**Before you start:** run `brief-board guide`.

## Context

Six business sites are built with an Astro that has two known faults, both in features these sites don't use. `npm audit` reports 54 findings, most in the six docs sites' build. This brief takes them to zero and shows that no site changed.

It comes from an audit of every dependency in the estate on 2026-12-12. A package moves for one of three reasons: a known fault, the end of its support, or a fix this repo needs. A newer version alone is not a reason.

## What reaches the running app

Nothing a visitor gets is affected: the sites are plain files. The faults are in Astro's Node server and in tag names made from outside text, and the sites have neither.

## What changes

| Folder | `npm audit` today | After |
|---|---|---|
| root | 54 (2 critical, 24 high, 28 moderate) | 0 |

The After column was tested on a copy of each lockfile. On 2026-12-12 that lockfile also went through an install, the typecheck, the tests and a build in a container on Node 26.15.0; Task 46 has the result. No lint, no image build and no run on Node 24 yet; that is this brief's job.

| Package | Now | To | Where | Why |
|---|---|---|---|---|
| `astro` | 7.3.5 | 7.5.1 | the 6 sites' `package.json` | the Node adapter's image endpoint could read a sibling folder; attribute injection in dynamic tag names |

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

- **churchix has its own lockfile and its own brief** (churchix 10).
- **Node 26 comes next, in Task 46.** This one still runs on Node 24.
- **If one new version breaks something a small change can't fix, leave that one at its old version**, finish the rest, and say so in the outcome and in a todo. Nothing here is worth a rewrite.
- **Never `npm audit fix --force`.** What it offers here are downgrades.

## What to do

1. House-style first, as its own commit: `npm run house-style:sync -- house-style-v1.9.0`, then `eslint` 10.17.0 and `typescript-eslint` 8.75.0 in the `package.json` beside it. Fix what the newer lint finds without lowering a rule.
2. Set the versions and the overrides above. Then `npm install --ignore-scripts`, and `npm update --ignore-scripts serialize-javascript postcss-selector-parser css-what websocket-driver minimatch image-size uuid`, because a plain install keeps the old copies the lockfile already holds. Then `npm audit fix --ignore-scripts`.
3. Run `npm run check` at the root, and the docs build in each `sites/*/docs-site`.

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
- Every site built before and after: the two `dist/` folders differ only in hashed file names and the generator's version. List any other difference.
- The check's bot pages and tavi's tests pass. No whole-site screenshot run is needed if the build comparison is clean.
- The outcome names the owner step: deploy `saloon`, `subcort`, `tractari`, `auto-service`, `design-study` and `tavi` and its docs.
- `bash corpus/lint.sh` is clean.

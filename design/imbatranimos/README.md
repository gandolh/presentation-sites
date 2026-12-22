# ImbatranimOS page: two directions, and the owner's pick

The design record for brief 47's page about ImbatranimOS. Two sketches draw the same copy from one fixture, with real
captures from a run of ImbatranimOS at commit `d0ef96a3` on 2026-12-18.

**The owner picked direction A, Apricot, on 2026-12-22.** The site in [`sites/imbatranimos/`](../../sites/imbatranimos/)
is built from it. Its split hero, the weak point `direction-a.md` names, was kept as drawn. Direction B, the install as
the sign at the door, was rejected and stays here as the road not taken.

The sketches, `content.mjs` and `captures/` are the 2026-12-18 record and don't change. The site has its own copy
(`sites/imbatranimos/src/content/page.ts`) and its own captures, taken again at `2e39f040`. `claims.md` is the one file
here that moves with the site.

## What is here

| Path | What it is |
| --- | --- |
| `claims.md` | Every fact the page may state, numbered C01 to C34, each with where it was checked (the run, or the source at the commit), the README's install verbatim, how the run differs from the README, the measured numbers, and which claims each part of the page uses. Checked again at `2e39f040` on 2026-12-22 |
| `content.mjs` | The one fixture: every word both sketches show, each entry naming its claims, and the captures with their alt text |
| `captures/*.webp` | Captures from the run, at 2x: the desktop, Terminal, File Manager, Marketplace, Firefox from Nix, the first-visit setup and three phone screens. Made-up owner, `localhost` only |
| `fonts/` | The sketches' fonts, latin subsets: Figtree and Solway (copied from ImbatranimOS's own files) and Chivo Mono (Fontsource 5.3.1). All OFL-1.1 |
| `sketch-a/` | Direction A, "the machine's own look": the OS's Apricot tokens, Solway and Figtree. See `direction-a.md` |
| `sketch-b/` | Direction B, "the install as the sign at the door": Hallmark's dealt Wayfind theme, Chivo Mono, ink plates. See `direction-b.md` |
| `sketch-{a,b}-1280x800.png`, `sketch-{a,b}-390x844.png` | Each sketch's first screen, desktop and phone (phone at 2x) |
| `sketch-{a,b}-full-1280.png`, `sketch-{a,b}-full-390.png` | Each whole page, desktop and phone |
| `floor.md` | The Floor checks on both sketches, written by `gen/floor.mjs` |
| `gen/build.mjs` | Writes both sketches' `index.html` from `content.mjs` |
| `gen/serve.mjs` | A static server for this folder, so the sketches load their fonts and captures over http |
| `gen/shoot.mjs` | Renders the PNGs above |
| `gen/floor.mjs` | Checks contrast, overflow, the fold at 1280 x 800, focus rings, the copy button, requests, reduced motion and no-JS |

To rebuild, from this folder: `node gen/build.mjs`, then `node gen/shoot.mjs` and `node gen/floor.mjs`. The last two
take Playwright from the repo's own `node_modules`. Opening `sketch-a/index.html` straight from disk works too.

## Which file wins

1. `claims.md`, for the facts. A fact not in it doesn't go on the page.
2. The site: its `page.ts` for the words, its `DESIGN.md` and `global.css` for the look. `DESIGN.md` lists where the
   built page differs from sketch A.
3. The sketches and the PNGs, which show what the owner saw when they picked.

## The sweep, at hand-back

- Hallmark's `sloplint --render`: A 0 FAIL, 0 REFLEX, 1 WARN; B 0 FAIL, 0 REFLEX (3 waived, 44c twice and 79, with
  their reasons in the stamp), 1 WARN, 1 dismissed (23).
- The WARN on both is gate 58, words on one 1440 x 900 screen: A 94 where the tour meets the install band, B 91 across the measured board and the section after it.
  Confirmed, not cut further: the words there are the commands and the measured numbers.
- `gen/floor.mjs`: every check passes on both (`floor.md`).
- Hallmark's fresh-context reviews (hero and finish) did not run: a builder can't start a reviewer here.

## What the sketches left open, and the answers

The owner answered on 2026-12-22.

- **The repository's address.** The page shows and links the real one, and the clone line is the README's own. Both
  sketches show a dashed slot in its place.
- **The path.** `/imbatranim-os/`. The desktop has its own host now, and the project's docs stay at
  `/imbatranim-os/docs/`.
- **The captures.** All taken again at `2e39f040`, after the new app icons
  (`sites/imbatranimos/docs/shots.md` says how).
- **The Firefox capture.** It shows a text file from the home folder, not Firefox's welcome page.
- **The `ă` in `îmbătrânim`.** Solway 5.3.1 ships latin only, so the site sets that one word in Figtree, which has a
  latin-ext subset.

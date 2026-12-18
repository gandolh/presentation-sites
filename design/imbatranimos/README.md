# ImbatranimOS page: two directions, for the owner's pick

The design record for brief 47's page about ImbatranimOS. Two sketches draw the same copy from one fixture, with real
captures from a run of ImbatranimOS at commit `d0ef96a3`. The owner picks one; the site is built from that one and the
other stays here as the road not taken. Nothing under `sites/` exists yet.

## What is here

| Path | What it is |
| --- | --- |
| `claims.md` | Every fact the page may state, numbered C01 to C34, each with where it was checked (the run, or the source at the commit), the README's install verbatim, how the run differs from the README, what the README and docs get wrong, and the measured numbers |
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

1. The brief and `claims.md`. A fact not in `claims.md` doesn't go on the page.
2. `content.mjs`, for the words.
3. The picked sketch's `tokens.css` and `page.css`, with its `direction-*.md`.
4. The PNGs, which only show the sketches at those sizes.

## The sweep, at hand-back

- Hallmark's `sloplint --render`: A 0 FAIL, 0 REFLEX, 1 WARN; B 0 FAIL, 0 REFLEX (3 waived, 44c twice and 79, with
  their reasons in the stamp), 1 WARN, 1 dismissed (23).
- The WARN on both is gate 58, words on one 1440 x 900 screen: A 94 where the tour meets the install band, B 91 across the measured board and the section after it.
  Confirmed, not cut further: the words there are the commands and the measured numbers.
- `gen/floor.mjs`: every check passes on both (`floor.md`).
- Hallmark's fresh-context reviews (hero and finish) did not run: a builder can't start a reviewer here.

## What the sketches don't settle

- **The repository's address.** The README's clone line reads `github.com/<owner>/ImbatranimOS.git`, and repo text here
  never names the account. Both sketches copy the line as printed and show the repository link as a dashed fill slot
  (`href: null` in `content.mjs`). The owner gives the public address, or says how the page shows the clone line.
- **The path.** `/imbatranim-os/` (recommended, once the desktop has its own subdomain) or `/imbatranimos/`. The
  footer's docs link assumes the first.
- **The captures are for the sketches.** They come from `d0ef96a3`, before ImbatranimOS's brief 131 icon pack. The site
  build (brief 47, step 7) retakes them from the same set-up machine, and again after the icon pack if the owner asks.
- **The Firefox capture** shows Firefox's own welcome page. The site's capture could open a neutral page instead.
- **The fonts are latin subsets**, so the footer's `ă` in `îmbătrânim` comes from a fallback face (`î` and `â` are in
  the latin files). Figtree and Chivo Mono ship latin-ext subsets on Fontsource; Solway 5.3.1 ships latin only, so in
  A the Romanian word needs Figtree, or a fallback `ă` inside a Solway line.
- **Unused here, kept for the site:** `captures/phone-desktop.webp` (the phone's empty desktop).

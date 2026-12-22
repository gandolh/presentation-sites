---
summary: The calls behind the ImbatranimOS page (sites/imbatranimos, brief 47, built 2026-12-22) - one English page about what the OS does at one commit, in the OS's own Apricot look, served at /imbatranim-os/ beside the OS's docs; the owner's five answers (Apricot over the Wayfind sign, the path, the real repository address, a build against 2e39f040, a neutral Firefox capture), what was rejected, and the calls the build made (no React, a Pause on the recording, no phone menu, memory given as "up to"). Read before changing the page.
updated: 2026-12-22
---

# Decisions: the ImbatranimOS page

The other locked calls are in [decisions.md](decisions.md). The research is
[research-imbatranimos-site.md](research-imbatranimos-site.md), the design record is
[`design/imbatranimos/`](../../design/imbatranimos/README.md), and the system as built is the site's
[DESIGN.md](../../sites/imbatranimos/DESIGN.md).

## What the page is

**2026-12-14** (owner) — A page that presents what ImbatranimOS is now. Every claim is true on its `main` at the commit
the footer names, and [`claims.md`](../../design/imbatranimos/claims.md) says where each was checked. When the OS
changes, the page changes with it. Installing the OS as a program and streaming an installed game stay off the page:
neither exists.

**2026-12-14** (planner, not changed by the owner) — One page, in English. No live demo, because the OS has one owner
and a real shell. Real captures and no HTML imitation of the desktop. The README's install, character for character. No
docs site here: ImbatranimOS has its own. No star counts and no third-party request.

## The owner's answers at the design stop

**2026-12-22** (owner)

- **The look is direction A, Apricot**, the OS's default theme: cream paper, clay accent, Solway and Figtree. The page
  and the product look like one thing. Its split hero is the common layout and was named as its weak point; the owner
  kept it.
- **The path is `/imbatranim-os/`.** The desktop has its own host now. `PUBLIC_BASE` still decides at build time.
- **The repository's real address is on the page**, as a link and in the clone line. It is an exception to the rule that
  repo text never carries the account's name, for this address only.
- **Built against ImbatranimOS `2e39f040`** (version 1.676.0), not the sketches' `d0ef96a3`: the app icons and the
  README had changed, so every capture was taken again and every claim checked again.
- **Firefox is shown on a text file**, not on its welcome page or a real website.

## Rejected

- **Direction B, "the install as the sign at the door"**: Hallmark's Wayfind theme, Chivo Mono, ink plates, with the
  commands on the first screen. The sketch stays in `design/imbatranimos/sketch-b/`.
- **`/imbatranimos/` as the path**: free, but one hyphen away from the address the project already had.

## Calls the build made

**2026-12-22**

- **No React and no Base UI.** The page has two behaviours, the recording and the copy button. Each is a small script in
  its Astro component.
- **The recording has a Pause.** The sketch had a still. A loop longer than five seconds needs a way to stop it. With
  reduced motion the file is never fetched and the button isn't shown.
- **No phone menu.** On a phone the header keeps "Run it" alone, as in the sketch. `e2e/mobile-menu.spec.ts` therefore
  skips this site, through `testIgnore` in `e2e/playwright.config.ts`.
- **Memory is given as "up to".** Readings of the same idle desktop ran from 71 to 109 MB, so one number would claim
  more than was measured.
- **The captures are committed**, with no mock and real split: they show made-up data.
- **`îmbătrânim` is set in Figtree**, since Solway has no `ă`.

The differences from the sketch, one by one, are the last section of the site's DESIGN.md.

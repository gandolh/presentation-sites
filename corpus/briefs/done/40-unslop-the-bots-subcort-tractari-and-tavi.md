# Task 40: Unslop the saloon's bots, subcort, tractari and tavi

**Depends on:** brief 23 (the research); briefs 25 and 27 built the saloon site's and auto-service's rows.

**Builder:** Sonnet ([routing.md](../../routing.md)): text rows, one CSS value, one design doc.

**Before you start:** run `brief-board guide`, then `brief-board show 40`.

## Context

Promoted 2026-12-05 from [the todo](../../todos/unslop-the-ui.md), whose rows for the saloon site and auto-service went to
briefs 25 and 27 on 2026-12-02. What was left: the saloon bots' rows (dashes, ranges, openers), subcort's three dashes
and its legal pages' `0.94rem`, tractari's typed capitals and its "Sunați", tavi's one straight apostrophe, and owner
calls 3 to 8 on [ai-tells.md](../../wiki/ai-tells.md).

## Decisions

All settled. None of them is open.

- **The rows, as the todo words them.** Ranges use the figure dash (U+2012), as the estate writes them.
- **Owner call 3, emoji in the bots: drop the decorative ones**, keep the four menu keycaps that `keywords.ts` answers.
- **Owner call 4, "cu drag", the Meta templates and the ad copy: rewrite at the first template submission.** The three
  `TEMPLATE_BODIES` and `campaigns/presets.ts` are untouched, so their emoji and `Ana Saloon` go then too. The
  other "cu drag" lines stay until that pass.
- **Owner call 5, one name and one voice: the site's name and Ana's first person.** `Unghii by Ana` in place of
  `Ana Saloon` in the replies (the legal name stays in the legal text); "Ne găsești", "Spune-ne", "Ana verifică" read
  "Mă găsești", "Spune-mi", "Verific". The hand-off line keeps her name, "Îți răspund eu, Ana, cât de repede pot.", so
  the person knows the next reply is hers; the opt-out test's pattern moves from "trimitem" to "trimit".
- **Owner call 6, tavi's apostrophes: keep curly**, and the one straight line goes curly (the row).
- **Owner call 7, the four drawn slogans: keep.**
- **Owner call 8, subcort's type ramp: add the steps to `DESIGN.md`**, `big` 24 px and `small` 15 px, with no visual
  change. The legal pages' `0.94rem` moves onto `small` (the look row).

## Files you OWN

- `sites/saloon/marketing/bots/src/bots/{whatsapp/messages.ts,responses/replies.ts,whatsapp/whatsapp.test.ts}`.
- `sites/subcort/src/{pages/zona.astro,pages/index.astro,components/Nav.astro,layouts/LegalLayout.astro}`,
  `sites/subcort/DESIGN.md`.
- `sites/tractari/src/{layouts/Base.astro,content/site.ts}`, `sites/tavi/src/pages/index.astro`.
- Corpus: [ai-tells.md](../../wiki/ai-tells.md), [status.md](../../wiki/status.md), [log.md](../../log.md), the todo.

## Files you must NOT touch

- `src/content/site.local.ts` and `public/images/real/` in any site; the bots' `TEMPLATE_BODIES` and
  `campaigns/presets.ts` (owner call 4).

## Acceptance

- [ ] Each row reads as the todo proposes, with the owner calls above.
- [ ] `npm run check` exits 0; subcort, tractari and tavi build; `bash corpus/lint.sh` passes.

## Owner steps

- `node cli.ts subcort deploy`, `node cli.ts tractari deploy` and `node cli.ts tavi deploy` from the vps-deploy
  checkout. The bots are scaffold code with mock senders and deploy nowhere.
- At the first Meta template submission: rewrite the three template bodies and the ad copy (owner call 4), with the
  site's name and Ana's voice.

## Owner decisions

- Answered 2026-12-05 (owner): "also approved the unslop thing", with the work style "Always pick recommended". Each
  owner call is at its recommendation.

## Outcome (2026-12-05)

Built as briefed. Every Romanian line keeps its facts (hours, prices, place, the three-week hold). The greeting now
introduces Ana, "Sunt Ana și fac manichiură în Târgu-Jiu.", in place of the salon's "Suntem salonul tău de manichiură
din Târgu-Jiu."; "Prețurile noastre orientative" is "Prețuri orientative". The only emoji left in the bots are the
keycaps and the three template bodies' marks.

**Ticket:** none moved; the board was not reachable from this session.
**Commits:** `a14c75e` (sites) and this commit (corpus).
**Checks run:** the bots' typecheck and tests (70 of 70); `npm run check` (exit 0: typecheck, lint, format,
conventions, the bots, tavi's tests); `npm run subcort:build`, `tractari:build`, `tavi:build` and
`subcort:docs`; `bash corpus/lint.sh`.
**Checks skipped:** the e2e specs and screenshots: no spec asserts a changed string, and the research asked for none.
**Owner steps:** the three deploys above; the template rewrite at the first submission.

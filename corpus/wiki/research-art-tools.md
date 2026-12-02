---
summary: Should the sites get art from sprite-gen or anidoodle? Researched 2026-12-01 from reading only, nothing installed. No for both today. sprite-gen makes game sprites only. anidoodle draws raster art, and each site's design already names its art source and rules a raster drawing would break; tavi is the nearest miss. One row per site with the rule that decides it, and when to look again. The owner then asked for a proof of concept on subcort anyway: brief 24 built four step pictures on the home page (2026-12-02), with the bytes, touch-ups and owner items it measured in "The subcort proof of concept".
updated: 2026-12-02
---

# sprite-gen and anidoodle for the sites

The owner asked on 2026-12-01 whether either tool should make art for some of the sites. This page answers from the
tools' source and READMEs and from each site's DESIGN.md or PRODUCT.md. Neither tool was installed or run.

## Verdict

Neither, today.

**The owner's call, 2026-12-01:** a proof of concept on subcort anyway, on the live home page: anidoodle's isometric
pictures for the four steps, with sprite-gen's pixel crew moving in them.
[Brief 24](../briefs/done/24-subcort-step-pictures-by-anidoodle-and-sprite-gen.md) holds the settled calls and the
outcome. The result is below.

## The subcort proof of concept (2026-12-02)

Built and waiting for the deploy. Four isometric cutaways of one tent corner in one yard sit in home plate 02. Each is
a WebP still that a silent 4 s film draws in once, and a pixel crew loops in three of them. The tent comes from
`DEFAULT_MARQUEE` through a JSON file, under a dated exception to the One-Model Rule.

- **anidoodle** made the look the owner approved without a touch-up to any rendered file. `gate.mjs` passes on all four
  films. `ship.mjs` fails them on its motion scanners (the poster dissolve the brief asked for) and on the missing
  critic ledger, a record rather than the bar.
  - Stills: 96 KB in all.
  - Films: 727 KB in all, fetched only with motion allowed, as each picture nears the viewport.
  - Code: a 779-byte script and about 0.8 KB of CSS.
  - Fills: tokens only, from three-tone materials. A scene is TypeScript on the engine's `Iso` kit, so the art stays
    in the repo (`design/subcort-art/`), redrawn by one script from the art folder.
- **sprite-gen** drew the three crew figures in about 23 minutes of machine time. Each needed touch-ups, all scripted:
  - the measurer's tape onto the isometric ground line;
  - the carriers' legs, sprite-gen's G6 and G8 warnings;
  - nothing for the folder.

  Inline as SVG rects, the crew is the heaviest part on the page: 63 KB raw, 4.3 KB of the gzipped HTML.
- **Owed by the owner:** the minutes each tool took, and keep or remove after the deploy. Both are asked on the board.

- **sprite-gen** ([aldegad/sprite-gen](https://github.com/aldegad/sprite-gen), 4.4.0 on 2026-12-01) makes 2D game
  sprites, and its 4.0.0 release removed everything that wasn't a sprite. Its one verb that writes art as code,
  `pixel-draw`, draws pixel art from 8 to 48 px. The rest paints frames with image models on a chroma background and
  packs them into atlases. No site has a sprite, an atlas or a pixel-art look. Its place is game-engine, where it won
  the 16 px icon in a blind trial and then redrew Farm's static art (game-engine briefs 13 and 33).
- **anidoodle** ([alexgreensh/anidoodle](https://github.com/alexgreensh/anidoodle), still at `4ae27d2`, v0.10.1, no
  commits since 2026-11-05) draws stills, loops, films and interactive pieces in code, in styles such as coloured
  pencil, woodcut, risograph and a cyanotype blueprint. What it delivers is PNG, MP4, GIF, WebM, APNG or a canvas
  player. The README names no SVG export, and the one SVG tool in its tree, `brandsvg.mjs`, reads brand marks in. How
  the engine works is on my-personal-skills' `corpus/wiki/anidoodle.md`.

The four business sites were redesigned on the estate board on 2026-11-13, and the owner approved tavi's design on
2026-11-24. Each of those designs, and design-study's and churchix's own rules, already names where the art comes from.
anidoodle would add a second source: pixels where the site draws SVG or recolours by token, a hand-made line where the
site draws an exact one.

## Per site

| Site | Art today | What decides it |
|---|---|---|
| saloon | Ana's photographs, SVG mocks as a clone's fallback | "Imagery is the brand" ([DESIGN.md](../../sites/saloon/DESIGN.md)). The marketing bots, still in mock mode, schedule Reels and clips. For a one-chair salon whose Instagram is the shopfront, I'd expect those to show her nails, not drawings. |
| auto-service | A line elevation of a two-post lift (`BayScene.astro`) and one 24 px pictogram set | No photography by decision, the One-Set Rule, and "Nothing loops and nothing large moves", which also rules out the drawing filming itself in ([DESIGN.md](../../sites/auto-service/DESIGN.md)). |
| subcort | Every graphic projected from one marquee model in `draft.ts` | The One-Model Rule. A drawing that doesn't come from `marquee()` breaks it ([DESIGN.md](../../sites/subcort/DESIGN.md)). |
| tractari | Type on asphalt, a three.js scene as a plate, a static SVG map | No photographs. Nothing on the page is waiting for art. |
| tavi | The movement drawn as SVG from one part table, the same table in 3D, the bench from a tool table | The nearest miss. anidoodle's README pitches blueprint cutaways and machines that take themselves apart, which is what tavi is. Still no: the site already takes the movement apart on the page, in SVG and 3D from one tested part table ([decisions-tavi.md](decisions-tavi.md)). An anidoodle piece would be a third renderer, in pixels, that no test holds to that table. |
| design-study | 18 SVG placeholder photographs | The dossiers' prompt descriptors are written for an image model (subject, lighting, palette, texture, framing), and each image treatment is CSS applied to photography ([design-styles.md](design-styles.md)). Generating that imagery later is an image model's job, used directly. anidoodle draws marks, and sprite-gen would only wrap the same models. |
| churchix | A photo in the home hero's arch, or the church glyph in light gold when the parish has none; an icon on the 404 page | A white-label platform: every colour comes from four seeds per church, and a re-skin is a config edit ([DESIGN.md](../../churchix/DESIGN.md)). A raster drawing can't follow the seeds, and a drawn church would not be that parish's church. Its own corpus governs it; read only this far. |

None of the six sites under `sites/` has a 404 page of its own. If one is wanted, draw it from the site's own art (the
lift, the marquee, the movement), so it follows that site's rules.

## When to look again

anidoodle is worth a trial when a new site arrives with no photographs, no single model to draw from, and an
illustrated look agreed on the board: spot art, a hero still, an empty state. Start from step 2 of the anidoodle page,
outside this repo: one still in the agreed style, `gate.mjs`, judged on the page it is for. Only then a brief.

An off-page piece is a separate question: a short film of tavi's movement for sharing, say, which lives nowhere on the
site and so breaks none of its rules. Nobody has asked for one.

sprite-gen has no use here unless a site wants pixel art.

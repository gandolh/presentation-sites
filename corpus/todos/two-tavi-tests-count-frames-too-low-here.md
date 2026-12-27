---
title: Two tavi tests count too few frames on the laptop
created: 2026-12-25
status: closed
tags: [tavi, e2e]
---

# Two tavi tests count too few frames on the laptop

Promoted on 2026-12-27 to [task 68](../briefs/done/68-tavis-frame-and-tick-tests-ask-what-the-page-decides.md), closed the same day.

Seen during task 63, twice, the second time at a load of about 5. Neither the site nor the tests changed since they last passed.

- "the view asks for no frame over 2 s …" wants more than 5 frames in half a second while the view plays, and got 2 to 4.
- "ticks six times a second at 1× …" wants more than 5 ticks a second, and got 2 to 4.

The browser of the tests draws the 3D view with the processor, which a busy laptop slows down. That is a guess. First step: run both alone on
a quiet machine. If they pass, they should ask for what the page decides (frames asked for, ticks per turn of the wheel) and not for
what the machine manages in half a second.

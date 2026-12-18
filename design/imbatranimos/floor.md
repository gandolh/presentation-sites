# Floor checks on the two sketches

Written by `node gen/floor.mjs` (Chromium through the repo's Playwright). The same checks the repo's e2e Floor specs make on a site, run on the static sketches; the site's own specs run in step 9.

## Sketch A

- pass: 1280 x 800: text contrast, lowest 4.87:1
- pass: 1280 x 800: no sideways scroll (scrollWidth minus width 0px)
- pass: 1280 x 800: the name, the line, the action (bottom 527px) and the desktop capture (top 156px) all on the first screen
- pass: 1280 x 800: 9 tab stops, each with a focus ring of 3:1 or more
- pass: 1280 x 800: the copy button copies the README's three lines exactly
- pass: 1280 x 800: every request stays on the origin
- pass: 390 x 844: text contrast, lowest 4.87:1
- pass: 390 x 844: no sideways scroll (scrollWidth minus width 0px)
- pass: 390 x 844: 7 tab stops, each with a focus ring of 3:1 or more
- pass: 390 x 844: the copy button copies the README's three lines exactly
- pass: 390 x 844: every request stays on the origin
- pass: reduced motion: 0 running animations, scroll-behavior auto
- pass: scripting off: 5 sections with their heads, the copy button hidden

## Sketch B

- pass: 1280 x 800: text contrast, lowest 5.97:1
- pass: 1280 x 800: no sideways scroll (scrollWidth minus width 0px)
- pass: 1280 x 800: the name, the line, the action (bottom 491px) and the desktop capture (top 96px) all on the first screen
- pass: 1280 x 800: 8 tab stops, each with a focus ring of 3:1 or more
- pass: 1280 x 800: the copy button copies the README's three lines exactly
- pass: 1280 x 800: every request stays on the origin
- pass: 390 x 844: text contrast, lowest 5.97:1
- pass: 390 x 844: no sideways scroll (scrollWidth minus width 0px)
- pass: 390 x 844: 6 tab stops, each with a focus ring of 3:1 or more
- pass: 390 x 844: the copy button copies the README's three lines exactly
- pass: 390 x 844: every request stays on the origin
- pass: reduced motion: 0 running animations, scroll-behavior auto
- pass: scripting off: 5 sections with their heads, the copy button hidden

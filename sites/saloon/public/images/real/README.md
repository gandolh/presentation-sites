# Real photos

Ana's own photos go here. Git ignores everything in this folder except this file and `.gitkeep`, so they never reach
GitHub. They do reach the live site: that's what they're for.

Save each one as a `.jpeg` with the name of the placeholder it replaces:

| File | Where it shows |
|---|---|
| `hero.jpeg` | The first screen |
| `ana-portrait.jpeg` | *Bună, sunt Ana* |
| `gallery-01.jpeg` to `gallery-06.jpeg` | *Lucrări recente* |

That's all. `npm run saloon:dev` and `npm run saloon:build` pick them up by name, and a missing one keeps its placeholder,
with a warning in the build. Set `REQUIRE_REAL_PHOTOS=1` to make a missing photo stop the build instead. A photo with a new
name also needs a line in [src/content/images.ts](../../../src/content/images.ts).

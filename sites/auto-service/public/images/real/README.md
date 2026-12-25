# Real photos

Empty, and the site works that way: it shows no photos, by the owner's decision, and draws the workshop instead. Git
ignores everything in this folder except this file and `.gitkeep`.

To use a photo later, save it here as `<name>.jpeg`, add the name to `hasReal` in
[src/content/images.ts](../../../src/content/images.ts), and show it in a component with `img("<name>")`. A name that isn't
listed shows the drawing `public/images/<name>.svg`, so that file has to exist too.

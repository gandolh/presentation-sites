# Real photos

Empty: Subcort is a demo about a made-up firm, and it shows drawings instead of photos. Git ignores everything in this
folder except this file and `.gitkeep`.

To use a photo later, save it here as `<name>.jpeg`, add the name to `hasReal` in
[src/content/images.ts](../../../src/content/images.ts), show it with `img("<name>")`, and build with
`PUBLIC_IMAGE_SOURCE=real`. It would then be public on the live site.

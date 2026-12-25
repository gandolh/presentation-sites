# How AXA Tractări is built

Astro builds one static page. All the text and all nine `tel:` links are in the HTML, so the page works with no script.

## The three phone lines

They're a list in [src/content/site.ts](../src/content/site.ts). The first is the main one: it's the orange plate on the
first screen, the number in the header, and the bar at the bottom of a phone
([CallDock.tsx](../src/components/CallDock.tsx)). The header number fills in and the bar shows once the orange plate has
scrolled away, so there's one loud call button at a time.

## The road

[scene.ts](../src/components/hero/scene.ts) builds a tow truck on a winding road from Three.js shapes.
[HeroCanvas.tsx](../src/components/hero/HeroCanvas.tsx) loads it only when the visitor has WebGL and hasn't asked for
reduced motion, and pauses it off screen. Without it, a dark gradient stands in.

## One font that must not be updated

`@fontsource-variable/big-shoulders-display` stays at 5.2.5. Version 5.3.0 dropped the `"./*.css"` entry from the
package's `exports`, so `import ".../wght.css"` no longer resolves and the build fails. The form without the extension
resolves, but TypeScript can't see it as CSS.

The font was renamed upstream, and `@fontsource-variable/big-shoulders` still ships that export. Moving to it means
changing the family name in [src/styles/global.css](../src/styles/global.css), which changes how the page looks. Do it on
purpose, not as part of an update.

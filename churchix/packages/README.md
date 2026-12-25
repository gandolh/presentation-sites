# What parishes share

Nothing in here may name a church. A parish's colours and texts arrive from its own folder.

| Package | What it holds |
|---|---|
| `ui/` (`@churchix/ui`) | Components and page layouts in Astro, four interactive parts in React (copy the IBAN, the prayer list, the map that asks first, the phone menu), and the theme's colours and type |
| `schemas/` (`@churchix/schemas`) | The shape of every content file: site settings, schedule, announcements, campaigns, staff. A build stops when a file doesn't fit |
| `config/` (`@churchix/config`) | The base `tsconfig.json` |

A parish takes them in as `"@churchix/ui": "*"`, through npm workspaces. There's no build step: Astro compiles them with
the site.

`react` and `react-dom` stay peer dependencies of `@churchix/ui`. With two copies of React in a page, the interactive parts
stop working. For the same reason each parish adds `@astrojs/react` in its own `astro.config.mjs`.

More in the wiki: [architecture](../corpus/wiki/architecture.md) and [the design system](../corpus/wiki/design-system.md).

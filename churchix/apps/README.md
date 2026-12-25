# Parishes

One folder per parish. Each is a small Astro site of its own: it builds alone, is hosted alone, and never imports from
another parish. What they share comes from [`packages/`](../packages/README.md).

| Folder | Parish |
|---|---|
| `parohia-harlesti-bacau/` | „Sfinții Trei Ierarhi”, Hârlești, Bacău county |

It's a real parish that had no website, used here as a realistic example. The name, the village, the feast day and the
history are public facts from protoieriabacau.ro. The contact details, the bank account and the priest's name are
placeholders, marked as such.

## What's in a parish's folder

```
astro.config.mjs            the site's address, React and Tailwind
public/                     logo and favicon
src/
  content/
    site.json               name, colours, menu, contact, bank accounts, which features are on
    schedule.json           the week's services and the special ones
    announcements/*.md      one file per announcement
    campaigns/*.md          one file per fundraiser; archived ones don't show
    staff/*.md              the priest and the parish council
  content.config.ts         checks all of it against the shared schemas
  pages/                    this parish's pages, built from shared components
  styles/app.css            loads the shared theme
```

A parish owns its page files. It can change one without asking anyone, and the others don't notice.

## Add a parish

1. Copy `parohia-harlesti-bacau/` and change `name` in its `package.json`.
2. Rewrite `src/content/`: `site.json` first, then the schedule and the rest.
3. Put its logo and favicon in `public/`, and its address in `astro.config.mjs`.
4. Run `npm install`, then `npm run dev -w apps/<folder>`.

To remove one, delete its folder.

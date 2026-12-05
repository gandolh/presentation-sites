---
summary: Brief 29's research for design-study (2026-12-04). Every style gets one library page, /<slug>/library/, with the same twelve components in their states and five screens (landing, pricing, sign-in, account settings, a phone reading list) from one fixture, src/content/library.ts. Five styles join the fourteen: Bento Grid, Pixel Art, Painterly Anime, Y2K Chrome and Material 3 Expressive, each with two dated 2025-26 sources. Liquid Glass, Spatial UI, Skeuomorphism, Claymorphism and Swiss's phone feed get fixes, because six styles share one card-grid skeleton and Glassmorphism and Liquid Glass look alike. The study becomes "Nineteen Renderings". Briefs 31 to 39, the pilot first.
updated: 2026-12-04
---

# design-study: a mockup library per style, and the styles to add

The owner asked on 2026-12-02 for the study to work as "a mockup library for each style", with a Ghibli-like style and
a few more popular ones ([brief 29](../briefs/done/29-design-study-mockup-library-and-new-styles-research.md)). Read on
2026-12-04 from the built site (`npm run design-study:build`, 183 pages, exit 0; 56 screenshots of every feed and one
post at 1280 × 800, every feed at 390 × 844), the dossiers in `sites/design-study/docs/styles/`, and the web pages cited
below. Nothing under `sites/` changed.

## Verdict

- **The library.** One page per style at `/<slug>/library/`. It shows twelve components, each in five states, and
  five screens: four desktop screens and one phone screen. All of it comes from one fixture, `src/content/library.ts`.
  No theme changes the words.
- **The added styles.** Five join the fourteen, so the study becomes nineteen: Bento Grid, Pixel Art, Painterly Anime,
  Y2K Chrome and Material 3 Expressive. Frutiger Aero, editorial serif, the dark glow SaaS look, aurora gradients,
  kinetic type, Memphis and collage were weighed and left out (see below).
- **The fourteen.** Five renderings need a fix, and three of the fixes are structural. Six of the fourteen were built
  as one card grid wearing different surfaces.
- **The name.** "Nineteen Renderings", applied last (brief 39).

## The fourteen, re-read

**One skeleton under six styles.** Skeuomorphism, Neumorphism, Claymorphism, Glassmorphism, Liquid Glass and Spatial
UI share the same feed markup (a card with figure, title, dek and meta). They share the same grid
(`repeat(auto-fill, minmax(19rem, 1fr))`, 21rem in Spatial), the same centred header card with an "All 14 styles" pill,
and the same post card. Their dossiers prescribe it ("Cards on a grid, 19rem"). At 390 px they differ in colour only.
Glassmorphism and Liquid Glass are the closest pair in the study: both are Inter on dark blue and violet orbs with
frosted cards. Spatial is a third dark Inter glass.

Minimalism and Swiss share Inter but not a layout: one is a centred single column, the other a twelve-column grid. That
pair passes. Brutalism, NeoBrutalism, Maximalism, Surrealism, Bohemian and Ethereal match their dossiers' defining
traits.

| Style | What is wrong against its dossier | The fix (rides in the brief that adds its library page) |
|---|---|---|
| Liquid Glass | The chrome is a frosted blur (`--lg-frost: blur(28px) saturate(180%)`), which is Glassmorphism. Refraction exists only on the photo inside the carousel. Apple: the material "reflects and refracts its surroundings", and controls "sit above apps" as their own layer ([newsroom, 2025-06-09](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/)). | A light, clear page with photos edge to edge. The chrome becomes two floating capsules (top toolbar, bottom tab bar) that lens what scrolls under them, and the tab bar shrinks on scroll. No header card. ([35](../briefs/done/35-design-study-library-glassmorphism-liquid-glass-spatial.md)) |
| Spatial UI | A page of cards, not a window. | One glass window holding the feed, a vertical tab-bar ornament off its leading edge and a toolbar ornament under it, on the existing depth ladder. ([35](../briefs/done/35-design-study-library-glassmorphism-liquid-glass-spatial.md)) |
| Skeuomorphism | "Cards on a desk", but the desk is flat grey and the cards plain off-white. Only the leather header carries a material. | The desk becomes walnut, the cards get paper fibre and the pager a physical toggle, all in CSS. The dossier's layout line names the desk. ([34](../briefs/done/34-design-study-library-ethereal-skeuomorphism-neumorphism.md)) |
| Claymorphism | The recipe is right, but the header and every fourth card are white (`--cl-card`). A white inset highlight on white is invisible, so they read as white cards with a violet glow. | No white surface: those cards and the header become lilac, and the underside inset grows until the puff reads at 390 px. ([31](../briefs/done/31-design-study-library-seam-and-the-pilot-swiss-and-claymorphism.md)) |
| Swiss | On a phone the figure and body span `1 / -1` (theme.css, the 48rem rule), which gives one stacked flow. The dossier says "never to a single stacked flow". | At 48rem or narrower, the figure spans columns 1 to 4, the index and date sit in 5 and 6, and the title and dek run across 1 to 6. ([31](../briefs/done/31-design-study-library-seam-and-the-pilot-swiss-and-claymorphism.md)) |

Neumorphism and Glassmorphism keep the card grid. For both, the surface is the style, and Neumorphism's real home,
controls, arrives with its library page. DESIGN.md says no two adjacent styles share a family. Its own table says
otherwise:
- Minimalism and Swiss share Inter;
- NeoBrutalism and Maximalism share Archivo;
- Maximalism and Surrealism share Playfair Display;
- Neumorphism and Claymorphism share Nunito;
- the glass trio shares Inter.

The line changes below.

## What a mockup library holds

Read on 2026-12-04:

- **shadcn/ui** (MIT): 66 components; its blocks are dashboard, sidebar, login, signup and charts.
- **Tailwind Plus**: login-gated. Its category list comes from a third-party listing (tailkits, October 2026).
  - Marketing: hero, feature, CTA, bento grids, pricing, stats, testimonials, FAQs, footers.
  - Application UI: forms with sign-in and registration, toggles, alerts, tabs, pagination, modals, avatars, badges,
    buttons, and settings screens.
  - Paid; that listing says it closed to new customers on 2026-09-09.
- **Untitled UI**:
  - base components: avatars, badges, buttons, checkboxes, dropdowns, inputs, progress, radio groups, select, sliders,
    tags, toggles, tooltips;
  - pages: dashboards, settings, login, sign-up, landing and pricing.
- **Material 3**, from the Compose component list on Android Developers (m3.material.io is script-only): buttons, FAB,
  segmented button, badges, progress, snackbar, tooltips, cards, dialogs, lists, app bars, navigation bar, tabs,
  checkbox, chips, pickers, menus, radio, sliders, switch, search, text fields.
- **Apple Design Resources**: UI kits for iOS 27 and iPadOS 27, macOS 27, watchOS 26 and visionOS 26, in Figma and
  Sketch. The page lists neither their contents nor a licence.
- **Gaps**: the Figma community (HTTP 403) and Google Trends (HTTP 429) refused one fetch each. A search names Google's
  Material 3 Design Kit and Untitled UI's free kit as the most used; those are vendor claims, and no duplicate counts
  were read.

**The set**: each control is in at least three of the four lists that could be read (shadcn/ui, Untitled UI,
Material 3, the Tailwind listing), and each screen is a page example in at least two kits. Apple's kit contents could
not be read.

- **Component sheet, twelve entries**: buttons (primary, secondary, quiet), text field, select, checkbox, radio group,
  switch, slider, tabs, badges and avatars, alerts, progress, dialog.
  - Columns are the states: rest, hover, focus, pressed or selected, and disabled. The text field adds an error state.
  - Tooltip, menus and date pickers are left out: they are hover-only or need a script to show.
- **Five screens**, as *Ratio* would have them:
  1. a members' landing (hero with an email field, three features, a reader's quote);
  2. pricing (three plans, a monthly or yearly switch, three FAQs);
  3. sign-in;
  4. account settings (profile, notifications, membership with progress);
  5. a phone reading list at 390 × 844, with an app bar, tabs, four saved posts and a bottom bar.
  - A dashboard is left out: *Ratio* has no data worth charting.
- **The fixture**, `src/content/library.ts`: every label, value and message. Saved posts and photos are referenced by
  post slug and logical image name, so titles and pictures come from `posts.ts` and the eighteen photographs. Its full
  contents are in [brief 31](../briefs/done/31-design-study-library-seam-and-the-pilot-swiss-and-claymorphism.md).

## The added styles

Each source was read on 2026-12-04. "Nearest" names the existing style a reader could confuse it with, and what differs
on the 390 px feed other than colour.

| Style | Sources (2025-26) | Nearest, and the difference |
|---|---|---|
| **Bento Grid** | [Bubble, "Web Design Trends 2026"](https://bubble.io/blog/web-design-trends/) (2026-07-30): bento grids are an established trend, "a modular layout of differently sized panels". [Netguru, "Web design trends 2026"](https://www.netguru.com/blog/top-web-design-trends) (updated 2026-10-16): "Adopt". Tailwind Plus sells a Bento Grids category. | Claymorphism and Glassmorphism's uniform card grids. Bento tiles come in mixed sizes on a dense two-column grid (a 2 × 2 photo tile, 1 × 1 text and number tiles), flat, without shadows or borders. |
| **Pixel Art** | [GoDaddy, digital design trends](https://www.godaddy.com/resources/skills/digital-design-trends) (2026-02-17): "The Pixel Effect", pixelation as a deliberate graphic tool. [DEV, "Why pixel fonts still slap in 2026"](https://dev.to/hestia_00/why-pixel-fonts-still-slap-in-2026-5bjo) (2026-02-11): on SaaS landing pages and dashboards. Figma's 2026 trends page (undated) lists pixel art under retrofuturism. | Brutalism. A bitmap face, a sixteen-colour palette, stepped pixel corners and pixelated photographs, where Brutalism has Times, blue links and a dot screen. |
| **Painterly Anime** | [University of Sydney](https://www.sydney.edu.au/news-opinion/news/2025/04/03/chatgpt-s-studio-ghibli-style-images-show-its-creative-power.html) (2025-04-03): the viral Ghibli-style images, styles not protected by copyright, artists' consent. [Axios](https://www.axios.com/2025/03/26/chatgpt-images-ghibli-portraits) (2025-03-26, date from the URL; the page refused the fetch): a flood of Ghibli-style portraits. [Webflow's 2026 trends](https://webflow.com/blog/web-design-trends-2026) (2025-12-23, read through a mirror): art merged with UI to signal human craft. | Bohemian's warm paper and Ethereal's softness. Sky blue and meadow green, painted clouds and grass bands, posterised photos with wobbling edges, and a rounded Japanese sans. Bohemian forbids blue. |
| **Y2K Chrome** | [Adobe Express, "Digital Real"](https://www.adobe.com/express/learn/blog/microtrend-digital-real) (2026-08-20): Y2K's technological optimism, "chrome finishes", "holographic gradients". [Setproduct, Y2K UI trends 2026](https://setproduct.com/blog/retro-brutalist-ui-design-2026) (2026-06-05): chrome gradients, glossy buttons, metallic text, lens flares. | Liquid Glass after its fix, and Skeuomorphism. Opaque silver metal and holographic foil, with a wide techno display face, where those have clear lensing glass, and leather and paper. |
| **Material 3 Expressive** | [Google, "Android and Wear OS are getting a big refresh"](https://blog.google/products/android/material-3-expressive-android-wearos-launch/) (2025-05-13): "springy animations", "shape-morphing elements", "emphasized typography". [Dezeen](https://www.dezeen.com/2025/05/28/google-ushers-in-age-of-expressive-interfaces-with-material-design-update/) (2025-05-28). Google Sans Flex has been open source since 2025-11-18. | Claymorphism. Flat tonal fills without shadows, photos cut into the shape library (scallop, clover, pill), heavy emphasised type and a floating toolbar, where Claymorphism has puffy shadows. |

**Left out.**

- Frutiger Aero: the dated coverage is from 2024. Its skies and meadows collide with Painterly Anime, its gloss with
  Skeuomorphism and its glass with Glassmorphism.
- Editorial serif: covered by Bohemian, Ethereal and Surrealism's serifs, and by Swiss and Maximalism's layouts.
- The dark glow SaaS look and aurora gradients: covered by the glass trio.
- Kinetic type: motion only.
- Memphis: no 2025-26 source found.
- Collage: covered by Maximalism.

**Painterly Anime's references.** The studio's background art, chiefly Kazuo Oga's: art director on *My Neighbor
Totoro* (1988) and *Princess Mononoke* (1997), with two art collections (Tokuma Shoten, 1996 and 2005) and the MOT
exhibition of 2007 ([Wikipedia](https://en.wikipedia.org/wiki/Kazuo_Oga)). He paints in Nicker poster colour, about 21
colours such as celeste blue and olive green, on wet paper for the gradations, loosely and impressionistically
([Animation Obsessive](https://animationobsessive.substack.com/p/what-kazuo-oga-thinks-about-when), 2022-11-21).

The prototype ran on all eighteen placeholders. It displaces the photo with low-frequency turbulence, posterises
luminance only (per-channel posterising banded the hues), adds paper grain and a deckled edge, and draws the clouds in
SVG. The recipe, the palette with measured contrast, and the dossier draft are in
[brief 36](../briefs/done/36-design-study-painterly-anime-theme.md).

**Order in `styles.ts`**:

1. Minimalism, Swiss, **Bento Grid**, Brutalism, NeoBrutalism, **Pixel Art**
2. Maximalism, Surrealism, Bohemian, **Painterly Anime**, Ethereal, **Y2K Chrome**
3. Skeuomorphism, Neumorphism, Claymorphism, **Material 3 Expressive**, Glassmorphism, Liquid Glass, Spatial UI

Each new face differs from both neighbours: Geist, Pixelify Sans, M PLUS Rounded 1c, Unbounded with a Verdana body, and
Google Sans Flex. All are OFL-1.1, Fontsource 5.3.x, and all carry ș, ț and ă. Kiwi Maru, Klee One and Zen Maru Gothic
were dropped because they lack them.

## Lines to change

**PRODUCT.md** (brief 31, count-free so the rename doesn't touch them again):

- What it must do: "Render the same twelve posts, the same eighteen photographs and the same mockup library in every
  theme."
- The control variables' lead-in becomes "Four things are identical across every rendering, and changing any of them
  would invalidate the comparison:", and the list gains a fourth: "The mockup library: the same twelve components in the same states and the same
  five screens, with every word and value from `src/content/library.ts`. A theme draws them; it may not add, drop or
  reword one."
- No on-page commentary: "The site is a skin gallery and a mockup library. A library page labels what it shows
  ("Buttons", "Pricing") and explains nothing." The README changes the same way.

**DESIGN.md** (brief 31):

- "every one of the 183 pages" becomes "every page".
- The seams table gains `Library.astro` and `/<slug>/library/`, and `[data-demo-state]`: a sheet specimen's `hover`,
  `focus` or `active`, styled exactly as the live state.
- A short section, "The library page".
- The typography sentence becomes: "Each family is loaded only by the theme that uses it. Neighbours share one only
  where the table shows it:
  - Minimalism and Swiss;
  - NeoBrutalism and Maximalism;
  - Maximalism and Surrealism;
  - Neumorphism and Claymorphism;
  - the glass trio (Inter standing in for Apple's SF, which has no web licence).

  A new style takes a face neither neighbour uses." Brief 38 drops the NeoBrutalism pair once Pixel Art sits between
  them.

## The name

"Nineteen Renderings" (Controller's call, owner may overrule; the alternatives are to keep "Fourteen Renderings" as a
proper name, or to drop the number). Until brief 39, code counts come from `styles.length`, from brief 31 on. The
studyName and the prose keep "Fourteen" until 39 renames them in one pass, checked by a grep. vps-deploy's stack title
and the root README's screenshot are owner steps.

## The brief plan

1. [31](../briefs/done/31-design-study-library-seam-and-the-pilot-swiss-and-claymorphism.md): the seam, the fixture,
   the PRODUCT.md and DESIGN.md lines, and Swiss's library page, then an owner look stop, then Claymorphism's page,
   with both fixes.
2. [32](../briefs/done/32-design-study-library-minimalism-brutalism-neobrutalism.md),
   [33](../briefs/done/33-design-study-library-maximalism-surrealism-bohemian.md),
   [34](../briefs/done/34-design-study-library-ethereal-skeuomorphism-neumorphism.md),
   [35](../briefs/done/35-design-study-library-glassmorphism-liquid-glass-spatial.md): the other twelve, three per
   brief. 35 carries the glass trio's fixes and makes the library required for every style.
3. [36](../briefs/done/36-design-study-painterly-anime-theme.md): Painterly Anime;
   [37](../briefs/done/37-design-study-bento-grid-and-material-3-expressive-themes.md): Bento Grid and Material 3
   Expressive; [38](../briefs/todo/38-design-study-y2k-chrome-and-pixel-art-themes.md): Y2K Chrome and Pixel Art. Each
   is a full theme with an owner look stop on its first page.
4. [39](../briefs/todo/39-design-study-renamed-nineteen-renderings.md): the rename.

Every build brief ends Ready for deploy with `node cli.ts design-study deploy`.

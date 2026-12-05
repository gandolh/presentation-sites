export type StyleSlug =
  | "minimalism"
  | "swiss"
  | "bento"
  | "brutalism"
  | "neo-brutalism"
  | "pixel"
  | "maximalism"
  | "surrealism"
  | "bohemian"
  | "painterly-anime"
  | "ethereal"
  | "y2k"
  | "skeuomorphism"
  | "neumorphism"
  | "claymorphism"
  | "material-expressive"
  | "glassmorphism"
  | "liquid-glass"
  | "spatial";

export type Style = {
  slug: StyleSlug;
  name: string;
  era: string;
  blurb: string;
};

export const styles: Style[] = [
  {
    slug: "minimalism",
    name: "Minimalism",
    era: "1960s — ongoing",
    blurb:
      "Remove until only the argument is left. Space does the work that decoration would have done.",
  },
  {
    slug: "swiss",
    name: "Swiss Design",
    era: "1950s Basel & Zürich",
    blurb:
      "The grid is the design. Objective typography, flush-left, ranged on a baseline nobody is allowed to break.",
  },
  {
    slug: "bento",
    name: "Bento Grid",
    era: "c. 2022 — ongoing",
    blurb:
      "Everything in tiles. Mixed sizes on one dense grid, one idea per tile, the biggest tile for the biggest idea.",
  },
  {
    slug: "brutalism",
    name: "Brutalism",
    era: "Web, c. 2014",
    blurb:
      "Unstyled HTML as a position. Default fonts, raw links, visible structure, zero comfort.",
  },
  {
    slug: "neo-brutalism",
    name: "NeoBrutalism",
    era: "c. 2020",
    blurb:
      "Brutalism after it got a colourist. Hard black outlines, flat offset shadows, primary blocks that shout.",
  },
  {
    slug: "pixel",
    name: "Pixel Art",
    era: "1980s consoles, revived 2026",
    blurb:
      "Everything on a grid of square pixels. Bitmap type, stepped corners, a sixteen-colour palette.",
  },
  {
    slug: "maximalism",
    name: "Maximalism",
    era: "c. 2018 — ongoing",
    blurb:
      "More, deliberately. Clashing type, layered pattern, saturated collage — abundance treated as a design system.",
  },
  {
    slug: "surrealism",
    name: "Surrealism",
    era: "1924 — ongoing",
    blurb:
      "The layout dreams. Impossible scale, floating cutouts, elements that escape the frame they were given.",
  },
  {
    slug: "bohemian",
    name: "Bohemian",
    era: "c. 2015 — ongoing",
    blurb:
      "Handmade warmth. Terracotta and clay, arch shapes, paper grain, type that looks written rather than set.",
  },
  {
    slug: "painterly-anime",
    name: "Painterly Anime",
    era: "Animation backgrounds, 1980s — ongoing",
    blurb:
      "Poster-colour skies and meadows. Flat painted shapes, soft wobbling edges, paper under everything.",
  },
  {
    slug: "ethereal",
    name: "Ethereal",
    era: "c. 2021",
    blurb:
      "Light with the edges taken off. Bloom, low contrast, thin serifs, everything one step from dissolving.",
  },
  {
    slug: "y2k",
    name: "Y2K Chrome",
    era: "c. 1998 — 2004, revived 2026",
    blurb:
      "Millennium optimism in silver. Chrome type, holographic foil, bubbly bevels and sparkles.",
  },
  {
    slug: "skeuomorphism",
    name: "Skeuomorphism",
    era: "2007 — 2013",
    blurb:
      "Pixels pretending to be objects. Stitched leather, bevels, gloss, and a drop shadow under everything.",
  },
  {
    slug: "neumorphism",
    name: "Neumorphism",
    era: "2019",
    blurb:
      "One surface, extruded. Twin light and dark shadows push controls out of the background — or press them in.",
  },
  {
    slug: "claymorphism",
    name: "Claymorphism",
    era: "2021",
    blurb:
      "Inflated and friendly. Huge radii, pastel fills, a puffy double shadow that reads as modelling clay.",
  },
  {
    slug: "material-expressive",
    name: "Material 3 Expressive",
    era: "Google, 2025",
    blurb: "Bold tonal colour, shapes that morph, springy motion and emphasised type.",
  },
  {
    slug: "glassmorphism",
    name: "Glassmorphism",
    era: "2020",
    blurb:
      "Frosted panes stacked in depth. Background blur and a hairline highlight stand in for hierarchy.",
  },
  {
    slug: "liquid-glass",
    name: "Liquid Glass",
    era: "Apple, 2025",
    blurb:
      "Glass that bends light. Real-time refraction, specular highlights that track motion, chrome that morphs.",
  },
  {
    slug: "spatial",
    name: "Spatial UI",
    era: "visionOS, 2023",
    blurb:
      "Flat surfaces given a z-axis. Panels float at measured depths, lit by an ambient room that is not there.",
  },
];

export const styleBySlug = new Map<string, Style>(
  styles.map((s) => [s.slug, s]),
);

export function neighbours(slug: string): { prev: Style; next: Style } {
  const i = styles.findIndex((s) => s.slug === slug);
  if (i === -1) throw new Error(`Unknown style slug: ${slug}`);
  const prev = styles[(i - 1 + styles.length) % styles.length]!;
  const next = styles[(i + 1) % styles.length]!;
  return { prev, next };
}

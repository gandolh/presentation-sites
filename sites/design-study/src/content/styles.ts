export type StyleSlug =
  | "minimalism"
  | "swiss"
  | "brutalism"
  | "neo-brutalism"
  | "maximalism"
  | "surrealism"
  | "bohemian"
  | "ethereal"
  | "skeuomorphism"
  | "neumorphism"
  | "claymorphism"
  | "glassmorphism"
  | "liquid-glass"
  | "spatial";

export type Style = {
  slug: StyleSlug;
  name: string;
  era: string;
  blurb: string;
  library?: boolean;
};

export const styles: Style[] = [
  {
    slug: "minimalism",
    name: "Minimalism",
    era: "1960s — ongoing",
    blurb:
      "Remove until only the argument is left. Space does the work that decoration would have done.",
    library: true,
  },
  {
    slug: "swiss",
    name: "Swiss Design",
    era: "1950s Basel & Zürich",
    blurb:
      "The grid is the design. Objective typography, flush-left, ranged on a baseline nobody is allowed to break.",
    library: true,
  },
  {
    slug: "brutalism",
    name: "Brutalism",
    era: "Web, c. 2014",
    blurb:
      "Unstyled HTML as a position. Default fonts, raw links, visible structure, zero comfort.",
    library: true,
  },
  {
    slug: "neo-brutalism",
    name: "NeoBrutalism",
    era: "c. 2020",
    blurb:
      "Brutalism after it got a colourist. Hard black outlines, flat offset shadows, primary blocks that shout.",
    library: true,
  },
  {
    slug: "maximalism",
    name: "Maximalism",
    era: "c. 2018 — ongoing",
    blurb:
      "More, deliberately. Clashing type, layered pattern, saturated collage — abundance treated as a design system.",
    library: true,
  },
  {
    slug: "surrealism",
    name: "Surrealism",
    era: "1924 — ongoing",
    blurb:
      "The layout dreams. Impossible scale, floating cutouts, elements that escape the frame they were given.",
    library: true,
  },
  {
    slug: "bohemian",
    name: "Bohemian",
    era: "c. 2015 — ongoing",
    blurb:
      "Handmade warmth. Terracotta and clay, arch shapes, paper grain, type that looks written rather than set.",
    library: true,
  },
  {
    slug: "ethereal",
    name: "Ethereal",
    era: "c. 2021",
    blurb:
      "Light with the edges taken off. Bloom, low contrast, thin serifs, everything one step from dissolving.",
    library: true,
  },
  {
    slug: "skeuomorphism",
    name: "Skeuomorphism",
    era: "2007 — 2013",
    blurb:
      "Pixels pretending to be objects. Stitched leather, bevels, gloss, and a drop shadow under everything.",
    library: true,
  },
  {
    slug: "neumorphism",
    name: "Neumorphism",
    era: "2019",
    blurb:
      "One surface, extruded. Twin light and dark shadows push controls out of the background — or press them in.",
    library: true,
  },
  {
    slug: "claymorphism",
    name: "Claymorphism",
    era: "2021",
    blurb:
      "Inflated and friendly. Huge radii, pastel fills, a puffy double shadow that reads as modelling clay.",
    library: true,
  },
  {
    slug: "glassmorphism",
    name: "Glassmorphism",
    era: "2020",
    blurb:
      "Frosted panes stacked in depth. Background blur and a hairline highlight stand in for hierarchy.",
    library: true,
  },
  {
    slug: "liquid-glass",
    name: "Liquid Glass",
    era: "Apple, 2025",
    blurb:
      "Glass that bends light. Real-time refraction, specular highlights that track motion, chrome that morphs.",
    library: true,
  },
  {
    slug: "spatial",
    name: "Spatial UI",
    era: "visionOS, 2023",
    blurb:
      "Flat surfaces given a z-axis. Panels float at measured depths, lit by an ambient room that is not there.",
    library: true,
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

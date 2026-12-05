/**
 * Pixel Art's four icons, drawn by hand on a 12 × 12 grid: "#" is a lit pixel. Each row's runs become one
 * <rect>, so an icon is a handful of rectangles and never anti-aliases.
 */
export const icons = {
  arrow: [
    "............",
    "......#.....",
    "......##....",
    "......###...",
    "......####..",
    "###########.",
    "###########.",
    "......####..",
    "......###...",
    "......##....",
    "......#.....",
    "............",
  ],
  check: [
    "............",
    "............",
    ".........##.",
    "........###.",
    ".......###..",
    "##....###...",
    "###..###....",
    ".######.....",
    "..####......",
    "...##.......",
    "............",
    "............",
  ],
  star: [
    ".....##.....",
    ".....##.....",
    "....####....",
    "############",
    ".##########.",
    "..########..",
    "...######...",
    "..########..",
    "..###..###..",
    ".###....###.",
    ".##......##.",
    "............",
  ],
  bookmark: [
    "..########..",
    "..########..",
    "..########..",
    "..########..",
    "..########..",
    "..########..",
    "..########..",
    "..########..",
    "..###..###..",
    "..##....##..",
    "..#......#..",
    "............",
  ],
} as const;

export type IconName = keyof typeof icons;

/** The lit runs of an icon, one rectangle per run of "#" in a row. */
export function iconRects(name: IconName): { x: number; y: number; w: number }[] {
  const rects: { x: number; y: number; w: number }[] = [];
  icons[name].forEach((row, y) => {
    for (const match of row.matchAll(/#+/g)) {
      rects.push({ x: match.index ?? 0, y, w: match[0].length });
    }
  });
  return rects;
}

/** The icon as a CSS mask: a data-URI SVG of black rectangles, coloured by the element's background. */
export function iconMask(name: IconName): string {
  const body = iconRects(name)
    .map(({ x, y, w }) => `<rect x='${x}' y='${y}' width='${w}' height='1'/>`)
    .join("");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' shape-rendering='crispEdges'>${body}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

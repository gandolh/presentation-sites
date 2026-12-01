export const INK = "#1d2e37";
export const LINE = "#5b6c76";
export const LINE_SOFT = "#a7b3ba";
export const SIGNAL = "#af4316";
export const SHEET = "#fcfdfc";
export const FILL = "#eceff1";

export interface MarqueeSpec {
  w: number;
  d: number;
  eave: number;
  ridge: number;
  bay: number;
}

export const DEFAULT_MARQUEE: MarqueeSpec = {
  w: 15,
  d: 10,
  eave: 3,
  ridge: 6.9,
  bay: 2.5,
};

export type P3 = readonly [number, number, number];

export interface Panel {
  part: "roof" | "wall" | "gable" | "deck";
  quad: P3[];
}

export interface Marquee {
  spec: MarqueeSpec;
  members: Array<[P3, P3]>;
  panels: Panel[];
  hw: number;
  hd: number;
  bays: number[];
}

export function marquee(spec: MarqueeSpec = DEFAULT_MARQUEE): Marquee {
  const { w, d, eave, ridge, bay } = spec;
  const hw = w / 2;
  const hd = d / 2;
  const n = Math.max(2, Math.round(d / bay));
  const bays: number[] = [];
  for (let i = 0; i <= n; i++) bays.push(-hd + (i * d) / n);

  const members: Array<[P3, P3]> = [];

  for (const z of bays) {
    members.push([
      [-hw, 0, z],
      [-hw, eave, z],
    ]);
    members.push([
      [hw, 0, z],
      [hw, eave, z],
    ]);
    members.push([
      [-hw, eave, z],
      [0, ridge, z],
    ]);
    members.push([
      [hw, eave, z],
      [0, ridge, z],
    ]);
  }

  for (let i = 0; i < bays.length - 1; i++) {
    const a = bays[i];
    const b = bays[i + 1];
    const runs: Array<[number, number]> = [
      [-hw, 0],
      [-hw, eave],
      [0, ridge],
      [hw, eave],
      [hw, 0],
      [-hw / 2, (eave + ridge) / 2],
      [hw / 2, (eave + ridge) / 2],
    ];
    for (const [x, y] of runs)
      members.push([
        [x, y, a],
        [x, y, b],
      ]);
  }

  const panels: Panel[] = [];
  for (let i = 0; i < bays.length - 1; i++) {
    const a = bays[i];
    const b = bays[i + 1];
    panels.push({
      part: "roof",
      quad: [
        [-hw, eave, a],
        [0, ridge, a],
        [0, ridge, b],
        [-hw, eave, b],
      ],
    });
    panels.push({
      part: "roof",
      quad: [
        [hw, eave, a],
        [0, ridge, a],
        [0, ridge, b],
        [hw, eave, b],
      ],
    });
    panels.push({
      part: "wall",
      quad: [
        [-hw, 0, a],
        [-hw, eave, a],
        [-hw, eave, b],
        [-hw, 0, b],
      ],
    });
    panels.push({
      part: "wall",
      quad: [
        [hw, 0, a],
        [hw, eave, a],
        [hw, eave, b],
        [hw, 0, b],
      ],
    });
  }
  for (const z of [-hd, hd]) {
    panels.push({
      part: "gable",
      quad: [
        [-hw, 0, z],
        [-hw, eave, z],
        [0, ridge, z],
        [hw, eave, z],
        [hw, 0, z],
      ],
    });
  }
  panels.push({
    part: "deck",
    quad: [
      [-hw, 0, -hd],
      [hw, 0, -hd],
      [hw, 0, hd],
      [-hw, 0, hd],
    ],
  });

  return { spec, members, panels, hw, hd, bays };
}

export type Projector = (p: P3) => [number, number, number];

export function isometric({
  scale = 18,
  cx = 700,
  cy = 340,
}: { scale?: number; cx?: number; cy?: number } = {}): Projector {
  return ([x, y, z]) => [cx + (x - z) * 0.8660254 * scale, cy + ((x + z) * 0.5 - y) * scale, x + z];
}

export const pts = (quad: readonly P3[], project: Projector) =>
  quad
    .map((p) => {
      const [X, Y] = project(p);
      return `${X.toFixed(1)},${Y.toFixed(1)}`;
    })
    .join(" ");

export function sortByDepth(panels: Panel[], project: Projector): Panel[] {
  return [...panels].sort((a, b) => {
    const da = a.quad.reduce((s, p) => s + project(p)[2], 0) / a.quad.length;
    const db = b.quad.reduce((s, p) => s + project(p)[2], 0) / b.quad.length;
    return da - db;
  });
}

export const MEMBRANE = "#fafaf8";
export const MEMBRANE_SHADE = "#eeeeec";

function lit(quad: readonly P3[]): boolean {
  const [a, b, c] = quad;
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const len = Math.hypot(n[0], n[1], n[2]) || 1;
  const L = [-0.42, 0.84, 0.34];
  const d = Math.abs((n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / len);
  return 252 * (0.9 + 0.1 * d) >= 245;
}

export function tone(quad: readonly P3[]): string {
  return lit(quad) ? MEMBRANE : MEMBRANE_SHADE;
}

export function toneVar(quad: readonly P3[]): string {
  return lit(quad) ? "var(--color-membrane)" : "var(--color-membrane-shade)";
}

export function dimension(
  from: [number, number],
  to: [number, number],
  label: string,
  { offset = 0, flip = false, bg = SHEET }: { offset?: number; flip?: boolean; bg?: string } = {},
): string {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const nx = Math.sin(ang) * offset;
  const ny = -Math.cos(ang) * offset;
  const ax = x1 + nx,
    ay = y1 + ny;
  const bx = x2 + nx,
    by = y2 + ny;
  const t = 5;
  const tick = (px: number, py: number) =>
    `<line x1="${(px - Math.cos(ang + Math.PI / 4) * t).toFixed(1)}" y1="${(py - Math.sin(ang + Math.PI / 4) * t).toFixed(1)}"
           x2="${(px + Math.cos(ang + Math.PI / 4) * t).toFixed(1)}" y2="${(py + Math.sin(ang + Math.PI / 4) * t).toFixed(1)}"
           stroke="${INK}" stroke-width="1"/>`;
  const mx = (ax + bx) / 2;
  const my = (ay + by) / 2;
  return `<g>
    <line x1="${x1}" y1="${y1}" x2="${ax}" y2="${ay}" stroke="${LINE_SOFT}" stroke-width=".8"/>
    <line x1="${x2}" y1="${y2}" x2="${bx}" y2="${by}" stroke="${LINE_SOFT}" stroke-width=".8"/>
    <line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${INK}" stroke-width="1"/>
    ${tick(ax, ay)}${tick(bx, by)}
    <rect x="${mx - 26}" y="${my - (flip ? 20 : 9)}" width="52" height="17" fill="${bg}"/>
    <text x="${mx}" y="${my + (flip ? -8 : 4)}" text-anchor="middle"
      font-family="'IBM Plex Mono',monospace" font-size="11.5" font-weight="500" fill="${INK}">${label}</text>
  </g>`;
}

export function callout(
  n: number | string,
  anchor: [number, number],
  at: [number, number],
  label?: string,
  { align = "start" as "start" | "end" } = {},
): string {
  const [ax, ay] = anchor;
  const [x, y] = at;
  const r = 12.5;
  const dx = align === "end" ? -(r + 9) : r + 9;
  return `<g>
    <line x1="${ax}" y1="${ay}" x2="${x}" y2="${y}" stroke="${SIGNAL}" stroke-width="1" stroke-dasharray="3 3"/>
    <circle cx="${ax}" cy="${ay}" r="2.4" fill="${SIGNAL}"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="${SHEET}" stroke="${SIGNAL}" stroke-width="1.5"/>
    <text x="${x}" y="${y + 4.4}" text-anchor="middle"
      font-family="'IBM Plex Mono',monospace" font-size="12.5" font-weight="600" fill="${SIGNAL}">${n}</text>
    ${
      label
        ? `<text x="${x + dx}" y="${y + 4.4}" text-anchor="${align}"
      font-family="'IBM Plex Sans',sans-serif" font-size="13.5" font-weight="600" fill="${INK}">${label}</text>`
        : ""
    }
  </g>`;
}

export function hatchDef(id = "hatch", stroke = LINE_SOFT, gap = 5): string {
  return `<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <line x1="0" y1="0" x2="0" y2="${gap}" stroke="${stroke}" stroke-width=".8"/>
  </pattern>`;
}

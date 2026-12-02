import type { Ctx, Env } from "./core";
import { clamp01, Iso, type Mat, type P2, type P3, span } from "./isometricKit";
import marquee from "./marquee.json";

export const T = {
  ink: "#1d2e37",
  ink2: "#516069",
  line: "#5b6c76",
  lineSoft: "#a7b3ba",
  hair: "#dde1dd",
  sheet: "#f0f4f0",
  field: "#dfe8de",
  grid: "#d4ded3",
  paper: "#fcfdfc",
  fill2: "#eef1ee",
  edge: "#b5bdb5",
  deck: "#eceff1",
  membrane: "#fafaf8",
  membraneShade: "#eeeeec",
} as const;

export const MAT = {
  plaster: { top: T.paper, left: T.fill2, right: T.hair },
  plinth: { top: T.hair, left: T.edge, right: T.lineSoft },
  boards: { top: T.hair, left: T.edge, right: T.lineSoft },
  timber: { top: T.edge, left: T.lineSoft, right: T.line },
  zinc: { top: T.hair, left: T.lineSoft, right: T.line },
  steel: { top: T.lineSoft, left: T.line, right: T.ink },
  tape: { top: T.paper, left: T.hair, right: T.edge },
} satisfies Record<string, Mat>;
export const SHADE = T.grid;

export const W = 896, H = 672, U = 75, OX = 580, OY = 450;
export const N = 120, HOLD = 106;
export const STAGES: [number, number][] = [[6, 22], [22, 46], [46, 64], [64, 80], [80, 92], [92, 106]];
export const WALLS = 1, STRUCTURE = 2, PROPS = 3, LIGHT = 4, DETAIL = 5;

type Tent = { spec: { w: number; d: number; eave: number; ridge: number; bay: number }; hw: number; hd: number; bays: number[] };
export const TENT = marquee as unknown as Tent;
export const onSite = ([x, y, z]: readonly number[]): P3 => [x + TENT.hw, z + TENT.hd, y];
export const BAYS = TENT.bays.map((z) => onSite([-TENT.hw, 0, z])[1]);

export const HOUSE = { x: -2.4, y: -1.9, w: 10, d: 14, plinth: 0.45, top: 3.2 };
export const FENCE = { x: -6, h: 1.6 };
export const SUN: [number, number] = [0.55, -0.35];

export type Item = { stage: number; make: (iso: Iso, p: number) => void; detail?: (iso: Iso, p: number) => void };
export type Box = [x0: number, y0: number, z0: number, x1: number, y1: number, z1: number];

export const boxItem = (stage: number, b: Box, m: Mat, extra: Partial<Item> = {}): Item => ({
  stage,
  make: (iso, p) => iso.make(iso.boxFaces(...b, m), p, m.right),
  ...extra,
});

const hull = (pts: P2[]): P2[] => {
  const q = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: P2[] = [], up: P2[] = [];
  for (const p of q) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = q.length - 1; i >= 0; i--) { const p = q[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
};

export const boxShadow = (x0: number, y0: number, x1: number, y1: number, h: number): [number, number][] => {
  const base: [number, number][] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  const pts = [...base, ...base.map(([x, y]) => [x + SUN[0] * h, y + SUN[1] * h] as [number, number])];
  const c = pts.reduce((s, [x, y]) => [s[0] + x / pts.length, s[1] + y / pts.length], [0, 0]);
  return hull(pts.map(([x, y]) => [x - c[0], y - c[1]] as P2)).map(([x, y]) => [x + c[0], y + c[1]]);
};

export const houseWindow = (stage: number, face: "x" | "y", at: number, a: number, b: number, z0: number, z1: number, glass: string): Item => {
  const P = (s: number, z: number, back = 0): P3 => (face === "y" ? [s, at - back, z] : [at - back, s, z]);
  const quad = (s0: number, s1: number, za: number, zb: number, back = 0) => [P(s0, za, back), P(s1, za, back), P(s1, zb, back), P(s0, zb, back)];
  const opening = (iso: Iso) => quad(a, b, z0, z1).map((q) => iso.p(...q));
  const clipped = (iso: Iso, draw: () => void) => { const c = iso.ctx; c.save(); c.beginPath(); opening(iso).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.clip(); draw(); c.restore(); };
  const back = 0.22, sill: Box = face === "y" ? [a - 0.06, at, z0 - 0.05, b + 0.06, at + 0.07, z0] : [at, a - 0.06, z0 - 0.05, at + 0.07, b + 0.06, z0];
  return {
    stage,
    make: (iso, p) => {
      const reveal = face === "y" ? MAT.plaster.right : MAT.plaster.left;
      iso.make([{ pts: opening(iso), fill: reveal }], p, T.edge);
      if (p > 0) clipped(iso, () => iso.make([{ pts: quad(a, b, z0, z1 + 0.3, back).map((q) => iso.p(...q)), fill: glass }], p, glass));
      iso.make(iso.boxFaces(...sill, MAT.plinth), p, MAT.plinth.right);
    },
    detail: (iso, p) => {
      if (p <= 0) return;
      const m = (a + b) / 2, zm = z0 + (z1 - z0) * 0.62;
      clipped(iso, () => {
        iso.line(iso.p(...P(m, z0, back)), iso.p(...P(m, z1 + 0.3, back)), T.paper, 3);
        iso.line(iso.p(...P(a, zm, back)), iso.p(...P(b, zm, back)), T.paper, 3);
      });
    },
  };
};

export const yard = (): { items: Item[]; shadows: [number, number][][]; massing: Box[] } => {
  const { x: hx, y: hy, w, d, plinth, top } = HOUSE, fx = FENCE.x, fh = FENCE.h, far = 13;
  const items: Item[] = [
    boxItem(WALLS, [fx - 0.04, hy, 0, fx, far, fh], MAT.boards, {
      detail: (iso, p) => { const n = Math.floor(((far - hy) / 0.25) * p); for (let k = 1; k <= n; k++) { const y = hy + k * 0.25; iso.line(iso.p(fx, y, 0.02), iso.p(fx, y, fh), T.edge, 1); } },
    }),
    boxItem(STRUCTURE, [fx, hy, 0.32, fx + 0.05, far, 0.42], MAT.timber),
    boxItem(STRUCTURE, [fx, hy, 1.22, fx + 0.05, far, 1.32], MAT.timber),
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const y = hy + 1.3 + k * 2; return boxItem(STRUCTURE, [fx, y - 0.05, 0, fx + 0.1, y + 0.05, fh + 0.06], MAT.timber); }),
    boxItem(WALLS, [hx - w, hy - d, 0, hx + 0.06, hy + 0.06, plinth], MAT.plinth),
    boxItem(WALLS, [hx - w, hy - d, plinth, hx, hy, top], MAT.plaster),
    houseWindow(STRUCTURE, "y", hy, hx - 2.5, hx - 1.3, 0.95, 2.15, T.lineSoft),
    houseWindow(STRUCTURE, "x", hx, hy - 2.4, hy - 1.2, 0.95, 2.15, T.line),
    boxItem(PROPS, [hx + 0.02, hy + 0.02, 0.12, hx + 0.12, hy + 0.12, top], MAT.zinc),
  ];
  const shadows = [
    boxShadow(fx, hy, fx + 0.1, far, fh),
    boxShadow(hx - w, hy - d, hx + 0.06, hy + 0.06, top + 0.6),
  ];
  const massing: Box[] = [[hx - w, hy - d, 0, hx + 0.06, hy + 0.06, top], [fx - 0.04, hy, 0, fx + 0.1, far, fh + 0.06]];
  return { items, shadows, massing };
};

const prog = (f: number, st: number, k: number, n: number) => {
  const [a, b] = STAGES[st], L = b - a, w = Math.min(L, (L / n) * 2.2), s = a + ((L - w) * k) / Math.max(1, n - 1);
  return span(f, s, s + w);
};

const grid = (iso: Iso) => {
  const c = iso.ctx;
  c.fillStyle = T.grid;
  const run = (a: P2, b: P2) => {
    const s = (b[1] - a[1]) / (b[0] - a[0]), x0 = Math.max(0, Math.min(a[0], b[0])), x1 = Math.min(W, Math.max(a[0], b[0]));
    for (let x = Math.floor(x0 / 2) * 2; x < x1; x += 2) c.fillRect(x, Math.round(a[1] + (x + 1 - a[0]) * s) - 1, 2, 2);
  };
  for (let i = -12; i <= 12; i++) {
    run(iso.p(i, -12, 0), iso.p(i, 12, 0));
    run(iso.p(-12, i, 0), iso.p(12, i, 0));
  }
};

const massingPass = (iso: Iso, f: number, boxes: Box[]) => {
  const [a, b] = STAGES[0];
  if (f <= a || f >= STAGES[WALLS][1]) return;
  const p = span(f, a, b), c = iso.ctx;
  boxes.forEach((bx, k) => {
    const t = clamp01(p * boxes.length - k * 0.8); if (t <= 0) return;
    iso.boxFaces(...bx, { top: T.line, left: T.line, right: T.line }).forEach((q) => {
      c.save(); c.beginPath(); q.pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.clip();
      const L = q.pts.length;
      for (let i = 0; i < L; i++) { const tt = clamp01(t * L - i); if (tt > 0) { const s = q.pts[i], e = q.pts[(i + 1) % L]; iso.line(s, [s[0] + (e[0] - s[0]) * tt, s[1] + (e[1] - s[1]) * tt], T.lineSoft, 3); } }
      c.restore();
    });
  });
};

export const play = (ctx: Ctx, env: Env, fr: number, scene: { items: Item[]; shadows: [number, number][][]; massing: Box[] }) => {
  ctx.setTransform(env.scale, 0, 0, env.scale, 0, 0);
  const iso = new Iso(ctx, U, OX, OY), f = fr >= HOLD ? N : fr;
  ctx.fillStyle = T.field; ctx.fillRect(0, 0, W, H);
  grid(iso);
  scene.shadows.forEach((s, k) => iso.make([{ pts: s.map(([x, y]) => iso.p(x, y, 0)), fill: SHADE }], prog(f, LIGHT, k, scene.shadows.length), SHADE));
  massingPass(iso, f, scene.massing);
  const by = STAGES.map(() => 0), idx = new Map<Item, number>();
  scene.items.forEach((it) => idx.set(it, by[it.stage]++));
  const det = scene.items.filter((it) => it.detail);
  scene.items.forEach((it) => {
    it.make(iso, prog(f, it.stage, idx.get(it)!, by[it.stage]));
    if (it.detail) it.detail(iso, prog(f, DETAIL, det.indexOf(it), det.length));
  });
};

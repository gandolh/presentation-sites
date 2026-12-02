import type { Ctx, Env } from "./core";
import { clamp01, Iso, type Mat, type P2, type P3, span, ZK } from "./isometricKit";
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
  alu: { top: T.lineSoft, left: T.line, right: T.ink },
  deck: { top: T.deck, left: T.hair, right: T.edge },
  membrane: { top: T.membrane, left: T.membraneShade, right: T.hair },
  lit: { top: T.paper, left: T.membrane, right: T.membraneShade },
} satisfies Record<string, Mat>;

type YardMats = { plaster: Mat; plinth: Mat; boards: Mat; timber: Mat; zinc: Mat; joint: string; glassLeft: string; glassRight: string; bar: string };
export type Look = { field: string; grid: string; shadows: boolean; yard: YardMats };
export const DAY: Look = {
  field: T.field, grid: T.grid, shadows: true,
  yard: { plaster: MAT.plaster, plinth: MAT.plinth, boards: MAT.boards, timber: MAT.timber, zinc: MAT.zinc, joint: T.edge, glassLeft: T.lineSoft, glassRight: T.line, bar: T.paper },
};
export const DUSK: Look = {
  field: T.edge, grid: T.lineSoft, shadows: false,
  yard: {
    plaster: { top: T.hair, left: T.lineSoft, right: T.line },
    plinth: { top: T.lineSoft, left: T.line, right: T.ink2 },
    boards: { top: T.lineSoft, left: T.line, right: T.ink2 },
    timber: { top: T.line, left: T.ink2, right: T.ink },
    zinc: { top: T.lineSoft, left: T.line, right: T.ink },
    joint: T.line, glassLeft: T.paper, glassRight: T.membrane, bar: T.line,
  },
};
export const SHADE = T.grid;

export const W = 896, H = 672, U = 75, OX = 580, OY = 450;
export const N = 120, HOLD = 106;
export const STAGES: [number, number][] = [[6, 22], [22, 46], [46, 64], [64, 80], [80, 92], [92, 106]];
export const WALLS = 1, STRUCTURE = 2, PROPS = 3, LIGHT = 4, DETAIL = 5;
export const filmMeta = (title: string) => ({
  title, W, H, fps: 30, bpm: 60, durationFrames: N, kind: "drawing" as const,
  holds: [[HOLD, N, "the finished picture, the still"]] as [number, number, string][],
  motion: { brandColors: Object.values(T) as string[], temperament: "calm" },
  checks: { length: { target: 4, max: 5 } },
});

type Tent = { spec: { w: number; d: number; eave: number; ridge: number; bay: number }; hw: number; hd: number; bays: number[]; members: [number[], number[]][]; panels: { part: string; quad: number[][] }[] };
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

export const houseWindow = (stage: number, face: "x" | "y", at: number, a: number, b: number, z0: number, z1: number, glass: string, m: YardMats = DAY.yard): Item => {
  const P = (s: number, z: number, back = 0): P3 => (face === "y" ? [s, at - back, z] : [at - back, s, z]);
  const quad = (s0: number, s1: number, za: number, zb: number, back = 0) => [P(s0, za, back), P(s1, za, back), P(s1, zb, back), P(s0, zb, back)];
  const opening = (iso: Iso) => quad(a, b, z0, z1).map((q) => iso.p(...q));
  const clipped = (iso: Iso, draw: () => void) => { const c = iso.ctx; c.save(); c.beginPath(); opening(iso).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.clip(); draw(); c.restore(); };
  const back = 0.22, sill: Box = face === "y" ? [a - 0.06, at, z0 - 0.05, b + 0.06, at + 0.07, z0] : [at, a - 0.06, z0 - 0.05, at + 0.07, b + 0.06, z0];
  return {
    stage,
    make: (iso, p) => {
      const reveal = face === "y" ? m.plaster.right : m.plaster.left;
      iso.make([{ pts: opening(iso), fill: reveal }], p, T.edge);
      if (p > 0) clipped(iso, () => iso.make([{ pts: quad(a, b, z0, z1 + 0.3, back).map((q) => iso.p(...q)), fill: glass }], p, glass));
      iso.make(iso.boxFaces(...sill, m.plinth), p, m.plinth.right);
    },
    detail: (iso, p) => {
      if (p <= 0) return;
      const mid = (a + b) / 2, zm = z0 + (z1 - z0) * 0.62;
      clipped(iso, () => {
        iso.line(iso.p(...P(mid, z0, back)), iso.p(...P(mid, z1 + 0.3, back)), m.bar, 3);
        iso.line(iso.p(...P(a, zm, back)), iso.p(...P(b, zm, back)), m.bar, 3);
      });
    },
  };
};

export type Scene = { look: Look; items: Item[]; shadows: [number, number][][]; massing: Box[] };
export const yard = (look: Look = DAY): Scene => {
  const { x: hx, y: hy, w, d, plinth, top } = HOUSE, fx = FENCE.x, fh = FENCE.h, far = 13, m = look.yard;
  const items: Item[] = [
    boxItem(WALLS, [fx - 0.04, hy, 0, fx, far, fh], m.boards, {
      detail: (iso, p) => { const n = Math.floor(((far - hy) / 0.25) * p); for (let k = 1; k <= n; k++) { const y = hy + k * 0.25; iso.line(iso.p(fx, y, 0.02), iso.p(fx, y, fh), m.joint, 1); } },
    }),
    boxItem(STRUCTURE, [fx, hy, 0.32, fx + 0.05, far, 0.42], m.timber),
    boxItem(STRUCTURE, [fx, hy, 1.22, fx + 0.05, far, 1.32], m.timber),
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const y = hy + 1.3 + k * 2; return boxItem(STRUCTURE, [fx, y - 0.05, 0, fx + 0.1, y + 0.05, fh + 0.06], m.timber); }),
    boxItem(WALLS, [hx - w, hy - d, 0, hx + 0.06, hy + 0.06, plinth], m.plinth),
    boxItem(WALLS, [hx - w, hy - d, plinth, hx, hy, top], m.plaster),
    houseWindow(STRUCTURE, "y", hy, hx - 2.5, hx - 1.3, 0.95, 2.15, m.glassLeft, m),
    houseWindow(STRUCTURE, "x", hx, hy - 2.4, hy - 1.2, 0.95, 2.15, m.glassRight, m),
    boxItem(PROPS, [hx + 0.02, hy + 0.02, 0.12, hx + 0.12, hy + 0.12, top], m.zinc),
  ];
  const shadows = !look.shadows ? [] : [
    boxShadow(fx, hy, fx + 0.1, far, fh),
    boxShadow(hx - w, hy - d, hx + 0.06, hy + 0.06, top + 0.6),
  ];
  const massing: Box[] = [[hx - w, hy - d, 0, hx + 0.06, hy + 0.06, top], [fx - 0.04, hy, 0, fx + 0.1, far, fh + 0.06]];
  return { look, items, shadows, massing };
};

type V3 = [number, number, number];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1));
const VIEW = norm([1, 1, 1 / ZK]);
const toneOf = (n: V3, m: Mat) => (n[2] >= n[0] && n[2] >= n[1] ? m.top : n[1] >= n[0] ? m.left : m.right);
const normalOf = (q: V3[]): V3 => { const n: V3 = [0, 0, 0]; q.forEach((a, i) => { const b = q[(i + 1) % q.length]; n[0] += (a[1] - b[1]) * (a[2] + b[2]); n[1] += (a[2] - b[2]) * (a[0] + b[0]); n[2] += (a[0] - b[0]) * (a[1] + b[1]); }); return norm(n); };

export type Face = { pts: P2[]; fill: string };
export const prismFaces = (iso: Iso, a: P3, b: P3, w: number, h: number, m: Mat): Face[] => {
  const d = sub(b, a), vertical = Math.abs(d[2]) > 0.99 * Math.hypot(...d);
  const s: V3 = vertical ? [1, 0, 0] : norm(cross(d, [0, 0, 1])), u: V3 = vertical ? [0, 1, 0] : norm(cross(s, d));
  const ring = (e: V3) => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([i, j]) => add(e, add(mul(s, (i * w) / 2), mul(u, (j * h) / 2))));
  const A = ring(a), B = ring(b), c = mul(add(a, b), 0.5);
  const quads: V3[][] = [0, 1, 2, 3].map((i) => [A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i]]);
  quads.push(A, B);
  const out: Face[] = [];
  for (const q of quads) {
    let n = normalOf(q);
    const fc = mul(q.reduce((acc, p) => add(acc, p), [0, 0, 0] as V3), 1 / q.length);
    if (dot(n, sub(fc, c)) < 0) n = mul(n, -1);
    if (dot(n, VIEW) > 1e-6) out.push({ pts: q.map((p) => iso.p(...p)), fill: toneOf(n, m) });
  }
  return out;
};
export const memberItem = (stage: number, a: P3, b: P3, w: number, h: number, m: Mat): Item => ({ stage, make: (iso, p) => iso.make(prismFaces(iso, a, b, w, h, m), p, m.right) });

export const panelFace = (iso: Iso, quad: P3[], m: Mat): Face => {
  let n = normalOf(quad as V3[]);
  if (dot(n, VIEW) < 0) n = mul(n, -1);
  return { pts: quad.map((p) => iso.p(...p)), fill: toneOf(n, m) };
};
export const panelItem = (stage: number, quad: P3[], m: Mat, extra: Partial<Item> = {}): Item => ({ stage, make: (iso, p) => iso.make([panelFace(iso, quad, m)], p, m.right), ...extra });

export type Member = [P3, P3];
export const MEMBERS: Member[] = TENT.members.map(([a, b]) => [onSite(a), onSite(b)]);
export const frameAt = (y: number) => MEMBERS.filter(([a, b]) => Math.abs(a[1] - y) < 1e-6 && Math.abs(b[1] - y) < 1e-6);
export const railsBetween = (y0: number, y1: number) => MEMBERS.filter(([a, b]) => Math.min(a[1], b[1]) >= y0 - 1e-6 && Math.max(a[1], b[1]) <= y1 + 1e-6 && Math.abs(a[1] - b[1]) > 1e-6);
export const PANELS = TENT.panels.map((p) => ({ part: p.part, quad: p.quad.map(onSite) }));
export const panelsIn = (part: string, y0: number, y1: number) => PANELS.filter((p) => p.part === part && p.quad.every((q) => q[1] >= y0 - 1e-6 && q[1] <= y1 + 1e-6));
export const POST = 0.12, RAFTER = 0.18;
export const frameItems = (stage: number, members: Member[], m: Mat = MAT.alu): Item[] =>
  members.map(([a, b]) => (a[0] === b[0] && a[1] === b[1] ? memberItem(stage, a, b, POST, POST, m) : memberItem(stage, a, b, POST, RAFTER, m)));

const prog = (f: number, st: number, k: number, n: number) => {
  const [a, b] = STAGES[st], L = b - a, w = Math.min(L, (L / n) * 2.2), s = a + ((L - w) * k) / Math.max(1, n - 1);
  return span(f, s, s + w);
};

const grid = (iso: Iso, colour: string) => {
  const c = iso.ctx;
  c.fillStyle = colour;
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

export const play = (ctx: Ctx, env: Env, fr: number, scene: Scene) => {
  ctx.setTransform(env.scale, 0, 0, env.scale, 0, 0);
  const iso = new Iso(ctx, U, OX, OY), f = fr >= HOLD ? N : fr;
  ctx.fillStyle = scene.look.field; ctx.fillRect(0, 0, W, H);
  grid(iso, scene.look.grid);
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

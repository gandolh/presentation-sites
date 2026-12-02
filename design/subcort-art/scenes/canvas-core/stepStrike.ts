import type { Ctx, Env } from "./core";
import type { Film } from "./film";
import { BAYS, boxItem, boxShadow, DAY, filmMeta, frameAt, frameItems, type Item, MAT, N, panelItem, panelsIn, play, POST, PROPS, railsBetween, type Scene, STRUCTURE, T, TENT, WALLS, yard } from "./subcortYard";

const [B0, B1, CUT] = BAYS;
const BEAMS = { x0: 2.0, x1: 4.4, y: 0.35, n: 3, s: 0.12 };
const FOLDS = [
  { x0: 2.3, y0: 1.5, x1: 3.25, y1: 2.2 },
  { x0: 2.35, y0: 1.55, x1: 3.2, y1: 2.15 },
  { x0: 2.3, y0: 1.5, x1: 3.25, y1: 2.2 },
];

const scene = (): Scene => {
  const base = yard(DAY);
  const wall = panelsIn("wall", B1, CUT).filter((p) => p.quad.every((q) => q[0] < 1e-6));
  const { x0, x1, y, n, s } = BEAMS;
  const items: Item[] = [
    ...base.items,
    boxItem(WALLS, [0, B1, 0, TENT.spec.w, CUT, 0.06], MAT.deck, {
      detail: (iso, p) => { const k = Math.floor(6 * p); for (let i = 1; i <= k; i++) iso.line(iso.p(i, B1, 0.06), iso.p(i, CUT, 0.06), T.hair, 1); },
    }),
    ...wall.map((p) => panelItem(WALLS, p.quad, MAT.membrane)),
    ...frameItems(STRUCTURE, frameAt(B0)),
    ...frameItems(STRUCTURE, railsBetween(B0, B1)),
    ...frameItems(STRUCTURE, frameAt(B1)),
    ...frameItems(STRUCTURE, railsBetween(B1, CUT)),
    ...panelsIn("roof", B1, CUT).map((p) => panelItem(STRUCTURE, p.quad, MAT.membrane)),
    ...frameItems(STRUCTURE, frameAt(CUT)),
    ...FOLDS.map((f, k) => boxItem(PROPS, [f.x0, f.y0, k * 0.07, f.x1, f.y1, (k + 1) * 0.07], MAT.membrane)),
    ...Array.from({ length: n }, (_, k) => boxItem(PROPS, [x0, y + k * (s + 0.02), 0, x1, y + k * (s + 0.02) + s, s], MAT.alu)),
    boxItem(PROPS, [x0 + 0.3, y + 0.07, s, x1 - 0.2, y + 0.07 + s, 2 * s], MAT.alu),
  ];
  const posts = [B0, B1, CUT].map((yy) => boxShadow(-POST / 2, yy - POST / 2, POST / 2, yy + POST / 2, TENT.spec.eave));
  const props = [boxShadow(FOLDS[0].x0, FOLDS[0].y0, FOLDS[0].x1, FOLDS[0].y1, FOLDS.length * 0.07), boxShadow(x0, y, x1, y + n * (s + 0.02), 2 * s)];
  return { look: DAY, items, shadows: [...base.shadows, ...posts, ...props], massing: base.massing };
};

const draw = (ctx: Ctx, fr: number, env: Env) => {
  let s = env.cache.get("stepStrike/scene") as Scene | undefined;
  if (!s) { s = scene(); env.cache.set("stepStrike/scene", s); }
  play(ctx, env, fr, s);
};

export const stepStrike: Film = {
  meta: filmMeta("stepStrike"),
  assets: { images: {} },
  shots: [{ id: "strike", start: 0, end: N, draw }],
};

import type { Mat, P3 } from "./isometricKit";
import type { Ctx, Env } from "./core";
import type { Film } from "./film";
import { BAYS, boxItem, DUSK, filmMeta, frameAt, frameItems, type Item, MAT, memberItem, N, panelItem, panelsIn, play, PROPS, railsBetween, type Scene, STRUCTURE, T, TENT, WALLS, yard } from "./subcortYard";

const CUT = BAYS[2];
const SPILL: Mat = { top: T.hair, left: T.hair, right: T.hair };
const FLOOR: Mat = { top: T.paper, left: T.membraneShade, right: T.membrane };
const GABLE: Mat = { top: T.paper, left: T.hair, right: T.membraneShade };
const CHAIR: Mat = { top: T.lineSoft, left: T.line, right: T.ink2 };
const TABLE = { x0: 1.45, y0: 1.0, x1: 2.25, y1: 4.0, z: 0.76 };
const SEATS = [1.5, 2.5, 3.5];

const chair = (x: number, y: number, back: -1 | 1): Item[] => {
  const s = 0.21, bx = x + back * s;
  return [
    boxItem(PROPS, [x - s, y - s, 0.42, x + s, y + s, 0.47], CHAIR),
    boxItem(PROPS, back < 0 ? [bx, y - s, 0.47, bx + 0.05, y + s, 0.92] : [bx - 0.05, y - s, 0.47, bx, y + s, 0.92], CHAIR),
    boxItem(PROPS, [x - s * 0.8, y + s * 0.6, 0, x - s * 0.6, y + s * 0.8, 0.42], CHAIR),
    boxItem(PROPS, [x + s * 0.6, y + s * 0.6, 0, x + s * 0.8, y + s * 0.8, 0.42], CHAIR),
  ];
};

const scene = (): Scene => {
  const base = yard(DUSK);
  const { x0, y0, x1, y1, z } = TABLE;
  const gable = panelsIn("gable", 0, 0)[0].quad;
  const spill: P3[] = [[-1.7, 0.4, 0], [0, 0.1, 0], [0, CUT - 0.1, 0], [-1.7, CUT - 0.4, 0]];
  const items: Item[] = [
    ...base.items,
    panelItem(WALLS, spill, SPILL),
    ...BAYS.slice(1, 2).map((y) => panelItem(WALLS, [[-1.7, y - 0.07, 0], [0, y - 0.07, 0], [0, y + 0.07, 0], [-1.7, y + 0.07, 0]], { top: DUSK.field, left: DUSK.field, right: DUSK.field })),
    boxItem(WALLS, [0, 0, 0, TENT.spec.w, CUT, 0.06], FLOOR, {
      detail: (iso, p) => {
        const n = Math.floor(10 * p);
        for (let k = 1; k <= n; k++) iso.line(iso.p(k, 0, 0.06), iso.p(k, CUT, 0.06), T.membraneShade, 1);
        if (p > 0.5) for (let y = 2; y < CUT; y += 2) iso.line(iso.p(0, y, 0.06), iso.p(TENT.spec.w, y, 0.06), T.membraneShade, 1);
      },
    }),
    panelItem(WALLS, gable, GABLE),
    ...frameItems(STRUCTURE, frameAt(BAYS[0])),
    ...frameItems(STRUCTURE, railsBetween(BAYS[0], BAYS[1])),
    ...frameItems(STRUCTURE, frameAt(BAYS[1])),
    ...frameItems(STRUCTURE, railsBetween(BAYS[1], CUT)),
    memberItem(STRUCTURE, [-0.16, 0, TENT.spec.eave - 0.55], [-0.16, CUT, TENT.spec.eave - 0.55], 0.26, 0.26, MAT.membrane),
    ...panelsIn("roof", 0, CUT).map((p) => panelItem(STRUCTURE, p.quad, MAT.lit)),
    ...frameItems(STRUCTURE, frameAt(CUT)),
    ...SEATS.flatMap((y) => chair(x0 - 0.42, y, -1)),
    boxItem(PROPS, [x0, y0, z - 0.3, x1, y1, z], MAT.lit, {
      detail: (iso, p) => {
        if (p <= 0) return;
        for (const y of SEATS) for (const x of [x0 + 0.18, x1 - 0.18]) iso.face([[x - 0.12, y - 0.12, z], [x + 0.12, y - 0.12, z], [x + 0.12, y + 0.12, z], [x - 0.12, y + 0.12, z]], T.membraneShade);
      },
    }),
    ...SEATS.flatMap((y) => chair(x1 + 0.42, y, 1)),
  ];
  return { look: DUSK, items, shadows: [], massing: base.massing };
};

const draw = (ctx: Ctx, fr: number, env: Env) => {
  let s = env.cache.get("stepEvent/scene") as Scene | undefined;
  if (!s) { s = scene(); env.cache.set("stepEvent/scene", s); }
  play(ctx, env, fr, s);
};

export const stepEvent: Film = {
  meta: filmMeta("stepEvent"),
  assets: { images: {} },
  shots: [{ id: "event", start: 0, end: N, draw }],
};

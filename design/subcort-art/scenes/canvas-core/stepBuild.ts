import type { Ctx, Env } from "./core";
import type { Film } from "./film";
import { BAYS, boxItem, boxShadow, DAY, filmMeta, frameAt, frameItems, type Item, MAT, N, play, POST, PROPS, railsBetween, type Scene, STRUCTURE, T, TENT, yard } from "./subcortYard";

const PLATE = 0.11;
const STACK = { x0: 2.1, y0: 0.4, x1: 4.1, y1: 1.4, layers: 6, layer: 0.05 };

const scene = (): Scene => {
  const base = yard(DAY);
  const [b0, b1] = BAYS;
  const { x0, y0, x1, y1, layers, layer } = STACK, top = layers * layer;
  const items: Item[] = [
    ...base.items,
    ...BAYS.map((y) => boxItem(STRUCTURE, [-PLATE, y - PLATE, 0, PLATE, y + PLATE, 0.02], MAT.steel)),
    ...frameItems(STRUCTURE, frameAt(b0)),
    ...frameItems(STRUCTURE, railsBetween(b0, b1)),
    ...frameItems(STRUCTURE, frameAt(b1)),
    boxItem(PROPS, [x0, y0, 0, x1, y1, top], MAT.deck, {
      detail: (iso, p) => {
        const n = Math.floor((layers - 1) * p);
        for (let k = 1; k <= n; k++) {
          const z = k * layer;
          iso.line(iso.p(x0, y1, z), iso.p(x1, y1, z), T.lineSoft, 1);
          iso.line(iso.p(x1, y0, z), iso.p(x1, y1, z), T.lineSoft, 1);
        }
      },
    }),
  ];
  const posts = [b0, b1].map((y) => boxShadow(-POST / 2, y - POST / 2, POST / 2, y + POST / 2, TENT.spec.eave));
  return { look: DAY, items, shadows: [...base.shadows, ...posts, boxShadow(x0, y0, x1, y1, top)], massing: base.massing };
};

const draw = (ctx: Ctx, fr: number, env: Env) => {
  let s = env.cache.get("stepBuild/scene") as Scene | undefined;
  if (!s) { s = scene(); env.cache.set("stepBuild/scene", s); }
  play(ctx, env, fr, s);
};

export const stepBuild: Film = {
  meta: filmMeta("stepBuild"),
  assets: { images: {} },
  shots: [{ id: "build", start: 0, end: N, draw }],
};

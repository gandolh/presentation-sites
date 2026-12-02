import type { Ctx, Env } from "./core";
import type { Film } from "./film";
import { BAYS, boxItem, boxShadow, H, HOLD, type Item, MAT, N, onSite, play, PROPS, STRUCTURE, T, TENT, W, yard } from "./subcortYard";

const corner = onSite([-TENT.hw, 0, -TENT.hd]);
const [cx, cy] = corner;
const STAKE = 0.05, STAKE_H = 0.3, PEG = 0.035, PEG_H = 0.22, TAPE = 0.035;
const pegs = BAYS.slice(1, -1).map((y) => [cx - 0.09, y] as [number, number]);

const scene = () => {
  const base = yard();
  const items: Item[] = [
    ...base.items,
    boxItem(STRUCTURE, [cx - STAKE, cy - STAKE, 0, cx + STAKE, cy + STAKE, STAKE_H], MAT.steel),
    {
      stage: PROPS,
      make: (iso, p) => {
        if (p <= 0) return;
        const a = iso.p(cx + STAKE, cy, 0.12), b = iso.p(cx + TENT.spec.w, cy, 0.12);
        iso.line(a, [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p], T.ink2, 1.5);
      },
    },
    ...pegs.map(([x, y]) => boxItem(PROPS, [x - PEG, y - PEG, 0, x + PEG, y + PEG, PEG_H], MAT.steel)),
    boxItem(PROPS, [cx - TAPE, cy + STAKE, 0, cx + TAPE, cy + TENT.spec.d + 0.5, 0.008], MAT.tape, {
      detail: (iso, p) => {
        const n = Math.floor(TENT.spec.d * 2 * p);
        for (let k = 1; k <= n; k++) {
          const y = cy + STAKE + k * 0.5, long = k % 2 === 0 ? TAPE : TAPE * 0.4;
          iso.line(iso.p(cx - TAPE, y, 0.008), iso.p(cx - TAPE + long * 2, y, 0.008), T.line, 1);
        }
      },
    }),
  ];
  const shadows = [
    ...base.shadows,
    boxShadow(cx - STAKE, cy - STAKE, cx + STAKE, cy + STAKE, STAKE_H),
    ...pegs.map(([x, y]) => boxShadow(x - PEG, y - PEG, x + PEG, y + PEG, PEG_H)),
  ];
  return { items, shadows, massing: base.massing };
};

const draw = (ctx: Ctx, fr: number, env: Env) => {
  let s = env.cache.get("stepMeasure/scene") as ReturnType<typeof scene> | undefined;
  if (!s) { s = scene(); env.cache.set("stepMeasure/scene", s); }
  play(ctx, env, fr, s);
};

export const stepMeasure: Film = {
  meta: { title: "stepMeasure", W, H, fps: 30, bpm: 60, durationFrames: N, kind: "drawing", holds: [[HOLD, N, "the finished picture, the still"]] },
  assets: { images: {} },
  shots: [{ id: "measure", start: 0, end: N, draw }],
};

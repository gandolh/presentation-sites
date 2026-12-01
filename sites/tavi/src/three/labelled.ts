import type { Vec3 } from "./camera.ts";
import { MOVEMENT, type Anchor, type Calibre, type Explode, type PartId } from "../movement/parts.ts";

export const smooth = (a: number, b: number, x: number) => {
  const u = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

export const liftOf = (explode: Explode, apart: number) =>
  explode.lift * smooth(explode.window[0], explode.window[1], apart);

export interface Labelled {
  readonly id: PartId;
  readonly label: string;
  readonly anchor: Anchor;
  readonly explode: Explode;
}

export function labelledParts(m: Calibre = MOVEMENT): Labelled[] {
  const out: Labelled[] = [];
  for (const p of m.parts)
    if (p.label && p.anchor) out.push({ id: p.id, label: p.label, anchor: p.anchor, explode: p.explode });
  const start = (p: Labelled) => (p.explode.lift > 0 ? p.explode.window[0] : 2);
  return out.sort((a, b) => start(a) - start(b));
}

export const LABELLED: readonly Labelled[] = labelledParts();

export function anchorAt(p: Labelled, apart: number): Vec3 {
  return [p.anchor.at[0], -p.anchor.at[1], p.anchor.z + liftOf(p.explode, apart)];
}

const STANDS_FOR: Partial<Record<PartId, PartId>> = {
  "barrel-screws": "barrel-bridge",
  "train-screws": "train-bridge",
  "pallet-screws": "pallet-bridge",
  "cock-screws": "balance-cock",
  arbor: "barrel",
};

export function labelledFor(id: string): PartId | null {
  const named = STANDS_FOR[id as PartId] ?? id;
  return LABELLED.some((p) => p.id === named) ? (named as PartId) : null;
}

export function litWith(id: PartId): PartId[] {
  return [id, ...Object.entries(STANDS_FOR).flatMap(([part, owner]) => (owner === id ? [part as PartId] : []))];
}

export const inOutCubic = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2);

export const apartMs = (from: number, to: number) => 1800 * Math.abs(to - from) + 200;

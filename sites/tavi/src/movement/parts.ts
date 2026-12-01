import { buildGeometry, type CalibreSpec, type Geometry, type Toothed, type Wheel } from "./calibre.ts";
import { DEG, lerp, polar, type Pt } from "./geometry.ts";

export type Material = "plate" | "bridge" | "brass" | "gilt" | "steel" | "spring" | "balance" | "screw" | "hair";

export type Ink = "brass" | "gilt" | "steel" | "spring" | "balance" | "screw" | null;

export const PART_IDS = [
  "minute-hand",
  "seconds-hand",
  "hour-hand",
  "dial",
  "hour-wheel",
  "minute-wheel",
  "cannon",
  "plate",
  "crown",
  "barrel",
  "mainspring",
  "arbor",
  "lid",
  "centre",
  "third",
  "fourth",
  "escape",
  "pallet",
  "balance",
  "hairspring",
  "barrel-bridge",
  "barrel-screws",
  "ratchet",
  "crownwheel",
  "click",
  "train-bridge",
  "train-screws",
  "pallet-bridge",
  "pallet-screws",
  "balance-cock",
  "cock-screws",
] as const;

export type PartId = (typeof PART_IDS)[number];

export interface Explode {
  readonly lift: number;
  readonly window: readonly [number, number];
  readonly spin: number;
}

export interface Anchor {
  readonly at: Pt;
  readonly z: number;
  readonly phone: boolean;
}

export interface Part {
  readonly id: PartId;
  readonly label: string | null;
  readonly material: Material;
  readonly ink: Ink;
  readonly at: Pt;
  readonly gear: Toothed | null;
  readonly pinion: Toothed | null;
  readonly z: number;
  readonly explode: Explode;
  readonly anchor: Anchor | null;
}

export interface Calibre extends Geometry {
  readonly parts: readonly Part[];
}

export const NH35_CLASS: CalibreSpec = {
  name: "21,600 vph, NH35 class",
  vph: 21_600,
  plate: {
    R: 190,
    thickness: 10,
    holes: [
      [-150, 60],
      [150, 40],
      [-60, 165],
    ],
  },
  train: {
    barrel: { teeth: 72, r: 72, at: 225 },
    centre: { teeth: 80, r: 56, leaves: 12 },
    third: { teeth: 75, r: 46, leaves: 10, at: 0 },
    fourth: { teeth: 84, r: 42, leaves: 10, at: 65 },
    escape: { teeth: 15, r: 24, leaves: 7, at: 125 },
  },
  escapement: {
    line: 150,
    stones: 30,
    balanceDistance: 88,
    balanceR: 42,
    liftAngle: 50,
    impulsePin: 11,
    amplitude: 200,
  },
  winding: {
    ratchet: { teeth: 36, r: 34 },
    crownWheel: { teeth: 24, r: 17, at: 152 },
    stemDrop: 4,
  },
  feet: {
    barrelBridge: [
      [-152, -62],
      [-8, -112],
    ],
    trainBridge: [
      [-72, 60],
      [128, -54],
    ],
    palletBridge: [64, 150],
    balanceCock: [-98, 146],
  },
  dialSide: {
    motionWorks: { module: 1.5, cannon: 10, minuteWheel: { teeth: 30, leaves: 8, at: 300 }, hourWheel: 32 },
    dial: { R: 194, smallSeconds: 34 },
    hands: { hour: 112, minute: 172, seconds: 30 },
  },
};

const KINDS: Record<PartId, readonly [label: string | null, material: Material, ink: Ink]> = {
  "minute-hand": ["Minute hand", "screw", "screw"],
  "seconds-hand": ["Small seconds", "screw", "screw"],
  "hour-hand": ["Hour hand", "screw", "screw"],
  dial: ["Dial", "plate", null],
  "hour-wheel": ["Hour wheel", "brass", "brass"],
  "minute-wheel": ["Minute wheel", "steel", "steel"],
  cannon: ["Cannon pinion", "steel", "steel"],
  plate: ["Main plate", "plate", null],
  crown: ["Crown", "steel", "steel"],
  barrel: ["Barrel", "brass", "brass"],
  mainspring: ["Mainspring", "spring", "spring"],
  arbor: ["Barrel arbor", "steel", "steel"],
  lid: ["Barrel lid", "brass", "brass"],
  centre: ["Centre wheel", "gilt", "gilt"],
  third: ["Third wheel", "gilt", "gilt"],
  fourth: ["Fourth wheel", "gilt", "gilt"],
  escape: ["Escape wheel", "steel", "steel"],
  pallet: ["Pallet fork", "steel", "steel"],
  balance: ["Balance", "balance", "balance"],
  hairspring: ["Hairspring", "hair", null],
  "barrel-bridge": ["Barrel bridge", "bridge", null],
  "barrel-screws": [null, "screw", null],
  ratchet: ["Ratchet wheel", "steel", "steel"],
  crownwheel: ["Crown wheel", "steel", "steel"],
  click: ["Click", "steel", "steel"],
  "train-bridge": ["Train bridge", "bridge", null],
  "train-screws": [null, "screw", null],
  "pallet-bridge": ["Pallet bridge", "bridge", null],
  "pallet-screws": [null, "screw", null],
  "balance-cock": ["Balance cock", "bridge", null],
  "cock-screws": [null, "screw", null],
};

export const LIFT_RANK = 36;

const lift = (rank: number, from: number, to: number, spin = 0): Explode => ({
  lift: rank * LIFT_RANK,
  window: [from, to],
  spin,
});
const screws = (rank: number, from: number, to: number): Explode =>
  lift(rank + 0.9, Math.max(0, from - 0.06), to - 0.08, 2);

const EXPLODE: Record<PartId, Explode> = {
  "minute-hand": lift(0, 0, 1),
  "seconds-hand": lift(0, 0, 1),
  "hour-hand": lift(0, 0, 1),
  dial: lift(0, 0, 1),
  "hour-wheel": lift(0, 0, 1),
  "minute-wheel": lift(0, 0, 1),
  cannon: lift(0, 0, 1),
  plate: lift(0, 0, 1),
  crown: lift(0, 0, 1),
  barrel: lift(1, 0.6, 0.96),
  mainspring: lift(1, 0.6, 0.96),
  arbor: lift(1, 0.6, 0.96),
  lid: lift(2, 0.56, 0.92),
  centre: lift(3, 0.52, 0.88),
  third: lift(4, 0.46, 0.82),
  fourth: lift(5, 0.4, 0.76),
  escape: lift(6, 0.34, 0.7),
  pallet: lift(7, 0.18, 0.55),
  balance: lift(8, 0.08, 0.45),
  hairspring: lift(8, 0.08, 0.45),
  "barrel-bridge": lift(4, 0.32, 0.68),
  "barrel-screws": screws(4, 0.32, 0.68),
  ratchet: lift(6, 0.2, 0.56),
  crownwheel: lift(5, 0.22, 0.58),
  click: lift(5, 0.22, 0.58),
  "train-bridge": lift(7, 0.26, 0.62),
  "train-screws": screws(7, 0.26, 0.62),
  "pallet-bridge": lift(8, 0.14, 0.5),
  "pallet-screws": screws(8, 0.14, 0.5),
  "balance-cock": lift(9, 0.04, 0.4),
  "cock-screws": screws(9, 0.04, 0.4),
};

function placesOf(g: Geometry) {
  const { barrel: b, centre: c, third: t, fourth: fo, escape: e, pallet: pa, balance: ba, crownWheel: cw } = g;
  const { barrelBridge, trainBridge, palletBridge, balanceCock } = g.feet;
  const { cannon, minuteWheel, hourWheel } = g.motionWorks;
  const T = g.plate.thickness;
  const BB = T + 20.2;
  const click = polar(b.at, 50, -14 * DEG);

  const at: Record<PartId, Pt> = {
    "minute-hand": c.at,
    "seconds-hand": fo.at,
    "hour-hand": c.at,
    dial: [0, 0],
    "hour-wheel": hourWheel.at,
    "minute-wheel": minuteWheel.at,
    cannon: cannon.at,
    plate: [0, 0],
    crown: [-218, g.stemY],
    barrel: b.at,
    mainspring: b.at,
    arbor: b.at,
    lid: b.at,
    centre: c.at,
    third: t.at,
    fourth: fo.at,
    escape: e.at,
    pallet: pa.at,
    balance: ba.at,
    hairspring: ba.at,
    "barrel-bridge": b.at,
    "barrel-screws": barrelBridge[0],
    ratchet: b.at,
    crownwheel: cw.at,
    click,
    "train-bridge": t.at,
    "train-screws": trainBridge[0],
    "pallet-bridge": pa.at,
    "pallet-screws": palletBridge,
    "balance-cock": ba.at,
    "cock-screws": balanceCock,
  };

  const z: Record<PartId, number> = {
    "minute-hand": -11,
    "seconds-hand": -10,
    "hour-hand": -10,
    dial: -8.5,
    "hour-wheel": -6,
    "minute-wheel": -3,
    cannon: -6.5,
    plate: 0,
    crown: 5,
    barrel: T + 0.5,
    mainspring: T + 3.5,
    arbor: T + 0.5,
    lid: T + 9,
    centre: T + 11,
    third: T + 15,
    fourth: T + 19,
    escape: T + 23,
    pallet: T + 23,
    balance: T + 26,
    hairspring: T + 30.5,
    "barrel-bridge": T + 15,
    "barrel-screws": BB,
    ratchet: BB,
    crownwheel: BB,
    click: BB,
    "train-bridge": T + 28,
    "train-screws": T + 33.25,
    "pallet-bridge": T + 26,
    "pallet-screws": T + 30.25,
    "balance-cock": T + 32,
    "cock-screws": T + 37.25,
  };

  const pin = (point: Pt, height: number, phone = false): Anchor => ({ at: point, z: height, phone });
  const anchor: Partial<Record<PartId, Anchor>> = {
    plate: pin(polar([0, 0], 186, 62 * DEG), T, true),
    crown: pin([-238, g.stemY - 22], 5),
    barrel: pin(polar(b.at, 70, 200 * DEG), T + 3, true),
    mainspring: pin(polar(b.at, 44, 155 * DEG), T + 8.5),
    lid: pin(polar(b.at, 58, 250 * DEG), T + 10.2),
    centre: pin(polar(c.at, 50, 300 * DEG), T + 13.5, true),
    third: pin(polar(t.at, 42, 330 * DEG), T + 17.5),
    fourth: pin(polar(fo.at, 40, 20 * DEG), T + 21.5),
    escape: pin(polar(e.at, 26, 40 * DEG), T + 25, true),
    pallet: pin(lerp(pa.at, ba.at, 0.45), T + 25, true),
    balance: pin(polar(ba.at, 42, 200 * DEG), T + 29, true),
    hairspring: pin(polar(ba.at, 24, 250 * DEG), T + 30.5),
    "barrel-bridge": pin(polar(b.at, 40, 250 * DEG), T + 20),
    ratchet: pin(polar(b.at, 34, 290 * DEG), BB + 2.5),
    crownwheel: pin(polar(cw.at, 18, 200 * DEG), BB + 2.5),
    click: pin(polar(b.at, 46, -30 * DEG), BB + 1.6),
    "train-bridge": pin(t.at, T + 33, true),
    "pallet-bridge": pin(pa.at, T + 30),
    "balance-cock": pin(lerp(ba.at, balanceCock, 0.55), T + 37),
  };

  const gear: Partial<Record<PartId, Wheel>> = {
    barrel: b,
    centre: c,
    third: t,
    fourth: fo,
    escape: e,
    ratchet: g.ratchet,
    crownwheel: cw,
    "minute-wheel": minuteWheel,
    "hour-wheel": hourWheel,
  };
  const pinion: Partial<Record<PartId, Toothed>> = { cannon: { teeth: cannon.teeth, r: cannon.r } };

  return { at, z, anchor, gear, pinion };
}

export function buildCalibre(spec: CalibreSpec): Calibre {
  const geometry = buildGeometry(spec);
  const places = placesOf(geometry);
  const parts = PART_IDS.map((id): Part => {
    const [label, material, ink] = KINDS[id];
    const wheel = places.gear[id];
    return {
      id,
      label,
      material,
      ink,
      at: places.at[id],
      gear: wheel ? { teeth: wheel.teeth, r: wheel.r } : null,
      pinion: wheel?.pinion ?? places.pinion[id] ?? null,
      z: places.z[id],
      explode: EXPLODE[id],
      anchor: places.anchor[id] ?? null,
    };
  });
  return { ...geometry, parts };
}

export const MOVEMENT: Calibre = buildCalibre(NH35_CLASS);

export function partOf(calibre: Calibre, id: PartId): Part {
  const found = calibre.parts.find((p) => p.id === id);
  if (!found) throw new Error(`No part "${id}" in ${calibre.spec.name}`);
  return found;
}

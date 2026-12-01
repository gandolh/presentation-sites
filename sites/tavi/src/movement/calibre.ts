import { DEG, polar, type Pt } from "./geometry.ts";

export interface Toothed {
  readonly teeth: number;
  readonly r: number;
}

export interface Wheel extends Toothed {
  readonly at: Pt;
  readonly pinion: Toothed | null;
}

interface WheelSpec {
  readonly teeth: number;
  readonly r: number;
}
interface ArborSpec extends WheelSpec {
  readonly leaves: number;
  readonly at: number;
}

export interface CalibreSpec {
  readonly name: string;
  readonly vph: number;
  readonly plate: { readonly R: number; readonly thickness: number; readonly holes: readonly Pt[] };
  readonly train: {
    readonly barrel: WheelSpec & { readonly at: number };
    readonly centre: WheelSpec & { readonly leaves: number };
    readonly third: ArborSpec;
    readonly fourth: ArborSpec;
    readonly escape: ArborSpec;
  };
  readonly escapement: {
    readonly line: number;
    readonly stones: number;
    readonly balanceDistance: number;
    readonly balanceR: number;
    readonly liftAngle: number;
    readonly impulsePin: number;
    readonly amplitude: number;
  };
  readonly winding: {
    readonly ratchet: WheelSpec;
    readonly crownWheel: WheelSpec & { readonly at: number };
    readonly stemDrop: number;
  };
  readonly feet: {
    readonly barrelBridge: readonly [Pt, Pt];
    readonly trainBridge: readonly [Pt, Pt];
    readonly palletBridge: Pt;
    readonly balanceCock: Pt;
  };
  readonly dialSide: {
    readonly motionWorks: {
      readonly module: number;
      readonly cannon: number;
      readonly minuteWheel: { readonly teeth: number; readonly leaves: number; readonly at: number };
      readonly hourWheel: number;
    };
    readonly dial: { readonly R: number; readonly smallSeconds: number };
    readonly hands: { readonly hour: number; readonly minute: number; readonly seconds: number };
  };
}

export type TrainId = "barrel" | "centre" | "third" | "fourth" | "escape";

type Arbor = Wheel & { readonly pinion: Toothed };

export interface Geometry {
  readonly spec: CalibreSpec;
  readonly plate: CalibreSpec["plate"];
  readonly barrel: Wheel;
  readonly centre: Arbor;
  readonly third: Arbor;
  readonly fourth: Arbor;
  readonly escape: Arbor;
  readonly pallet: { readonly at: Pt };
  readonly balance: { readonly at: Pt; readonly r: number };
  readonly ratchet: Wheel;
  readonly crownWheel: Wheel;
  readonly stemY: number;
  readonly feet: CalibreSpec["feet"];
  readonly line: number;
  readonly motionWorks: {
    readonly cannon: Wheel;
    readonly minuteWheel: Arbor;
    readonly hourWheel: Wheel;
  };
  readonly dial: { readonly R: number; readonly smallSeconds: { readonly at: Pt; readonly r: number } };
  readonly hands: CalibreSpec["dialSide"]["hands"];
}

export function moduleOf(w: Toothed): number {
  return (2 * w.r) / w.teeth;
}

function pinionFor(leaves: number, driver: Toothed): Toothed {
  return { teeth: leaves, r: (leaves * moduleOf(driver)) / 2 };
}

export function buildGeometry(spec: CalibreSpec): Geometry {
  const t = spec.train;
  const centre: Arbor = {
    at: [0, 0],
    teeth: t.centre.teeth,
    r: t.centre.r,
    pinion: pinionFor(t.centre.leaves, t.barrel),
  };
  const barrel: Wheel = {
    teeth: t.barrel.teeth,
    r: t.barrel.r,
    pinion: null,
    at: polar(centre.at, t.barrel.r + centre.pinion.r, t.barrel.at * DEG),
  };
  const driven = (s: ArborSpec, driver: Wheel): Arbor => {
    const pinion = pinionFor(s.leaves, driver);
    return { teeth: s.teeth, r: s.r, pinion, at: polar(driver.at, driver.r + pinion.r, s.at * DEG) };
  };
  const third = driven(t.third, centre);
  const fourth = driven(t.fourth, third);
  const escape = driven(t.escape, fourth);

  const e = spec.escapement;
  const line = e.line * DEG;
  const pallet = { at: polar(escape.at, escape.r / Math.cos(e.stones * DEG), line) };
  const balance = { at: polar(escape.at, e.balanceDistance, line), r: e.balanceR };

  const w = spec.winding;
  const ratchet: Wheel = { teeth: w.ratchet.teeth, r: w.ratchet.r, pinion: null, at: barrel.at };
  const crownWheel: Wheel = {
    teeth: w.crownWheel.teeth,
    r: w.crownWheel.r,
    pinion: null,
    at: polar(barrel.at, w.ratchet.r + w.crownWheel.r, w.crownWheel.at * DEG),
  };

  const d = spec.dialSide;
  const mw = d.motionWorks;
  const pitch = (teeth: number) => (teeth * mw.module) / 2;
  const cannon: Wheel = { teeth: mw.cannon, r: pitch(mw.cannon), pinion: null, at: centre.at };
  const minuteWheel: Arbor = {
    teeth: mw.minuteWheel.teeth,
    r: pitch(mw.minuteWheel.teeth),
    pinion: { teeth: mw.minuteWheel.leaves, r: pitch(mw.minuteWheel.leaves) },
    at: polar(centre.at, cannon.r + pitch(mw.minuteWheel.teeth), mw.minuteWheel.at * DEG),
  };
  const hourWheel: Wheel = { teeth: mw.hourWheel, r: pitch(mw.hourWheel), pinion: null, at: centre.at };

  return {
    spec,
    plate: spec.plate,
    barrel,
    centre,
    third,
    fourth,
    escape,
    pallet,
    balance,
    ratchet,
    crownWheel,
    stemY: crownWheel.at[1] + w.stemDrop,
    feet: spec.feet,
    line,
    motionWorks: { cannon, minuteWheel, hourWheel },
    dial: { R: d.dial.R, smallSeconds: { at: fourth.at, r: d.dial.smallSeconds } },
    hands: d.hands,
  };
}

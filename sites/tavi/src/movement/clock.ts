import type { Toothed, TrainId } from "./calibre.ts";
import { angleTo, DEG, polar } from "./geometry.ts";
import { MOVEMENT, type Calibre } from "./parts.ts";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const HANDS_START = 10 * 3600 + 10 * 60 + 30;

export const RESERVE_HOURS = 41;

const LOW_AMPLITUDE = 0.65;

export interface ClockOptions {
  readonly amplitude?: number;
  readonly reserve?: number;
  readonly time?: number;
}

interface Hands {
  readonly hour: number;
  readonly minute: number;
  readonly seconds: number;
}

export interface ClockState {
  readonly beats: number;
  readonly steps: number;
  readonly balance: number;
  readonly fork: number;
  readonly train: Readonly<Record<TrainId, number>>;
  readonly hands: Hands;
}

function halfLift(calibre: Calibre): number {
  return (calibre.spec.escapement.liftAngle / 2) * DEG;
}

export function escEase(p: number): number {
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  if (p < 0.15) return -0.04 * Math.sin((Math.PI * p) / 0.15);
  if (p < 0.82) {
    const u = (p - 0.15) / 0.67;
    return 0.82 * u * u * (3 - 2 * u);
  }
  return 0.82 + 0.18 * Math.min(1, (p - 0.82) / 0.06);
}

export function forkAngle(theta: number, calibre: Calibre = MOVEMENT): number {
  const { pallet, balance } = calibre;
  const lift = halfLift(calibre);
  const pin = polar(
    balance.at,
    calibre.spec.escapement.impulsePin,
    angleTo(balance.at, pallet.at) + clamp(theta, -lift, lift),
  );
  let a = angleTo(pallet.at, pin) - angleTo(pallet.at, balance.at);
  while (a > Math.PI) a -= 2 * Math.PI;
  while (a < -Math.PI) a += 2 * Math.PI;
  return a;
}

export function bankings(calibre: Calibre = MOVEMENT): readonly [number, number] {
  const lift = halfLift(calibre);
  const a = forkAngle(-lift, calibre);
  const b = forkAngle(lift, calibre);
  return a < b ? [a, b] : [b, a];
}

export function trainRatios(calibre: Calibre = MOVEMENT): Readonly<Record<TrainId, number>> {
  const { barrel, centre, third, fourth, escape } = calibre;
  const mesh = (wheel: Toothed, pinion: Toothed) => -pinion.teeth / wheel.teeth;
  const fourthTurns = mesh(fourth, escape.pinion);
  const thirdTurns = fourthTurns * mesh(third, fourth.pinion);
  const centreTurns = thirdTurns * mesh(centre, third.pinion);
  const barrelTurns = centreTurns * mesh(barrel, centre.pinion);
  return { escape: 1, fourth: fourthTurns, third: thirdTurns, centre: centreTurns, barrel: barrelTurns };
}

export function motionRatio(calibre: Calibre = MOVEMENT): number {
  const { cannon, minuteWheel, hourWheel } = calibre.motionWorks;
  return (cannon.teeth / minuteWheel.teeth) * (minuteWheel.pinion.teeth / hourWheel.teeth);
}

function handsOf(train: Readonly<Record<TrainId, number>>, time: number, calibre: Calibre): Hands {
  const turn = 2 * Math.PI;
  const from = (period: number) => ((time % period) / period) * turn;
  return {
    hour: from(43_200) - train.centre * motionRatio(calibre),
    minute: from(3600) - train.centre,
    seconds: from(60) - train.fourth,
  };
}

export function amplitudeAt(reserve: number, calibre: Calibre = MOVEMENT): number {
  const left = clamp(reserve, 0, RESERVE_HOURS);
  const full = calibre.spec.escapement.amplitude;
  const share = left / RESERVE_HOURS;
  return full * (LOW_AMPLITUDE + (1 - LOW_AMPLITUDE) * share) * Math.min(1, left);
}

export function stateAt(t: number, options: ClockOptions = {}, calibre: Calibre = MOVEMENT): ClockState {
  const reserve = options.reserve ?? RESERVE_HOURS;
  const stopped = reserve <= 0;
  const amplitude = Math.max((options.amplitude ?? amplitudeAt(reserve, calibre)) * DEG, 1e-6);
  const lift = halfLift(calibre);
  const halfWindow = Math.asin(Math.min(1, lift / amplitude)) / Math.PI;

  const phi = (t * calibre.spec.vph) / 3600;
  const theta = stopped ? 0 : amplitude * Math.cos(Math.PI * phi);
  const beats = Math.floor(phi);
  const p = stopped ? 0 : clamp((phi - beats - 0.5 + halfWindow) / (2 * halfWindow), 0, 1);
  const steps = beats + escEase(p);

  const escape = steps * ((2 * Math.PI) / (2 * calibre.escape.teeth));
  const r = trainRatios(calibre);
  const train = {
    barrel: escape * r.barrel,
    centre: escape * r.centre,
    third: escape * r.third,
    fourth: escape * r.fourth,
    escape,
  };
  const hands = handsOf(train, options.time ?? HANDS_START, calibre);
  return { beats, steps, balance: theta, fork: forkAngle(theta, calibre), train, hands };
}

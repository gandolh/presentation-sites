import { bankings, stateAt, type ClockOptions } from "../clock.ts";
import { angleTo, DEG, distance, polar, type Pt } from "../geometry.ts";
import { MOVEMENT, type Calibre } from "../parts.ts";
import { circ, crossings, f, gearOutline, P } from "./draw.ts";
import { hairspringAt, STUD } from "./pieces.ts";

const O: Pt = [0, 0];
const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
const times = (a: Pt, k: number): Pt => [a[0] * k, a[1] * k];
const unit = (a: Pt): Pt => times(a, 1 / Math.hypot(a[0], a[1]));
const mid = (a: Pt, b: Pt): Pt => times(add(a, b), 0.5);
const turn = (a: Pt, angle: number): Pt => [
  a[0] * Math.cos(angle) - a[1] * Math.sin(angle),
  a[0] * Math.sin(angle) + a[1] * Math.cos(angle),
];
const polygon = (points: readonly Pt[]) => `M${points.map(P).join(" L")} Z`;

function convexHull(points: readonly Pt[]): Pt[] {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list: readonly Pt[]) => {
    const out: Pt[] = [];
    for (const p of list) {
      while (out.length >= 2) {
        const a = out.at(-2);
        const b = out.at(-1);
        if (!a || !b || cross(a, b, p) > 0) break;
        out.pop();
      }
      out.push(p);
    }
    return out.slice(0, -1);
  };
  return [...half(sorted), ...half([...sorted].reverse())];
}

export const WINDOW = { unlocked: 0.15, letOff: 0.82, landed: 0.88 } as const;

export function windowMoment(p: number, beat = 0, calibre: Calibre = MOVEMENT): number {
  const { amplitude, liftAngle } = calibre.spec.escapement;
  const half = Math.asin(Math.min(1, liftAngle / 2 / amplitude)) / Math.PI;
  return (beat + 0.5 - half + p * 2 * half) / (calibre.spec.vph / 3600);
}

function beatMoment(share: number, beat: number, calibre: Calibre = MOVEMENT): number {
  return (beat + share) / (calibre.spec.vph / 3600);
}

const SHOWN_BEAT = 2;

export const ESCAPEMENT_HOLDS: Readonly<Record<string, number>> = {
  "1": beatMoment(0.25, SHOWN_BEAT),
  "2": windowMoment(WINDOW.unlocked / 2, SHOWN_BEAT),
  "3": windowMoment(0.5, SHOWN_BEAT),
  "4": windowMoment(0.94, SHOWN_BEAT),
};

export const BALANCE_START = beatMoment(0.25, 0);

export interface ClosePose {
  readonly t: number;
  readonly beats: number;
  readonly escape: number;
  readonly fork: number;
  readonly balance: number;
  readonly theta: number;
  readonly amplitude: number;
}

export function poseAt(t: number, options: ClockOptions = {}, calibre: Calibre = MOVEMENT): ClosePose {
  const s = stateAt(t, options, calibre);
  return {
    t,
    beats: s.beats,
    escape: s.train.escape / DEG,
    fork: s.fork / DEG,
    balance: s.balance / DEG,
    theta: s.balance,
    amplitude: options.amplitude ?? calibre.spec.escapement.amplitude,
  };
}

const count = new Intl.NumberFormat("en-GB");
const signed = (deg: number) => {
  const whole = Math.round(deg);
  return `${whole < 0 ? "−" : whole > 0 ? "+" : ""}${Math.abs(whole)}°`;
};

export function readoutsAt(pose: ClosePose): Readonly<Record<string, string>> {
  const within = (((pose.escape % 360) + 360) % 360).toFixed(1);
  return {
    beats: count.format(pose.beats),
    escape: `${within === "360.0" ? "0.0" : within}°`,
    balance: signed(pose.balance),
    amplitude: `${Math.round(pose.amplitude)}°`,
  };
}

const TOOTH = {
  heel: 6.5,
  heelDrop: 1.1,
  lean: 10,
  back: 19,
  backCurve: 15.5,
  backDepth: 3.8,
} as const;

const ROOT = 0.66;

export function toothOutline(a: number, R: number): readonly Pt[] {
  const root = R * ROOT;
  const backRoot = polar(O, root, a - TOOTH.back * DEG);
  const control = polar(O, R - TOOTH.backDepth, a - TOOTH.backCurve * DEG);
  const heel = polar(O, R - TOOTH.heelDrop, a - TOOTH.heel * DEG);
  const curve = Array.from({ length: 7 }, (_, i): Pt => {
    const u = (i + 1) / 8;
    return add(add(times(backRoot, (1 - u) ** 2), times(control, 2 * u * (1 - u))), times(heel, u * u));
  });
  return [backRoot, ...curve, heel, polar(O, R, a), polar(O, root, a - TOOTH.lean * DEG)];
}

function teethPath(N: number, R: number, start: number) {
  const root = R * ROOT;
  const pitch = (2 * Math.PI) / N;
  let d = "";
  for (let i = 0; i < N; i++) {
    const a = start + i * pitch;
    const backRoot = polar(O, root, a - TOOTH.back * DEG);
    const control = polar(O, R - TOOTH.backDepth, a - TOOTH.backCurve * DEG);
    const heel = polar(O, R - TOOTH.heelDrop, a - TOOTH.heel * DEG);
    const front = polar(O, root, a - TOOTH.lean * DEG);
    const next = polar(O, root, a + pitch - TOOTH.back * DEG);
    d += `${i ? "L" : "M"}${P(backRoot)} Q${P(control)} ${P(heel)} L${P(polar(O, R, a))} L${P(front)} A${f(root)} ${f(root)} 0 0 1 ${P(next)} `;
  }
  return d + "Z";
}

const STONE_LENGTH = 6.5;
const FACE_POINTS = 9;

export interface Stone {
  readonly outline: readonly Pt[];
  readonly lockCorner: Pt;
  readonly letOff: Pt;
  readonly lock: Pt;
  readonly tooth: number;
  readonly beat: number;
}

const forkLine = (m: Calibre) => angleTo(m.pallet.at, m.balance.at);

const inFork = (m: Calibre, q: Pt, fork: number) => turn(sub(q, m.pallet.at), -(forkLine(m) + fork));

const halfPitch = (m: Calibre) => Math.PI / m.escape.teeth;

export function palletStones(m: Calibre = MOVEMENT): readonly [Stone, Stone] {
  const { at: E, r: R } = m.escape;
  const start = stateAt(0, {}, m).fork;
  const cut = (side: -1 | 1): Stone => {
    const touch = m.line + side * m.spec.escapement.stones * DEG;
    const contact = polar(E, R, touch);
    const lockedFirst = distance(E, add(m.pallet.at, turn(sub(contact, m.pallet.at), start))) < R;
    const beat = lockedFirst ? 0 : 1;
    const tooth = touch - beat * halfPitch(m);
    const tipAt = (p: number) => {
      const s = stateAt(windowMoment(p, beat, m), {}, m);
      return inFork(m, polar(E, R, tooth + s.train.escape), s.fork);
    };
    const lock = tipAt(0);
    const face = Array.from({ length: FACE_POINTS }, (_, i) =>
      tipAt(WINDOW.unlocked + ((WINDOW.letOff - WINDOW.unlocked) * i) / (FACE_POINTS - 1)),
    );
    const lockCorner = face[0] ?? lock;
    const letOff = face.at(-1) ?? lock;
    const back = times(unit(sub(lock, lockCorner)), STONE_LENGTH);
    return {
      outline: [...face, add(letOff, back), add(lockCorner, back)],
      lockCorner,
      letOff,
      lock,
      tooth,
      beat,
    };
  };
  return [cut(-1), cut(1)];
}

const LEVER = { root: 1.9, end: 1.5 } as const;

const leverEnd = (m: Calibre) => distance(m.pallet.at, m.balance.at) - m.spec.escapement.impulsePin - 1.6 - 3.7;

export function leverHalf(x: number, m: Calibre = MOVEMENT): number {
  return LEVER.root + ((LEVER.end - LEVER.root) * x) / (leverEnd(m) + 0.5);
}

export function forkShapes(m: Calibre = MOVEMENT): readonly (readonly Pt[])[] {
  const reach = distance(m.pallet.at, m.balance.at);
  const pin = m.spec.escapement.impulsePin;
  const bottom = reach - pin - 1.6;
  const mouth = reach - pin + 0.1;
  const slot = 1.55;
  const end = leverEnd(m);

  const arms = palletStones(m).flatMap(({ lockCorner, letOff, lock }) => {
    const along = unit(sub(lock, lockCorner));
    const across = unit(sub(letOff, lockCorner));
    const tailLock = add(add(lockCorner, times(along, STONE_LENGTH + 0.8)), times(across, -1));
    const tailLetOff = add(add(letOff, times(along, STONE_LENGTH + 0.8)), times(across, 1));
    const jaw = [tailLock, tailLetOff, sub(tailLetOff, times(along, 4)), sub(tailLock, times(along, 4))];
    const toward = unit(mid(tailLock, tailLetOff));
    const side: Pt = [-toward[1] * 2.2, toward[0] * 2.2];
    return [jaw, convexHull([side, times(side, -1), tailLock, tailLetOff])];
  });
  const lever: Pt[] = [
    [0, LEVER.root],
    [end + 0.5, LEVER.end],
    [end + 0.5, -LEVER.end],
    [0, -LEVER.root],
  ];
  const upper: Pt[] = [
    [end, LEVER.end],
    [bottom - 0.8, 3],
    [mouth + 0.6, 5.3],
    [mouth + 2.6, 5],
    [mouth + 1.6, 3.7],
    [mouth + 0.8, 2.6],
    [mouth, slot],
    [bottom, slot],
  ];
  const fork = [...upper, ...upper.map(([x, y]): Pt => [x, -y]).reverse()];
  const boss = Array.from({ length: 24 }, (_, i) => polar(O, 2.8, (i / 24) * 2 * Math.PI));
  return [boss, ...arms, lever, fork];
}

const BANKING_AT = 26;
export const BANKING_R = 1.4;

export function bankingPins(m: Calibre = MOVEMENT): readonly [Pt, Pt] {
  const half = leverHalf(BANKING_AT, m);
  const [low, high] = bankings(m);
  const pinAt = (angle: number, side: number) =>
    add(m.pallet.at, turn([BANKING_AT, side * (half + BANKING_R)], forkLine(m) + angle));
  return [pinAt(low, -1), pinAt(high, 1)];
}

type ClosePoseName = "escapement" | "balance";

const STEPS: Record<ClosePoseName, Record<string, string>> = {
  escapement: {
    escape: "s1 s3 s4 s5",
    pallet: "s1 s2 s3 s4 s5",
    banking: "s1 s4",
    roller: "s2",
    pin: "s2 s3",
    balance: "s2",
    hairspring: "s2",
  },
  balance: {
    escape: "",
    pallet: "s4",
    banking: "",
    roller: "",
    pin: "s4",
    balance: "s1 s2 s5",
    hairspring: "s1 s3 s5",
  },
};

const turning = (c: Pt, name: string, angle: number, inner: string, base = 0) =>
  `<g transform="translate(${P(c)})${base ? ` rotate(${f(base)})` : ""}"><g data-clock="${name}" transform="rotate(${f(angle)})">${inner}</g></g>`;

const solid = (shapes: readonly (readonly Pt[])[]) =>
  shapes.map((s) => `<path class="ol" d="${polygon(s)}"/>`).join("") +
  shapes.map((s) => `<path class="fl" d="${polygon(s)}"/>`).join("");

function escapeWheel(m: Calibre, pose: ClosePose, steps: string) {
  const { teeth, r, pinion } = m.escape;
  const first = palletStones(m).find((s) => s.beat === 0)?.tooth ?? 0;
  const body =
    `<path class="fo" fill-rule="evenodd" d="${teethPath(teeth, r, first)} ${crossings(5, r * ROOT - 2.6, 4.6, 1.6, 10)}"/>` +
    `<path class="pin fo" d="${gearOutline(pinion.teeth, 3.6, { add: 1.1, ded: 1.4, tipW: 0.22 })}"/><circle class="hub fo" r="1.8"/>`;
  return `<g class="part p-escape ${steps}" data-part="escape">${turning(m.escape.at, "escape", pose.escape, body)}</g>`;
}

function fork(m: Calibre, pose: ClosePose, steps: string) {
  const stones = palletStones(m)
    .map((s) => `<path class="stone" d="${polygon(s.outline)}"/>`)
    .join("");
  const inner =
    `<g class="fork-body">${solid(forkShapes(m))}<circle class="hub fo" r="1.4"/></g>` +
    `<g class="part p-stones" data-part="stones">${stones}</g>`;
  return `<g class="part p-pallet ${steps}" data-part="pallet">${turning(m.pallet.at, "fork", pose.fork, inner, forkLine(m) / DEG)}</g>`;
}

function bankingsOf(m: Calibre, steps: string) {
  const pins = bankingPins(m)
    .map((c) => `<circle class="fo" cx="${f(c[0])}" cy="${f(c[1])}" r="${BANKING_R}"/>`)
    .join("");
  return `<g class="part p-banking ${steps}">${pins}</g>`;
}

const pinAngle = (m: Calibre) => angleTo(m.balance.at, m.pallet.at);

function roller(m: Calibre, pose: ClosePose, steps: string) {
  const pin = pinAngle(m);
  const notch = polar(O, 6.4, pin);
  const inner =
    `<circle class="fo" r="12.5"/>` +
    `<path class="fo" fill-rule="evenodd" d="${circ(O, 6.4)} ${circ(notch, 1.7)}"/><circle class="hub fo" r="2.2"/>`;
  return `<g class="part p-roller ${steps}" data-part="roller">${turning(m.balance.at, "balance", pose.balance, inner)}</g>`;
}

function impulsePin(m: Calibre, pose: ClosePose, steps: string) {
  const at = polar(O, m.spec.escapement.impulsePin, pinAngle(m));
  const inner = `<circle class="jewel-pin" cx="${f(at[0])}" cy="${f(at[1])}" r="1.3"/>`;
  return `<g class="part p-impulse ${steps}" data-part="impulse-pin">${turning(m.balance.at, "balance", pose.balance, inner)}</g>`;
}

function balanceWheel(m: Calibre, pose: ClosePose, steps: string, index: boolean) {
  const { r } = m.balance;
  const pin = pinAngle(m);
  const arms = [60, 180, 300].map((a) => {
    const u = polar(O, 1, pin + a * DEG);
    const n: Pt = [-u[1], u[0]];
    return [
      add(times(u, 3), times(n, 1.7)),
      add(times(u, r - 3), times(n, 1.7)),
      add(times(u, r - 3), times(n, -1.7)),
      add(times(u, 3), times(n, -1.7)),
    ];
  });
  const hub = Array.from({ length: 24 }, (_, i) => polar(O, 4.8, (i / 24) * 2 * Math.PI));
  const rim =
    `<path class="ol" fill-rule="evenodd" d="${circ(O, r)} ${circ(O, r - 4.6)}"/>` +
    arms.map((s) => `<path class="ol" d="${polygon(s)}"/>`).join("") +
    `<path class="ol" d="${polygon(hub)}"/>` +
    `<path class="fl" fill-rule="evenodd" d="${circ(O, r)} ${circ(O, r - 4.6)}"/>` +
    arms.map((s) => `<path class="fl" d="${polygon(s)}"/>`).join("") +
    `<path class="fl" d="${polygon(hub)}"/>`;
  const screws = [15, 105, 195, 285]
    .map((a) => {
      const q = polar(O, r - 2.3, pin + a * DEG);
      return `<circle class="fo" cx="${f(q[0])}" cy="${f(q[1])}" r="2.6"/>`;
    })
    .join("");
  const mark = index ? `<path class="index-mark" d="M${P(polar(O, r - 6.5, pin))} L${P(polar(O, r + 4, pin))}"/>` : "";
  const collet = `<g class="collet"><circle class="fo" r="6"/><circle class="hub fo" r="2.2"/></g>`;
  return `<g class="part p-balance ${steps}" data-part="balance">${turning(m.balance.at, "balance", pose.balance, rim + screws + collet + mark)}</g>`;
}

function hairspringOf(m: Calibre, pose: ClosePose, steps: string) {
  const stud = polar(m.balance.at, STUD.r, STUD.at);
  const studShape = `<rect class="fo" x="-1.7" y="-1.2" width="3.4" height="2.4" rx="0.4" transform="translate(${P(stud)}) rotate(290)"/>`;
  return `<g class="part p-hairspring ${steps}" data-part="hairspring"><path class="hair" data-clock="hair" d="${hairspringAt(pose.theta, m)}"/>${studShape}</g>`;
}

function liftWindow(m: Calibre) {
  const c = m.balance.at;
  const half = (m.spec.escapement.liftAngle / 2) * DEG;
  const pin = pinAngle(m);
  const R = m.balance.r + 7;
  const from = polar(c, R, pin - half);
  const to = polar(c, R, pin + half);
  const tick = (a: number) => `M${P(polar(c, R - 2.2, a))} L${P(polar(c, R + 2.2, a))}`;
  const label = polar(c, R + 4.5, pin - half - 4 * DEG);
  return (
    `<g class="window"><path d="M${P(from)} A${f(R)} ${f(R)} 0 0 1 ${P(to)} ${tick(pin - half)} ${tick(pin + half)}"/>` +
    `<text x="${f(label[0])}" y="${f(label[1])}" text-anchor="end">Lift window, ${m.spec.escapement.liftAngle}°</text></g>`
  );
}

const CUT = 15.5;

const escapeAttr = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export interface CloseUpOptions {
  readonly pose: ClosePoseName;
  readonly id: string;
  readonly viewBox: string;
  readonly label: string;
  readonly t: number;
  readonly calibre?: Calibre;
}

export function closeUpSvg({ pose: name, id, viewBox, label, t, calibre: m = MOVEMENT }: CloseUpOptions) {
  const pose = poseAt(t, {}, m);
  const steps = STEPS[name];
  const plate = `<g class="part p-plate" data-part="plate"><circle class="fo" r="${m.plate.R}"/></g>`;
  const lower =
    plate +
    bankingsOf(m, steps.banking ?? "") +
    escapeWheel(m, pose, steps.escape ?? "") +
    roller(m, pose, steps.roller ?? "") +
    fork(m, pose, steps.pallet ?? "") +
    impulsePin(m, pose, steps.pin ?? "");
  const upper =
    balanceWheel(m, pose, steps.balance ?? "", name === "balance") + hairspringOf(m, pose, steps.hairspring ?? "");
  const c = m.balance.at;
  const body =
    name === "escapement"
      ? `<clipPath id="${escapeAttr(id)}-cut"><path clip-rule="evenodd" d="M-400 -400 H400 V400 H-400 Z ${circ(c, CUT)}"/></clipPath>` +
        lower +
        `<g clip-path="url(#${escapeAttr(id)}-cut)">${upper}</g>` +
        `<circle class="cut" cx="${f(c[0])}" cy="${f(c[1])}" r="${CUT}"/>`
      : lower + upper + liftWindow(m);
  return (
    `<svg class="movement diagram closeup mode-${name}" id="${escapeAttr(id)}" viewBox="${escapeAttr(viewBox)}" role="img" aria-label="${escapeAttr(label)}" xmlns="http://www.w3.org/2000/svg">` +
    `<g class="mv">${body}</g></svg>`
  );
}

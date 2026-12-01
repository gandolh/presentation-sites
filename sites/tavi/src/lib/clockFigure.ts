import { poseAt, readoutsAt } from "../movement/svg/escapement";
import { hairspringAt } from "../movement/svg/pieces";
import { heldAt, hold, markClock, onFigureChange, release, speedOf } from "./figure";
import { isPlaying, subscribe } from "./playback";

const MAX_STEP = 0.25;

type Poser = (pose: Readonly<Record<string, unknown>>) => unknown;

declare global {
  interface Window {
    taviPose?: (figure: string, pose: Readonly<Record<string, unknown>>) => unknown;
  }
}

const posers = new Map<string, Poser>();

export function registerPose(figure: string, poser: Poser): void {
  if (!import.meta.env.DEV) return;
  posers.set(figure, poser);
  window.taviPose = (id, pose) => posers.get(id)?.(pose);
}

export interface ClockFigureOptions {
  readonly holds?: Readonly<Record<string, number>>;
  readonly start?: number;
}

export function startClockFigure(name: string, { holds = {}, start = 0 }: ClockFigureOptions = {}): void {
  const figure = document.getElementById(`${name}-figure`);
  if (!figure) return;
  const turning = (key: string) => [...figure.querySelectorAll<SVGElement>(`[data-clock="${key}"]`)];
  const groups = { escape: turning("escape"), fork: turning("fork"), balance: turning("balance") };
  const hair = turning("hair");
  const readouts = [...figure.querySelectorAll<HTMLElement>("[data-readout]")];

  let t = start;
  const render = () => {
    const pose = poseAt(t);
    markClock(figure, t);
    const rotate = (els: readonly SVGElement[], deg: number) => {
      for (const el of els) el.setAttribute("transform", `rotate(${deg.toFixed(3)})`);
    };
    rotate(groups.escape, pose.escape);
    rotate(groups.fork, pose.fork);
    rotate(groups.balance, pose.balance);
    if (hair.length) {
      const d = hairspringAt(pose.theta);
      for (const el of hair) el.setAttribute("d", d);
    }
    const text = readoutsAt(pose);
    for (const el of readouts) {
      const value = text[el.dataset.readout ?? ""];
      if (value !== undefined && el.textContent !== value) el.textContent = value;
    }
    return pose;
  };

  let onScreen = false;
  const running = () => heldAt(figure) === null && isPlaying() && onScreen && document.visibilityState === "visible";

  let raf = 0;
  let last = 0;
  const frame = (now: number) => {
    raf = 0;
    if (!running()) return;
    t += Math.min((now - last) / 1000, MAX_STEP) / speedOf(figure);
    last = now;
    render();
    raf = requestAnimationFrame(frame);
  };
  const update = () => {
    if (running()) {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    } else if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };

  let step: string | undefined;
  let held: number | null = null;
  const sync = () => {
    if (figure.dataset.step !== step) {
      step = figure.dataset.step;
      const moment = step === undefined ? undefined : holds[step];
      if (moment !== undefined) hold(figure, moment);
      else release(figure);
    }
    const now = heldAt(figure);
    if (now !== null && now !== held) {
      t = now;
      render();
    }
    held = now;
    update();
  };

  render();
  sync();
  onFigureChange(figure, sync);
  subscribe(update);
  document.addEventListener("visibilitychange", update);
  new IntersectionObserver(([entry]) => {
    onScreen = entry?.isIntersecting ?? false;
    update();
  }).observe(figure);

  registerPose(name, (pose) => {
    const at = Number(pose.t);
    if (!Number.isFinite(at)) return undefined;
    hold(figure, at);
    return poseAt(at);
  });
}

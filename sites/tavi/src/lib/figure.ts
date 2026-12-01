import { RESERVE_HOURS } from "../movement/clock.ts";

export type Speed = 1 | 10 | 100;

export interface Pose {
  readonly e: number;
}

const EVENT = "tavi:figure";
const SPEEDS: readonly Speed[] = [1, 10, 100];

function changed(figure: HTMLElement) {
  figure.dispatchEvent(new CustomEvent(EVENT));
}

export function setPose(figure: HTMLElement, name: string, { e }: Pose): void {
  figure.dataset.step = name;
  figure.style.setProperty("--e", String(e));
  figure.querySelector<SVGSVGElement>("svg.movement")?.style.removeProperty("--e");
  changed(figure);
}

export function setFocus(figure: HTMLElement, part: string | null): void {
  const lit = part ?? figure.dataset.pick ?? null;
  if (lit === null) delete figure.dataset.focus;
  else figure.dataset.focus = lit;
  for (const group of figure.querySelectorAll<SVGGElement>(".part[data-part]")) {
    group.classList.toggle("is-focus", lit !== null && group.dataset.part === lit);
  }
  changed(figure);
}

export function setPick(figure: HTMLElement, part: string | null): void {
  if (part === null) delete figure.dataset.pick;
  else figure.dataset.pick = part;
  setFocus(figure, part);
}

export function pickOf(figure: HTMLElement): string | null {
  return figure.dataset.pick ?? null;
}

export function setTurn(figure: HTMLElement, degrees: number): void {
  const next = String(Math.round(degrees * 10) / 10);
  if (figure.dataset.turn === next) return;
  figure.dataset.turn = next;
  changed(figure);
}

export function turnOf(figure: HTMLElement): number {
  return Number(figure.dataset.turn ?? 0) || 0;
}

export function apartOf(figure: HTMLElement): number {
  return Number(figure.style.getPropertyValue("--e")) || 0;
}

export function setSpeed(figure: HTMLElement, speed: Speed): void {
  figure.style.setProperty("--slow", String(speed));
  changed(figure);
}

export function speedOf(figure: HTMLElement): Speed {
  const value = Number(figure.style.getPropertyValue("--slow"));
  return SPEEDS.find((speed) => speed === value) ?? 1;
}

export function hold(figure: HTMLElement, t: number): void {
  figure.dataset.hold = String(t);
  changed(figure);
}

export function release(figure: HTMLElement): void {
  if (figure.dataset.hold === undefined) return;
  delete figure.dataset.hold;
  changed(figure);
}

export function heldAt(figure: HTMLElement): number | null {
  const value = figure.dataset.hold;
  return value === undefined ? null : Number(value);
}

export function onFigureChange(figure: HTMLElement, listener: () => void): () => void {
  figure.addEventListener(EVENT, listener);
  return () => {
    figure.removeEventListener(EVENT, listener);
  };
}

export function reserveOf(figure: HTMLElement): number {
  const value = figure.dataset.reserve;
  if (value === undefined) return RESERVE_HOURS;
  const hours = Number(value);
  return Number.isFinite(hours) ? Math.min(RESERVE_HOURS, Math.max(0, hours)) : RESERVE_HOURS;
}

export function setReserve(figure: HTMLElement, hours: number, quiet = false): void {
  figure.dataset.reserve = String(Math.min(RESERVE_HOURS, Math.max(0, hours)));
  if (!quiet) changed(figure);
}

export function announce(figure: HTMLElement): void {
  changed(figure);
}

export interface ClockStamp {
  readonly t: number;
  readonly at: number;
}

const stamps = new WeakMap<HTMLElement, ClockStamp>();

export function markClock(figure: HTMLElement, t: number): void {
  stamps.set(figure, { t, at: performance.now() });
}

export function clockOf(figure: HTMLElement, within = 1000): ClockStamp | null {
  const stamp = stamps.get(figure);
  return stamp && performance.now() - stamp.at <= within ? stamp : null;
}

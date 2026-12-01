export type Pt = readonly [number, number];

export const DEG = Math.PI / 180;

export function polar(c: Pt, r: number, a: number): Pt {
  return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
}

export function distance(a: Pt, b: Pt): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}

export function angleTo(a: Pt, b: Pt): number {
  return Math.atan2(b[1] - a[1], b[0] - a[0]);
}

export function lerp(a: Pt, b: Pt, t: number): Pt {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

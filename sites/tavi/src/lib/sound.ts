import { MOVEMENT } from "../movement/parts";
import { clockOf, heldAt, reserveOf, speedOf } from "./figure";
import { isPlaying } from "./playback";

declare global {
  interface Window {
    taviSound?: { ticks: number };
  }
}

const FIGURES = [
  "hero-figure",
  "energy-figure",
  "wheels-figure",
  "escapement-figure",
  "balance-figure",
  "together-figure",
];
const CLOCKED = new Set(["escapement-figure", "balance-figure", "together-figure"]);

const BEATS_PER_SECOND = MOVEMENT.spec.vph / 3600;
const LOOK_AHEAD = 0.25;
const LOOK_EVERY = 0.03;
const NOTE_COUNTS = 1;
const LEVEL = 0.22;
const BURST = 0.004;
const PITCH = [2700, 2250] as const;
const Q = 2.4;

export interface Sound {
  start(): void;
  stop(): void;
}

function nearestMoving(trusted: HTMLElement | null): HTMLElement | null {
  const line = window.innerHeight * 0.5;
  let best: HTMLElement | null = null;
  let near = Infinity;
  for (const id of FIGURES) {
    const el = document.getElementById(id);
    if (!el) continue;
    const box = el.getBoundingClientRect();
    if (box.height === 0 || box.bottom <= 0 || box.top >= window.innerHeight) continue;
    if (heldAt(el) !== null || reserveOf(el) <= 0) continue;
    if (CLOCKED.has(id) && el !== trusted && !clockOf(el)) continue;
    const away = line < box.top ? box.top - line : line > box.bottom ? line - box.bottom : 0;
    if (away < near) {
      near = away;
      best = el;
    }
  }
  return best;
}

interface Following {
  readonly figure: HTMLElement;
  readonly slow: number;
  readonly clocked: boolean;
  beat: number;
  when: number;
  trustedUntil: number;
}

function trustedFigure(following: Following | null, at: number): HTMLElement | null {
  if (!following?.clocked || at > following.trustedUntil) return null;
  return following.slow === 1 && speedOf(following.figure) === 1 ? following.figure : null;
}

export function createSound(context: AudioContext): Sound {
  const noise = context.createBuffer(1, Math.ceil(context.sampleRate * 0.03), context.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  let master: GainNode | null = null;
  let timer = 0;
  let following: Following | null = null;
  let lookedAt = 0;
  let ticks = 0;

  const tick = (when: number, beat: number) => {
    if (!master) return;
    const source = context.createBufferSource();
    source.buffer = noise;
    const filter = context.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = PITCH[beat % 2] ?? PITCH[0];
    filter.Q.value = Q;
    const gain = context.createGain();
    gain.gain.setValueAtTime(1, when);
    gain.gain.exponentialRampToValueAtTime(0.001, when + BURST);
    source.connect(filter).connect(gain).connect(master);
    source.start(when);
    source.stop(when + BURST + 0.01);
    ticks += 1;
    if (import.meta.env.DEV) window.taviSound = { ticks };
  };

  const cut = () => {
    if (!master) return;
    master.disconnect();
    master = context.createGain();
    master.gain.value = LEVEL;
    master.connect(context.destination);
  };

  const look = () => {
    const at = performance.now() / 1000;
    if (following && at - lookedAt > LOOK_AHEAD) following.trustedUntil = at + NOTE_COUNTS;
    lookedAt = at;
    const trusted = trustedFigure(following, at);
    const figure = isPlaying() && document.visibilityState === "visible" ? nearestMoving(trusted) : null;
    if (!figure) {
      if (following) cut();
      following = null;
      return;
    }
    const slow = speedOf(figure);
    const stamp = clockOf(figure);
    const clocked = figure === trusted || stamp !== null;
    const now = context.currentTime;
    if (!following || following.figure !== figure || following.slow !== slow || following.clocked !== clocked) {
      if (stamp) {
        const phase = (stamp.t + (performance.now() - stamp.at) / 1000 / slow) * BEATS_PER_SECOND;
        const beat = Math.ceil(phase - 0.5);
        const when = now + ((beat + 0.5 - phase) / BEATS_PER_SECOND) * slow;
        following = { figure, slow, clocked: true, beat, when, trustedUntil: 0 };
      } else {
        following = { figure, slow, clocked: false, beat: 0, when: now + 0.02, trustedUntil: 0 };
      }
    }
    const every = slow / BEATS_PER_SECOND;
    while (following.when < now - 0.005) {
      following.when += every;
      following.beat += 1;
    }
    while (following.when < now + LOOK_AHEAD) {
      tick(Math.max(following.when, now), following.beat);
      following.when += every;
      following.beat += 1;
    }
  };

  return {
    start() {
      if (master) return;
      master = context.createGain();
      master.gain.value = LEVEL;
      master.connect(context.destination);
      following = null;
      void context.resume();
      timer = window.setInterval(look, LOOK_EVERY * 1000);
      look();
    },
    stop() {
      window.clearInterval(timer);
      timer = 0;
      following = null;
      master?.disconnect();
      master = null;
      void context.suspend();
    },
  };
}

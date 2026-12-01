import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { apartOf, onFigureChange, reserveOf, setPose, setReserve, setTurn, turnOf } from "../../lib/figure";
import { RESERVE_HOURS } from "../../movement/clock";
import { apartMs, inOutCubic } from "../../three/labelled";
import FigureTray from "../chapter/FigureTray";
import { Slider } from "../ui/Slider";

interface ControlProps {
  figure: string;
}

function useFigure<T>(figure: string, read: (el: HTMLElement) => T, server: T): T {
  const subscribe = useCallback(
    (listener: () => void) => {
      const el = document.getElementById(figure);
      return el ? onFigureChange(el, listener) : () => undefined;
    },
    [figure],
  );
  return useSyncExternalStore(
    subscribe,
    () => {
      const el = document.getElementById(figure);
      return el ? read(el) : server;
    },
    () => server,
  );
}

const readApart = (el: HTMLElement) => Math.round(apartOf(el) * 100);
const readTurn = (el: HTMLElement) => Math.round(turnOf(el));
const readWind = (el: HTMLElement) => Math.round((reserveOf(el) / RESERVE_HOURS) * 100);
const readMinutes = (el: HTMLElement) => Math.ceil(reserveOf(el) * 60 - 1e-6);
const clock = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;

function useRun(figure: string) {
  const raf = useRef(0);
  const [to, setTo] = useState<number | null>(null);
  const stop = useCallback(() => {
    cancelAnimationFrame(raf.current);
    raf.current = 0;
    document.getElementById(figure)?.classList.remove("dragging");
    setTo(null);
  }, [figure]);
  useEffect(() => stop, [stop]);
  const start = useCallback(
    (target: number) => {
      const el = document.getElementById(figure);
      if (!el) return;
      stop();
      const from = apartOf(el);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setPose(el, el.dataset.step ?? "", { e: target });
        return;
      }
      const t0 = performance.now();
      const ms = apartMs(from, target);
      let wrote = from;
      el.classList.add("dragging");
      setTo(target);
      const tick = (now: number) => {
        if (apartOf(el) !== wrote) {
          stop();
          return;
        }
        const u = Math.min(1, Math.max(0, (now - t0) / ms));
        wrote = Math.round((from + (target - from) * inOutCubic(u)) * 10_000) / 10_000;
        setPose(el, el.dataset.step ?? "", { e: wrote });
        if (u < 1) raf.current = requestAnimationFrame(tick);
        else stop();
      };
      raf.current = requestAnimationFrame(tick);
    },
    [figure, stop],
  );
  return { to, start, stop };
}

function ApartButton({ figure, run }: ControlProps & { run: ReturnType<typeof useRun> }) {
  const apart = useFigure(figure, readApart, 0);
  const back = run.to !== null ? run.to > 0.5 : apart > 50;
  return (
    <button
      type="button"
      className="quiet apart-run"
      onClick={() => {
        run.start(back ? 0 : 1);
      }}
    >
      {back ? "Put back" : "Take apart"}
    </button>
  );
}

function TakeApart({ figure, run }: ControlProps & { run: ReturnType<typeof useRun> }) {
  const apart = useFigure(figure, readApart, 0);
  return (
    <Slider
      label="Take apart"
      value={apart}
      readout={`${apart}%`}
      getAriaValueText={(value) => (value === 0 ? "Assembled" : `${value}% apart`)}
      onValueChange={(value, reason) => {
        const el = document.getElementById(figure);
        if (!el) return;
        run.stop();
        el.classList.toggle("dragging", reason === "drag");
        setPose(el, el.dataset.step ?? "", { e: value / 100 });
      }}
      onValueCommitted={() => {
        document.getElementById(figure)?.classList.remove("dragging");
      }}
    />
  );
}

function Turn({ figure }: ControlProps) {
  const turn = useFigure(figure, readTurn, 0);
  return (
    <div className="turn-cell">
      <Slider
        label="Turn"
        value={turn}
        min={-180}
        max={180}
        largeStep={15}
        readout={`${turn < 0 ? "−" : ""}${Math.abs(turn)}°`}
        getAriaValueText={(value) =>
          value === 0 ? "Not turned" : `Turned ${Math.abs(value)} degrees to the ${value > 0 ? "right" : "left"}`
        }
        onValueChange={(value) => {
          const el = document.getElementById(figure);
          if (el) setTurn(el, value);
        }}
      />
    </div>
  );
}

function Wind({ figure }: ControlProps) {
  const wind = useFigure(figure, readWind, 100);
  const minutes = useFigure(figure, readMinutes, RESERVE_HOURS * 60);
  return (
    <div className="wind-cell">
      <Slider
        label="Wind"
        value={wind}
        readout={`${clock(minutes)} of ${RESERVE_HOURS} h`}
        getAriaValueText={(value) => `Wound to ${Math.round((value / 100) * RESERVE_HOURS)} of ${RESERVE_HOURS} hours`}
        onValueChange={(value) => {
          const el = document.getElementById(figure);
          if (el) setReserve(el, (value / 100) * RESERVE_HOURS);
        }}
      />
    </div>
  );
}

export default function TogetherTray({ figure }: ControlProps) {
  const run = useRun(figure);
  return (
    <FigureTray figure={figure} actions={<ApartButton figure={figure} run={run} />}>
      <TakeApart figure={figure} run={run} />
      <Turn figure={figure} />
      <Wind figure={figure} />
    </FigureTray>
  );
}

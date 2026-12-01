import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { onFigureChange, pickOf, setPick } from "../../lib/figure";
import type { PartId } from "../../movement/parts";
import { LABELLED } from "../../three/labelled";
import type { View } from "../../three/view";
import { PartsList } from "./PartsList";

type Rung = "poster" | "offer" | "loading" | "live" | "lost" | "flat";
type Mode = "hero" | "chapter";

interface Props {
  figure: string;
  name: string;
  mode: Mode;
  label: string;
  frames?: Readonly<Record<string, readonly PartId[]>>;
  children: ReactNode;
}

const NO_FRAMES: Readonly<Record<string, readonly PartId[]>> = {};

const DESKTOP = "(min-width: 64rem) and (pointer: fine)";

let loaded = false;
async function loadScene() {
  const scene = await import("../../three/view");
  loaded = true;
  return scene;
}

function createLadder() {
  let rung: Rung = "poster";
  const listeners = new Set<() => void>();
  return {
    get: () => rung,
    set(next: Rung) {
      if (next === rung) return;
      rung = next;
      for (const listener of listeners) listener();
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

export default function MovementFigure({ figure, name, mode, label, frames = NO_FRAMES, children }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<HTMLDivElement>(null);
  const leaders = useRef<SVGSVGElement>(null);
  const [ladder] = useState(createLadder);
  const rung = useSyncExternalStore(ladder.subscribe, ladder.get, () => "poster" as const);
  const fallback: Rung = mode === "chapter" ? "flat" : "poster";
  const followFigure = useCallback(
    (listener: () => void) => {
      const el = document.getElementById(figure);
      return el ? onFigureChange(el, listener) : () => undefined;
    },
    [figure],
  );
  const picked = useSyncExternalStore(
    followFigure,
    () => {
      const el = document.getElementById(figure);
      return el ? pickOf(el) : null;
    },
    () => null,
  );
  const active = rung === "loading" || rung === "live" || rung === "lost";

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (typeof WebGL2RenderingContext === "undefined") {
      ladder.set(fallback);
      return;
    }
    if (mode === "chapter" && !loaded && !matchMedia(DESKTOP).matches) {
      ladder.set("offer");
      return;
    }
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        near.disconnect();
        ladder.set("loading");
      },
      { rootMargin: mode === "chapter" ? "200px" : "0px" },
    );
    near.observe(el);
    return () => {
      near.disconnect();
    };
  }, [ladder, mode, fallback]);

  useEffect(() => {
    if (!active) return;
    let view: View | null = null;
    let gone = false;
    const el = box.current;
    loadScene().then(
      ({ startView }) => {
        const host = document.getElementById(figure);
        const poster = el?.querySelector("svg.movement");
        if (gone || !el || !host || !poster || !canvas.current) return;
        view = startView({
          canvas: canvas.current,
          box: el,
          figure: host,
          viewBox: poster.getAttribute("viewBox") ?? "",
          name,
          chapter:
            mode === "chapter" && labels.current && leaders.current
              ? { labels: labels.current, leaders: leaders.current, frames }
              : null,
          onLost: () => {
            ladder.set("lost");
          },
          onRestored: () => {
            ladder.set("live");
          },
          onTilt: () => {
            el.dataset.tilted = "";
          },
        });
        ladder.set(view ? "live" : fallback);
      },
      () => {
        if (!gone) ladder.set(fallback);
      },
    );
    return () => {
      gone = true;
      view?.dispose();
    };
  }, [active, figure, name, mode, frames, ladder, fallback]);

  useEffect(() => {
    const poster = box.current?.querySelector("svg.movement");
    if (rung === "live") poster?.setAttribute("aria-hidden", "true");
    else poster?.removeAttribute("aria-hidden");
  }, [rung]);

  const chapter = mode === "chapter";
  const figureBox = (
    <div ref={box} className="movement-figure" data-gl={rung}>
      {children}
      {active && (
        <canvas
          ref={canvas}
          className="movement-canvas"
          tabIndex={rung === "live" ? 0 : -1}
          role="img"
          aria-label={label}
          aria-hidden={rung === "live" ? undefined : true}
        />
      )}
      {chapter && active && (
        <>
          <svg ref={leaders} className="leaders" aria-hidden="true">
            {LABELLED.map((part) => (
              <g key={part.id} data-leader={part.id}>
                <path />
                <circle r="2.2" />
              </g>
            ))}
          </svg>
          <div ref={labels} className="labels">
            {LABELLED.map((part) => (
              <button
                key={part.id}
                type="button"
                className="label"
                data-label={part.id}
                aria-pressed={picked === part.id}
                onClick={() => {
                  const el = document.getElementById(figure);
                  if (el) setPick(el, pickOf(el) === part.id ? null : part.id);
                }}
              >
                {part.label}
              </button>
            ))}
          </div>
        </>
      )}
      {rung === "offer" && (
        <button
          type="button"
          className="quiet turn-3d"
          onClick={() => {
            ladder.set("loading");
          }}
        >
          Turn it in 3D
        </button>
      )}
      {rung === "flat" && <p className="gl-note">This browser can’t turn it in 3D; here it is flat.</p>}
      {chapter && rung === "live" && (
        <p className="gl-hint" aria-hidden="true">
          <span className="max-sm:hidden">Drag sideways to turn it; click a part to light it.</span>
          <span className="sm:hidden">Drag to turn it, tap a part to light it.</span>
        </p>
      )}
    </div>
  );
  if (!chapter) return figureBox;
  return (
    <>
      {figureBox}
      <PartsList figure={figure} />
    </>
  );
}

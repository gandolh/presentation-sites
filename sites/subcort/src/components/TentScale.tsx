import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

export interface Format {
  w: number;
  d: number;
  label: string;
  area: number;
  seated: string;
  standing: string;
  note: string;
}

interface Props {
  formats: Format[];
  initial?: number;
}

function Rolling({ value, suffix = "" }: { value: number; suffix?: string }) {
  const reduced = useReducedMotion();
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => Math.round(v).toLocaleString("ro-RO") + suffix);

  useEffect(() => {
    if (reduced) {
      mv.set(value);
      return;
    }
    const controls = animate(mv, value, { duration: 0.5, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [value, mv, reduced]);

  return <motion.span>{text}</motion.span>;
}

const PAD = 3.5;
const CAR_L = 4.5;
const CAR_W = 1.8;

function Seated({ value }: { value: string }) {
  const at = value.indexOf(" ");
  if (at < 0) return <>{value}</>;
  return (
    <>
      <span className="rg">{value.slice(0, at)}</span>
      {value.slice(at)}
    </>
  );
}

export default function TentScale({ formats, initial = 1 }: Props) {
  const [i, setI] = useState(Math.min(initial, formats.length - 1));
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const reduced = useReducedMotion();
  const f = formats[i];

  const long = (x: Format) => Math.max(x.w, x.d);
  const short = (x: Format) => Math.min(x.w, x.d);

  const MAX_L = Math.max(...formats.map(long));
  const MAX_S = Math.max(...formats.map(short));
  const VB_W = MAX_L + PAD * 2 + 4.5;
  const VB_H = MAX_S + PAD * 2 + CAR_W + 1.6;
  const cx = (MAX_L + PAD * 2) / 2;
  const cy = PAD + MAX_S / 2;

  const rect = useRef<SVGRectElement>(null);
  const ridge = useRef<SVGLineElement>(null);
  const dimW = useRef<SVGLineElement>(null);
  const dimWText = useRef<SVGTextElement>(null);
  const dimD = useRef<SVGLineElement>(null);
  const dimDText = useRef<SVGTextElement>(null);

  const t = useSpring(i, { stiffness: 210, damping: 26, restDelta: 0.001 });

  const draw = (v: number) => {
    const clamped = Math.min(formats.length - 1, Math.max(0, v));
    const lo = Math.floor(clamped);
    const hi = Math.min(formats.length - 1, lo + 1);
    const k = clamped - lo;
    const L = long(formats[lo]) + (long(formats[hi]) - long(formats[lo])) * k;
    const S = short(formats[lo]) + (short(formats[hi]) - short(formats[lo])) * k;

    const x = cx - L / 2;
    const y = cy - S / 2;

    rect.current?.setAttribute("x", String(x));
    rect.current?.setAttribute("y", String(y));
    rect.current?.setAttribute("width", String(L));
    rect.current?.setAttribute("height", String(S));

    ridge.current?.setAttribute("x1", String(x));
    ridge.current?.setAttribute("x2", String(x + L));
    ridge.current?.setAttribute("y1", String(cy));
    ridge.current?.setAttribute("y2", String(cy));

    dimW.current?.setAttribute("x1", String(x));
    dimW.current?.setAttribute("x2", String(x + L));
    dimW.current?.setAttribute("y1", String(y - 1.5));
    dimW.current?.setAttribute("y2", String(y - 1.5));
    dimWText.current?.setAttribute("x", String(cx));
    dimWText.current?.setAttribute("y", String(y - 2.1));

    dimD.current?.setAttribute("x1", String(x + L + 1.5));
    dimD.current?.setAttribute("x2", String(x + L + 1.5));
    dimD.current?.setAttribute("y1", String(y));
    dimD.current?.setAttribute("y2", String(y + S));
    dimDText.current?.setAttribute("x", String(x + L + 2.1));
    dimDText.current?.setAttribute("y", String(cy));
  };

  useMotionValueEvent(t, "change", draw);

  useEffect(() => {
    if (reduced) t.jump(i);
    else t.set(i);
    draw(reduced ? i : t.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, reduced]);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("subcort:size", { detail: { size: i / (formats.length - 1) } }));
  }, [i, formats.length]);

  const fLong = long(f);
  const fShort = short(f);

  return (
    <div className="plan">
      <div className="plan__box">
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          className="plan__svg"
          role="img"
          aria-label={`Plan la scară: cort de ${f.label}, ${f.area} metri pătrați, comparat cu o mașină de 4,5 metri`}
        >
          <defs>
            <pattern id="ts-m" width="1" height="1" patternUnits="userSpaceOnUse">
              <path d="M1 0V1M0 1H1" strokeWidth="0.05" fill="none" style={{ stroke: "var(--color-hair)" }} />
            </pattern>
            <pattern id="ts-m5" width="5" height="5" patternUnits="userSpaceOnUse">
              <path d="M5 0V5M0 5H5" strokeWidth="0.09" fill="none" style={{ stroke: "var(--color-line-soft)" }} />
            </pattern>
          </defs>

          <rect width={VB_W} height={VB_H} fill="url(#ts-m)" />
          <rect width={VB_W} height={VB_H} fill="url(#ts-m5)" />

          <rect
            ref={rect}
            fillOpacity={0.06}
            strokeWidth={0.18}
            style={{ fill: "var(--color-ink)", stroke: "var(--color-ink)" }}
          />
          <line ref={ridge} strokeWidth={0.13} strokeDasharray="0.8 0.55" style={{ stroke: "var(--color-signal)" }} />

          <line ref={dimW} strokeWidth={0.07} style={{ stroke: "var(--color-ink)" }} />
          <text
            ref={dimWText}
            className="plan__dim"
            fontSize="1.15"
            fontWeight="600"
            textAnchor="middle"
            style={{ fill: "var(--color-ink)" }}
          >
            {fLong} m
          </text>
          <line ref={dimD} strokeWidth={0.07} style={{ stroke: "var(--color-ink)" }} />
          <text
            ref={dimDText}
            className="plan__dim"
            fontSize="1.15"
            fontWeight="600"
            dominantBaseline="middle"
            style={{ fill: "var(--color-ink)" }}
          >
            {fShort} m
          </text>

          <g>
            <rect
              x={PAD}
              y={VB_H - CAR_W - 0.6}
              width={CAR_L}
              height={CAR_W}
              rx={0.35}
              style={{ fill: "var(--color-line-soft)" }}
            />
            <text
              className="plan__car"
              x={PAD + CAR_L + 0.8}
              y={VB_H - CAR_W / 2 - 0.6}
              fontSize="0.95"
              fontWeight="500"
              dominantBaseline="middle"
              style={{ fill: "var(--color-ink-2)" }}
            >
              mașină · 4,5 m
            </text>
          </g>
        </svg>
      </div>

      <div className="plan__side">
        <div className="pick" role="group" aria-label="Alege formatul cortului">
          {formats.map((x, n) => (
            <button key={x.label} type="button" disabled={!ready} aria-pressed={n === i} onClick={() => setI(n)}>
              {x.label}
            </button>
          ))}
        </div>

        <dl className="data">
          <div>
            <dt>Suprafață</dt>
            <dd className="fig">
              <Rolling value={f.area} suffix=" m²" />
            </dd>
          </div>
          <div>
            <dt>Cu mese</dt>
            <dd>
              <Seated value={f.seated} />
            </dd>
          </div>
          <div>
            <dt>În picioare</dt>
            <dd>{f.standing}</dd>
          </div>
        </dl>

        <p className="note">{f.note}</p>
      </div>
    </div>
  );
}

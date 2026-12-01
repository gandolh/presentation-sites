import { useCallback, useSyncExternalStore, type ReactNode } from "react";
import { heldAt, onFigureChange, release, setSpeed, speedOf, type Speed } from "../../lib/figure";
import { isPlaying, setPlaying, subscribe } from "../../lib/playback";
import { RadioGroup } from "../ui/RadioGroup";
import { Toggle } from "../ui/Toggle";

const SPEEDS = [
  { value: "1", label: <span className="fig">1×</span> },
  { value: "10", label: <span className="fig">1/10</span> },
  { value: "100", label: <span className="fig">1/100</span> },
] as const;

type SpeedValue = (typeof SPEEDS)[number]["value"];

interface Props {
  figure: string;
  speed?: Speed;
  actions?: ReactNode;
  children?: ReactNode;
}

export default function FigureTray({ figure, speed: opening = 1, actions, children }: Props) {
  const playing = useSyncExternalStore(subscribe, isPlaying, () => true);
  const element = () => document.getElementById(figure);
  const subscribeToFigure = useCallback(
    (listener: () => void) => {
      const el = document.getElementById(figure);
      return el ? onFigureChange(el, listener) : () => undefined;
    },
    [figure],
  );
  const speed = useSyncExternalStore(
    subscribeToFigure,
    () => {
      const el = element();
      return el ? speedOf(el) : opening;
    },
    () => opening,
  );
  const held = useSyncExternalStore(
    subscribeToFigure,
    () => {
      const el = element();
      return el ? heldAt(el) !== null : false;
    },
    () => false,
  );

  return (
    <>
      <div className="tray-row flex flex-wrap items-center gap-x-6 gap-y-3 max-sm:gap-x-3 max-sm:gap-y-2">
        <Toggle
          pressed={!playing || held}
          onPressedChange={(pressed) => {
            if (pressed) {
              setPlaying(false);
              return;
            }
            const el = element();
            if (el) release(el);
            setPlaying(true);
          }}
          className="in-data-hold:border-accent in-data-hold:bg-accent-soft in-data-hold:text-accent in-data-[playing=false]:border-accent in-data-[playing=false]:bg-accent-soft in-data-[playing=false]:text-accent"
        >
          <svg className="size-3.5 shrink-0 fill-current" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M3 2h3v10H3zM8 2h3v10H8z" />
          </svg>
          <span>Pause</span>
        </Toggle>
        <RadioGroup<SpeedValue>
          label="Speed"
          labelClassName="max-sm:sr-only"
          options={SPEEDS}
          value={String(speed) as SpeedValue}
          onValueChange={(value) => {
            const el = element();
            if (el) setSpeed(el, Number(value) as Speed);
          }}
        />
        {actions}
      </div>
      {children}
    </>
  );
}

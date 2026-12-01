import { useCallback, useState, useSyncExternalStore } from "react";
import { onFigureChange, setPose, type Pose } from "../../lib/figure";
import { springPath } from "../../movement/svg/pieces";
import { Slider } from "../ui/Slider";
import FigureTray from "./FigureTray";

const RESERVE = 41;
const BUILT_WIND = 62;

const hoursAt = (wind: number) => Math.round((wind / 100) * RESERVE);

interface ControlProps {
  figure: string;
}

function Wind({ figure }: ControlProps) {
  const [wind, setWind] = useState(BUILT_WIND);
  return (
    <Slider
      label="Wind"
      value={wind}
      readout={`${hoursAt(wind)} of ${RESERVE} h`}
      getAriaValueText={(value) => `Wound to ${hoursAt(value)} of ${RESERVE} hours`}
      onValueChange={(value) => {
        setWind(value);
        const el = document.getElementById(figure);
        if (!el) return;
        const path = springPath(value / 100);
        for (const coil of el.querySelectorAll(".p-spring path")) coil.setAttribute("d", path);
        el.style.setProperty("--wind", String(value / 100));
      }}
    />
  );
}

function TakeApart({ figure, opening }: ControlProps & { opening: number }) {
  const subscribe = useCallback(
    (listener: () => void) => {
      const el = document.getElementById(figure);
      return el ? onFigureChange(el, listener) : () => undefined;
    },
    [figure],
  );
  const apart = useSyncExternalStore(
    subscribe,
    () => {
      const e = document.getElementById(figure)?.style.getPropertyValue("--e");
      return e ? Math.round(Number(e) * 100) : opening;
    },
    () => opening,
  );
  return (
    <Slider
      label="Take apart"
      value={apart}
      readout={`${apart}%`}
      getAriaValueText={(value) => `${value}% apart`}
      onValueChange={(value, reason) => {
        const el = document.getElementById(figure);
        if (!el) return;
        el.classList.toggle("dragging", reason === "drag");
        setPose(el, el.dataset.step ?? "", { e: value / 100 });
      }}
      onValueCommitted={() => {
        document.getElementById(figure)?.classList.remove("dragging");
      }}
    />
  );
}

interface Props {
  figure: string;
  opening: Pose;
}

export default function EnergyTray({ figure, opening }: Props) {
  return (
    <FigureTray figure={figure}>
      <Wind figure={figure} />
      <TakeApart figure={figure} opening={Math.round(opening.e * 100)} />
    </FigureTray>
  );
}

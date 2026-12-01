import { useCallback, useEffect, useSyncExternalStore } from "react";
import { onFigureChange, pickOf, setPick } from "../../lib/figure";
import { LABELLED } from "../../three/labelled";
import { Toggle } from "../ui/Toggle";

interface Props {
  figure: string;
}

export function PartsList({ figure }: Props) {
  const subscribe = useCallback(
    (listener: () => void) => {
      const el = document.getElementById(figure);
      return el ? onFigureChange(el, listener) : () => undefined;
    },
    [figure],
  );
  const picked = useSyncExternalStore(
    subscribe,
    () => {
      const el = document.getElementById(figure);
      return el ? pickOf(el) : null;
    },
    () => null,
  );

  useEffect(() => {
    const el = document.getElementById(figure);
    const chapter = el?.closest("section");
    if (!el || !chapter) return;
    const mark = () => {
      const lit = el.dataset.focus;
      for (const name of chapter.querySelectorAll<HTMLElement>(".part-name[data-part]"))
        name.classList.toggle("is-lit", lit !== undefined && name.dataset.part === lit);
    };
    mark();
    return onFigureChange(el, mark);
  }, [figure]);

  return (
    <div className="parts-list no-js:hidden" role="group" aria-label="The parts: choose one to light it">
      {LABELLED.map((part) => (
        <Toggle
          key={part.id}
          className="part-chip"
          data-chip={part.id}
          pressed={picked === part.id}
          onPressedChange={(pressed) => {
            const el = document.getElementById(figure);
            if (el) setPick(el, pressed ? part.id : null);
          }}
        >
          {part.label}
        </Toggle>
      ))}
    </div>
  );
}

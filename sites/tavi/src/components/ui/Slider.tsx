import { Slider as BaseSlider } from "@base-ui/react/slider";
import type { ReactNode } from "react";

export type SliderChangeReason = BaseSlider.Root.ChangeEventReason;

export interface SliderProps {
  label: string;
  value: number;
  readout: ReactNode;
  getAriaValueText: (value: number) => string;
  onValueChange: (value: number, reason: SliderChangeReason) => void;
  onValueCommitted?: (value: number) => void;
  min?: number;
  max?: number;
  largeStep?: number;
}

export function Slider({
  label,
  value,
  readout,
  getAriaValueText,
  onValueChange,
  onValueCommitted,
  min = 0,
  max = 100,
  largeStep = 10,
}: SliderProps) {
  return (
    <BaseSlider.Root
      value={value}
      min={min}
      max={max}
      largeStep={largeStep}
      onValueChange={(next, details) => {
        onValueChange(next, details.reason);
      }}
      onValueCommitted={(next) => {
        onValueCommitted?.(next);
      }}
      thumbAlignment="edge"
      className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3"
    >
      <BaseSlider.Label className="text-sm whitespace-nowrap text-ink">{label}</BaseSlider.Label>
      <BaseSlider.Value className="fig text-right text-[0.875rem] whitespace-nowrap text-muted max-sm:text-xs">
        {() => readout}
      </BaseSlider.Value>
      <BaseSlider.Control className="col-span-full flex h-11 cursor-pointer touch-none items-center select-none max-sm:h-9">
        <BaseSlider.Track className="h-1 w-full rounded-pill bg-rule after:absolute after:inset-x-2.75 after:top-full after:h-1.25 after:bg-[repeating-linear-gradient(to_right,var(--color-rule-strong)_0_1px,transparent_1px_10%)]">
          <BaseSlider.Indicator className="rounded-pill bg-accent" />
          <BaseSlider.Thumb
            getAriaValueText={(_formatted, current) => getAriaValueText(current)}
            className="z-(--z-raised) size-5.5 rounded-full border-3 border-surface ring-1 ring-accent before:absolute before:inset-0 before:rounded-full before:bg-accent hover:ring-ink hover:before:bg-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus data-dragging:scale-108 motion-safe:transition-[scale] motion-safe:duration-(--dur-micro) motion-safe:ease-(--ease-out)"
          />
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}

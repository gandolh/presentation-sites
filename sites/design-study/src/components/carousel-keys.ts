import type { KeyboardEvent } from "react";

export const dotTabIndex = (selected: number, i: number) => (selected === i ? 0 : -1);

export function onDotKey(
  event: KeyboardEvent<HTMLButtonElement>,
  i: number,
  count: number,
  select: (index: number) => void,
) {
  const last = count - 1;
  const to =
    event.key === "ArrowRight" ? Math.min(last, i + 1)
    : event.key === "ArrowLeft" ? Math.max(0, i - 1)
    : event.key === "Home" ? 0
    : event.key === "End" ? last
    : null;
  if (to === null) return;
  event.preventDefault();
  select(to);
  const dots = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
  dots?.[to]?.focus();
}

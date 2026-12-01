import { setFocus, setPose } from "./figure";

const ONE_COLUMN = "(width < 64rem)";
const READING_LINE = { wide: "-45% 0px -50% 0px", oneColumn: "-64% 0px -22% 0px" };
const ONE_COLUMN_BAND = { top: 0.64, height: 0.14 };
const FIGURE_CLEARANCE = 8;
const CURRENT_LINE = "-40% 0px -55% 0px";

function oneColumnLine(figure: HTMLElement): string {
  const screen = innerHeight;
  const foot = (parseFloat(getComputedStyle(figure).top) || 0) + figure.offsetHeight;
  if (foot + FIGURE_CLEARANCE <= screen * ONE_COLUMN_BAND.top) return READING_LINE.oneColumn;
  const top = Math.min(Math.ceil(foot + FIGURE_CLEARANCE), screen - 1);
  const bottom = Math.max(0, Math.floor(screen - top - screen * ONE_COLUMN_BAND.height));
  return `-${top}px 0px -${bottom}px 0px`;
}

function watchSteps(chapter: HTMLElement, figure: HTMLElement) {
  const steps = [...chapter.querySelectorAll<HTMLElement>(".step[data-step]")];
  const first = steps.find((step) => step.classList.contains("is-active")) ?? steps[0];
  if (!first) return;
  const pose = (step: HTMLElement) => {
    for (const each of steps) each.classList.toggle("is-active", each === step);
    setPose(figure, step.dataset.step ?? "", { e: Number(step.dataset.explode ?? 0) });
  };
  const activate = (step: HTMLElement) => {
    if (!step.classList.contains("is-active")) pose(step);
  };
  pose(first);

  const oneColumn = matchMedia(ONE_COLUMN);
  let observer: IntersectionObserver | undefined;
  let line = "";
  const observe = () => {
    const next = oneColumn.matches ? oneColumnLine(figure) : READING_LINE.wide;
    if (next === line) return;
    line = next;
    observer?.disconnect();
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) activate(entry.target as HTMLElement);
      },
      { rootMargin: line },
    );
    for (const step of steps) observer.observe(step);
  };
  observe();
  oneColumn.addEventListener("change", observe);
  addEventListener("resize", observe);
  new ResizeObserver(observe).observe(figure);
}

function watchPartNames(chapter: HTMLElement, figure: HTMLElement) {
  const shows = (part: string) =>
    [...figure.querySelectorAll<SVGGElement>(`.part[data-part="${part}"]`)].some(
      (group) => getComputedStyle(group).visibility !== "hidden",
    );
  const light = (part: string | null) => {
    setFocus(figure, part !== null && shows(part) ? part : null);
  };
  let hovered: string | null = null;
  const focusedName = () => {
    const focused = document.activeElement;
    return focused instanceof HTMLElement && chapter.contains(focused) ? (focused.dataset.part ?? null) : null;
  };
  const rest = () => {
    light(focusedName());
  };
  for (const button of chapter.querySelectorAll<HTMLButtonElement>(".part-name[data-part]")) {
    const part = button.dataset.part ?? null;
    button.addEventListener("mouseenter", () => {
      hovered = part;
      light(part);
    });
    button.addEventListener("mouseleave", () => {
      hovered = null;
      rest();
    });
    button.addEventListener("focus", () => {
      light(part);
    });
    button.addEventListener("blur", () => {
      setFocus(figure, null);
    });
    // A tap focuses the button where the browser doesn't (Safari), so it lights the part as a keyboard focus does.
    button.addEventListener("click", () => {
      button.focus();
    });
  }
  figure.addEventListener("transitionend", (event) => {
    if (event.propertyName === "visibility") light(hovered ?? focusedName());
  });
}

function watchCurrentChapter() {
  const links = (id: string) =>
    document.querySelectorAll(`.chapters a[href="#${id}"], .contents-band a[href="#${id}"]`);
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        for (const link of links(entry.target.id)) {
          if (entry.isIntersecting) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        }
      }
    },
    { rootMargin: CURRENT_LINE },
  );
  for (const chapter of document.querySelectorAll<HTMLElement>("section.chapter[id]")) observer.observe(chapter);
}

export function startChapters(): void {
  for (const chapter of document.querySelectorAll<HTMLElement>("section.chapter")) {
    const figure = chapter.querySelector<HTMLElement>("[data-figure]");
    if (!figure) continue;
    watchSteps(chapter, figure);
    watchPartNames(chapter, figure);
  }
  watchCurrentChapter();
}

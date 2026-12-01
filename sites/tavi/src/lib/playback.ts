const EVENT = "tavi:playing";

export function isPlaying(): boolean {
  return document.documentElement.dataset.playing !== "false";
}

export function setPlaying(on: boolean): void {
  if (isPlaying() === on) return;
  document.documentElement.dataset.playing = on ? "true" : "false";
  document.dispatchEvent(new CustomEvent<boolean>(EVENT, { detail: on }));
}

export function subscribe(listener: (playing: boolean) => void): () => void {
  const onChange = (event: Event) => {
    listener((event as CustomEvent<boolean>).detail);
  };
  document.addEventListener(EVENT, onChange);
  return () => {
    document.removeEventListener(EVENT, onChange);
  };
}

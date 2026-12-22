import { createImages } from "@sites/kit";

const src = createImages({ mockExt: "webp" });

const sizes = {
  desktop: { width: 1280, height: 800 },
  terminal: { width: 700, height: 440 },
  files: { width: 860, height: 440 },
  marketplace: { width: 721, height: 720 },
  firefox: { width: 1280, height: 800 },
  phone: { width: 390, height: 844 },
};

export type ShotName = keyof typeof sizes;

export function shot(name: ShotName) {
  return { src: src(name), ...sizes[name] };
}

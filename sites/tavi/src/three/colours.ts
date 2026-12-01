import { Color, SRGBColorSpace } from "three";

export interface Paint {
  readonly fill: Color;
  readonly line: Color;
  readonly side: Color;
}

const PAIRS = {
  plate: ["plate", "plate-line"],
  bridge: ["bridge", "bridge-line"],
  brass: ["brass", "brass-line"],
  drum: ["brass-deep", "brass-line"],
  gilt: ["gilt", "gilt-line"],
  steel: ["steel", "steel-line"],
  spring: ["spring", "spring-line"],
  balance: ["balance", "balance-line"],
  hair: ["hair", "hair"],
  screw: ["screw", "screw-line"],
  slot: ["screw-slot", "screw-line"],
  ruby: ["ruby", "ruby-line"],
  glint: ["ruby-glint", "ruby-line"],
  chaton: ["chaton", "ruby-line"],
} as const;

const GHOST = ["--color-ghost-fill", "--color-ghost-line"] as const;

export type PaintName = keyof typeof PAIRS | "ghost";
export type Palette = Readonly<Record<PaintName, Paint>>;

const SIDE = 0.42;

export function readPalette(root: Element = document.documentElement): Palette {
  const css = getComputedStyle(root);
  const probe = document.createElement("canvas");
  probe.width = 1;
  probe.height = 1;
  const px = probe.getContext("2d", { willReadFrequently: true });
  const token = (property: string): Color => {
    const colour = new Color();
    if (!px) return colour;
    px.clearRect(0, 0, 1, 1);
    px.fillStyle = "#000";
    px.fillStyle = css.getPropertyValue(property).trim();
    px.fillRect(0, 0, 1, 1);
    const [r = 0, g = 0, b = 0] = px.getImageData(0, 0, 1, 1).data;
    return colour.setRGB(r / 255, g / 255, b / 255, SRGBColorSpace);
  };
  const paint = (fill: string, line: string): Paint => {
    const f = token(fill);
    const l = token(line);
    return { fill: f, line: l, side: f.clone().lerp(l, SIDE) };
  };
  const entries = Object.entries(PAIRS).map(
    ([key, [fill, line]]) => [key, paint(`--color-part-${fill}`, `--color-part-${line}`)] as const,
  );
  return { ...Object.fromEntries(entries), ghost: paint(...GHOST) } as Record<PaintName, Paint>;
}

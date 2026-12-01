import { f, P } from "../movement/svg/draw.ts";
import { movementBody } from "../movement/svg/movement.ts";
import {
  MAT,
  MOVEMENT_DIAMETER,
  MOVEMENT_SCALE,
  OILER,
  SCREWDRIVERS,
  TOOLS,
  loupeSlide,
  type Tool,
  type ToolMaterial,
} from "./tools.ts";

const rect = (x: number, y: number, w: number, h: number, rx = 0) =>
  `<rect class="fo" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${rx ? ` rx="${f(rx)}"` : ""}/>`;

const made = (material: ToolMaterial, inner: string) => `<g class="m m-${material}">${inner}</g>`;

const ring = (r: number) => `M${f(-r)} 0 a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0 a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0 Z`;

function knurl(x0: number, y0: number, x1: number, y1: number, pitch = 1.8): string {
  let d = "";
  for (let c = y0 - x1; c <= y1 - x0; c += pitch) {
    const a = Math.max(x0, y0 - c);
    const b = Math.min(x1, y1 - c);
    if (b > a) d += `M${P([a, a + c])} L${P([b, b + c])}`;
  }
  for (let c = x0 + y0; c <= x1 + y1; c += pitch) {
    const a = Math.max(x0, c - y1);
    const b = Math.min(x1, c - y0);
    if (b > a) d += `M${P([a, c - a])} L${P([b, c - b])}`;
  }
  return `<path class="knurl" d="${d}"/>`;
}

function screwdriver(x: number, top: number, blade: number, cap: ToolMaterial) {
  const cw = 9.4;
  const hw = 8.6;
  const capH = 9;
  const handle = top + capH;
  const collet = handle + 61;
  const shank = collet + 8;
  const tip = top + 96;
  const sw = blade + 0.7;
  const steel =
    rect(x - hw / 2, handle, hw, collet - handle, 0.8) +
    `<path class="fo" d="M${P([x - hw / 2, collet])} L${P([x - 1.5, shank])} L${P([x + 1.5, shank])} L${P([x + hw / 2, collet])} Z"/>` +
    `<path class="fo" d="M${P([x - sw / 2, shank])} L${P([x - sw / 2, tip - 3.5])} L${P([x - blade / 2, tip])} L${P([x + blade / 2, tip])} L${P([x + sw / 2, tip - 3.5])} L${P([x + sw / 2, shank])} Z"/>` +
    knurl(x - hw / 2, handle + 6, x + hw / 2, collet - 10) +
    `<path class="ln" d="M${P([x - hw / 2, handle + 3])} h${f(hw)} M${P([x - hw / 2, collet - 6])} h${f(hw)}"/>`;
  const head =
    rect(x - cw / 2, top, cw, capH + 1, 3) + `<path class="ln" d="M${P([x - cw / 2, top + 6.4])} h${f(cw)}"/>`;
  return made("steel", steel) + made(cap, head);
}

function screwdrivers({ size }: Tool) {
  const pitch = (size.w - 9.4) / (SCREWDRIVERS.length - 1);
  return SCREWDRIVERS.map(({ blade, cap }, i) =>
    screwdriver(-size.w / 2 + 4.7 + i * pitch, -size.h / 2, blade, cap),
  ).join("");
}

function tweezers({ size, material }: Tool) {
  const L = size.w;
  const x0 = -L / 2;
  const x1 = L / 2;
  const back = 3.2;
  const wide = size.h / 2 - 0.4;
  const point = material === "brass" ? 0.8 : 0.35;
  const at = (t: number) => x0 + t * L;
  const outer =
    `M${P([x0 + back, -back])} Q${P([at(0.3), -back - 0.3])} ${P([at(0.55), -wide])} Q${P([at(0.8), -wide + 0.6])} ${P([x1, -point])}` +
    ` L${P([x1, point])} Q${P([at(0.8), wide - 0.6])} ${P([at(0.55), wide])} Q${P([at(0.3), back + 0.3])} ${P([x0 + back, back])}` +
    ` A${back} ${back} 0 0 1 ${P([x0 + back, -back])} Z`;
  const gap =
    `M${P([at(0.22), 0])} Q${P([at(0.4), -1.7])} ${P([at(0.56), -1.9])} Q${P([at(0.82), -1.4])} ${P([x1 - 3, 0])}` +
    ` Q${P([at(0.82), 1.4])} ${P([at(0.56), 1.9])} Q${P([at(0.4), 1.7])} ${P([at(0.22), 0])} Z`;
  return made(material, `<path class="fo" fill-rule="evenodd" d="${outer} ${gap}"/>`);
}

function holder({ size }: Tool) {
  const r = MOVEMENT_DIAMETER / 2;
  const railY = size.h / 2 - 5;
  const rails = [-railY, railY].map((y) => rect(-size.w / 2, y - 1.8, size.w, 3.6, 1.8)).join("");
  const jaw = (side: -1 | 1) => {
    const inner = side * (r - 0.5);
    const outer = side * (size.w / 2 - 5);
    const x = Math.min(inner, outer);
    const steps = [1.8, 3.6].map((d) => `M${P([inner + side * d, -13])} V13`).join(" ");
    return rect(x, -size.h / 2, Math.abs(outer - inner), size.h, 2) + `<path class="ln" d="${steps}"/>`;
  };
  const held = `<g class="held" transform="rotate(90) scale(${MOVEMENT_SCALE.toFixed(5)})">${movementBody("hero")}</g>`;
  return made("steel", rails) + held + made("chrome", jaw(-1) + jaw(1));
}

function loupe({ size }: Tool) {
  const R = size.w / 2 - 0.5;
  const lens = 10;
  const glint = (a: number) => P([lens * 0.68 * Math.cos(a), lens * 0.68 * Math.sin(a)]);
  return made(
    "black",
    `<path class="fo" fill-rule="evenodd" d="${ring(R)} ${ring(lens)}"/>` +
      `<circle class="ln" r="${f(R - 3)}"/><circle class="rim" r="${lens}"/>` +
      `<path class="glint" d="M${glint(-2.6)} A${f(lens * 0.68)} ${f(lens * 0.68)} 0 0 1 ${glint(-1.75)}"/>`,
  );
}

function oiler({ size }: Tool) {
  const x0 = -size.w / 2;
  const h = 3.5;
  const handle = x0 + 7;
  const collet = handle + 60;
  const wire = collet + 8;
  const tip = size.w / 2;
  const steel =
    rect(handle, -h, collet - handle, 2 * h, 0.6) +
    `<path class="fo" d="M${P([collet, -h])} L${P([wire, -0.9])} L${P([wire, 0.9])} L${P([collet, h])} Z"/>` +
    rect(wire, -0.3, tip - 2.5 - wire, 0.6) +
    `<path class="fo" d="M${P([tip - 2.5, -0.3])} Q${P([tip - 1.2, -0.75])} ${P([tip, 0])} Q${P([tip - 1.2, 0.75])} ${P([tip - 2.5, 0.3])} Z"/>` +
    knurl(handle + 6, -h, collet - 12, h);
  return made("steel", steel) + made(OILER.cap, rect(x0, -h - 0.2, 8, 2 * h + 0.4, 2.2));
}

function oilCup({ size }: Tool) {
  return (
    made("chrome", `<circle class="fo" r="${f(size.w / 2 - 0.5)}"/>`) + made("steel", `<circle class="fo" r="6.6"/>`)
  );
}

const BUILDERS: Record<Tool["shape"], (tool: Tool) => string> = {
  screwdrivers,
  holder,
  tweezers,
  loupe,
  oiler,
  "oil-cup": oilCup,
};

function placed(tool: Tool) {
  const cls = ["part", "tool", `t-${tool.shape}`, ...tool.steps.map((n) => `s${n}`)].join(" ");
  const turn = tool.angle ? ` rotate(${f(tool.angle)})` : "";
  return `<g class="${cls}" data-part="${tool.id}"><g transform="translate(${P(tool.at)})${turn}">${BUILDERS[tool.shape](tool)}</g></g>`;
}

const escapeAttr = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export interface BenchOptions {
  readonly id: string;
  readonly label: string;
}

export function benchSvg({ id, label }: BenchOptions): string {
  const [dx, dy] = loupeSlide();
  const tools = TOOLS.map((tool) =>
    tool.id === "loupe" ? `<g class="slide" style="--dx:${f(dx)};--dy:${f(dy)}">${placed(tool)}</g>` : placed(tool),
  );
  return (
    `<svg class="movement diagram mode-bench" id="${escapeAttr(id)}" viewBox="0 0 ${MAT.w} ${MAT.h}" role="img" aria-label="${escapeAttr(label)}" xmlns="http://www.w3.org/2000/svg">` +
    `<g class="bv"><rect class="mat" x="0.5" y="0.5" width="${MAT.w - 1}" height="${MAT.h - 1}" rx="5"/>${tools.join("")}</g></svg>`
  );
}

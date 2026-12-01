import { DEG, type Pt } from "../movement/geometry.ts";
import { MOVEMENT } from "../movement/parts.ts";

export type ToolMaterial = "steel" | "chrome" | "brass" | "black" | "yellow" | "red" | "grey" | "violet";

export type ToolId = "holder" | "loupe" | "screwdrivers" | "tweezers" | "brass-tweezers" | "oiler" | "oil-cup";

type ToolShape = "holder" | "loupe" | "screwdrivers" | "tweezers" | "oiler" | "oil-cup";

export interface Tool {
  readonly id: ToolId;
  readonly label: string;
  readonly shape: ToolShape;
  readonly at: Pt;
  readonly size: { readonly w: number; readonly h: number };
  readonly angle: number;
  readonly material: ToolMaterial;
  readonly ink: "steel" | "brass" | null;
  readonly steps: readonly number[];
}

export const MAT = { w: 240, h: 164 } as const;

export const MOVEMENT_DIAMETER = 27.4;

export const MOVEMENT_SCALE = MOVEMENT_DIAMETER / (2 * MOVEMENT.plate.R);

export const HOLDER_RANGE = [20, 43] as const;

export const SCREWDRIVERS = [
  { blade: 0.8, cap: "yellow" },
  { blade: 1, cap: "black" },
  { blade: 1.2, cap: "red" },
  { blade: 1.4, cap: "grey" },
  { blade: 1.6, cap: "violet" },
] as const satisfies readonly { blade: number; cap: ToolMaterial }[];

export const OILER = { tip: 0.18, cap: "red" } as const satisfies { tip: number; cap: ToolMaterial };

export const TOOLS: readonly Tool[] = [
  {
    id: "screwdrivers",
    label: "Five screwdrivers",
    shape: "screwdrivers",
    at: [40, 60],
    size: { w: 57, h: 96 },
    angle: -2,
    material: "steel",
    ink: "steel",
    steps: [1, 4],
  },
  {
    id: "holder",
    label: "Movement holder",
    shape: "holder",
    at: [124, 66],
    size: { w: 72, h: 52 },
    angle: 0,
    material: "chrome",
    ink: "steel",
    steps: [1, 2, 3],
  },
  {
    id: "oil-cup",
    label: "Oil cup",
    shape: "oil-cup",
    at: [214, 80],
    size: { w: 22, h: 22 },
    angle: 0,
    material: "chrome",
    ink: "steel",
    steps: [1, 6],
  },
  {
    id: "oiler",
    label: "Oiler",
    shape: "oiler",
    at: [184, 106],
    size: { w: 98, h: 8 },
    angle: -4,
    material: "steel",
    ink: "steel",
    steps: [1, 6],
  },
  {
    id: "tweezers",
    label: "Steel tweezers",
    shape: "tweezers",
    at: [100, 127],
    size: { w: 110, h: 10 },
    angle: 2,
    material: "steel",
    ink: "steel",
    steps: [1, 5],
  },
  {
    id: "brass-tweezers",
    label: "Brass tweezers",
    shape: "tweezers",
    at: [124, 148],
    size: { w: 120, h: 10 },
    angle: -1,
    material: "brass",
    ink: "brass",
    steps: [1, 5],
  },
  {
    id: "loupe",
    label: "Loupe",
    shape: "loupe",
    at: [198, 36],
    size: { w: 33, h: 33 },
    angle: 0,
    material: "black",
    ink: null,
    steps: [1, 3],
  },
];

export function toolOf(id: ToolId): Tool {
  const tool = TOOLS.find((t) => t.id === id);
  if (!tool) throw new Error(`no tool ${id}`);
  return tool;
}

function onMat(tool: Tool, [x, y]: Pt): Pt {
  const a = tool.angle * DEG;
  return [tool.at[0] + x * Math.cos(a) - y * Math.sin(a), tool.at[1] + x * Math.sin(a) + y * Math.cos(a)];
}

export function corners(tool: Tool): readonly Pt[] {
  const { w, h } = tool.size;
  return (
    [
      [-w / 2, -h / 2],
      [w / 2, -h / 2],
      [w / 2, h / 2],
      [-w / 2, h / 2],
    ] as const
  ).map((p) => onMat(tool, p));
}

export function balanceOnMat(): Pt {
  const holder = toolOf("holder");
  const [x, y] = MOVEMENT.balance.at;
  return onMat(holder, [-y * MOVEMENT_SCALE, x * MOVEMENT_SCALE]);
}

export function loupeSlide(): Pt {
  const loupe = toolOf("loupe");
  const [bx, by] = balanceOnMat();
  return [bx - loupe.at[0], by - loupe.at[1]];
}

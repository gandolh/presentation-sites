import measurer from "./crew/measurer.grid.txt?raw";

export interface StepCrew {
  grid: string;
  x: number;
  y: number;
  px: number;
}

export interface StepArt {
  alt: string;
  crew?: StepCrew;
}

export const STEP_ART: Readonly<Record<string, StepArt>> = {
  "01": {
    alt: "Un om din echipă măsoară curtea: un țăruș în colțul viitorului cort și ruleta întinsă pe latura lungă, cu colțul casei și gardul în spate.",
    crew: { grid: measurer, x: 496, y: 251, px: 7 },
  },
};

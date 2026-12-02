import measurer from "./crew/measurer.grid.txt?raw";
import carriers from "./crew/carriers.grid.txt?raw";
import folder from "./crew/folder.grid.txt?raw";

interface StepWalk {
  dx: number;
  dy: number;
  seconds: number;
}

export interface StepCrew {
  grid: string;
  x: number;
  y: number;
  px: number;
  frame: number;
  walk?: StepWalk;
}

export interface StepArt {
  alt: string;
  crew?: StepCrew;
}

export const STEP_ART: Readonly<Record<string, StepArt>> = {
  "01": {
    alt: "Un om din echipă măsoară curtea: un țăruș în colțul viitorului cort și ruleta întinsă pe latura lungă, cu colțul casei și gardul în spate.",
    crew: { grid: measurer, x: 496, y: 251, px: 7, frame: 0.45 },
  },
  "02": {
    alt: "Montajul în curte: prima travee a cortului se ridică, cu stâlpii de 3 m și căpriorii spre coamă; doi oameni din echipă aduc o grindă, iar panourile de pardoseală stau stivuite pe iarbă.",
    crew: { grid: carriers, x: 467, y: 210.5, px: 7, frame: 0.22, walk: { dx: -135, dy: 67.5, seconds: 1.76 } },
  },
  "03": {
    alt: "Același colț, gata și luminat seara: peretele lateral e ridicat, iar înăuntru așteaptă o masă pusă, cu scaune; casa și gardul se văd în spate.",
  },
  "04": {
    alt: "Demontarea: membrana e scoasă de pe prima travee, iar un om din echipă împăturește un panou pe iarbă, lângă panourile pliate și grinzile stivuite.",
    crew: { grid: folder, x: 468, y: 370.75, px: 7, frame: 0.4 },
  },
};

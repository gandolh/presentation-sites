import { writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const C = {
  ground: "#07090c",
  face: "#12161c",
  bezel: "#2b3038",
  amber: "#ff8a1e",
  mRed: "#e8331f",
};

const polar = (cx, cy, r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
};
const arc = (cx, cy, r, a0, a1) => {
  const [x0, y0] = polar(cx, cy, r, a0);
  const [x1, y1] = polar(cx, cy, r, a1);
  return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
};

function favicon() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="BavAuto Gorj">
  <rect width="64" height="64" rx="13" fill="${C.ground}"/>
  <circle cx="32" cy="32" r="25" fill="${C.bezel}"/>
  <circle cx="32" cy="32" r="22.5" fill="${C.face}"/>
  <path d="${arc(32, 32, 18.5, -125, 125)}" fill="none" stroke="${C.amber}" stroke-width="5" stroke-linecap="round"/>
  <g transform="rotate(-99 32 32)">
    <path d="M30.4 36 L31.3 14.5 L32.7 14.5 L33.6 36 Z" fill="${C.mRed}"/>
  </g>
  <circle cx="32" cy="32" r="4.4" fill="#171b21"/>
  <circle cx="32" cy="32" r="2" fill="${C.mRed}"/>
</svg>
`;
}

await writeFile(join(__dirname, "..", "public", "favicon.svg"), favicon());
console.log("wrote public/favicon.svg");

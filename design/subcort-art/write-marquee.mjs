import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const here = new URL(".", import.meta.url);
const { DEFAULT_MARQUEE, marquee } = await import(new URL("../../sites/subcort/src/lib/draft.ts", here).href);

const m = marquee(DEFAULT_MARQUEE);
const out = {
  source: "sites/subcort/src/lib/draft.ts, marquee(DEFAULT_MARQUEE)",
  axes: "x across the span, y up, z along the length; metres; the footprint centred on the origin",
  spec: m.spec,
  hw: m.hw,
  hd: m.hd,
  bays: m.bays,
  members: m.members,
  panels: m.panels,
};

const file = fileURLToPath(new URL("marquee.json", here));
writeFileSync(file, JSON.stringify(out, null, 2) + "\n");
console.log(`marquee.json: span ${m.spec.w} m, length ${m.spec.d} m, eave ${m.spec.eave} m, ridge ${m.spec.ridge} m, bays at ${m.bays.join(", ")}`);

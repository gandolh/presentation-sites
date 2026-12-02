const TOKENS: Readonly<Record<string, string>> = {
  "#1d2e37": "ink",
  "#516069": "ink-2",
  "#5b6c76": "line",
  "#a7b3ba": "line-soft",
  "#dde1dd": "hair",
  "#b5bdb5": "edge",
  "#eceff1": "deck",
  "#eeeeec": "membrane-shade",
  "#fafaf8": "membrane",
  "#fcfdfc": "paper",
  "#eef1ee": "fill-2",
  "#f0f4f0": "sheet",
  "#dfe8de": "field",
  "#d4ded3": "grid",
};

interface Run {
  x: number;
  y: number;
  w: number;
}

export interface CrewFrame {
  name: string;
  width: number;
  height: number;
  groups: Array<{ token: string; runs: Run[] }>;
}

function frameOf(name: string, rows: string[], palette: Map<string, string>): CrewFrame {
  const groups = new Map<string, Run[]>();
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const key = row.charAt(x);
      let end = x + 1;
      while (end < row.length && row.charAt(end) === key) end++;
      const token = palette.get(key);
      if (token) {
        const runs = groups.get(token) ?? [];
        runs.push({ x, y, w: end - x });
        groups.set(token, runs);
      } else if (!palette.has(key)) {
        throw new Error(`Crew frame ${name}: the key "${key}" is not in the palette.`);
      }
      x = end;
    }
  });
  return {
    name,
    width: Math.max(...rows.map((r) => r.length)),
    height: rows.length,
    groups: [...groups].map(([token, runs]) => ({ token, runs })),
  };
}

export function parseCrew(text: string): CrewFrame[] {
  const palette = new Map<string, string>();
  const frames: CrewFrame[] = [];
  let section: "none" | "palette" | "frame" = "none";
  let name = "";
  let rows: string[] = [];
  const close = () => {
    if (section === "frame") frames.push(frameOf(name, rows, palette));
  };
  for (const raw of text.split("\n")) {
    const line = raw.trimEnd();
    if (line === "PALETTE") {
      section = "palette";
    } else if (line.startsWith("FRAME ")) {
      close();
      section = "frame";
      name = line.slice(6).trim();
      rows = [];
    } else if (line === "END") {
      close();
      section = "none";
    } else if (line && section === "palette") {
      const [key = "", value = ""] = line.split(/\s+/, 2);
      if (value === "transparent") {
        palette.set(key, "");
      } else {
        const token = TOKENS[value.toLowerCase()];
        if (!token) throw new Error(`Crew palette: ${value} is not one of subcort's drawing tokens.`);
        palette.set(key, token);
      }
    } else if (line && section === "frame") {
      rows.push(line);
    }
  }
  if (section === "frame") close();
  if (frames.length === 0) throw new Error("Crew grid: no frames.");
  return frames;
}

export function crewSvg(frame: CrewFrame): string {
  return frame.groups
    .map(
      ({ token, runs }) =>
        `<g style="fill:var(--color-${token})">${runs.map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="1"/>`).join("")}</g>`,
    )
    .join("");
}

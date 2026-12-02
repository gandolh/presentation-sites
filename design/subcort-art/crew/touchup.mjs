import { readFileSync, writeFileSync } from "node:fs";

const here = new URL(".", import.meta.url);
const runGrid = (figure) => new URL(`../pixel-draw/${figure}/grid.txt`, here);
const siteGrid = (figure) => new URL(`../../../sites/subcort/src/art/crew/${figure}.grid.txt`, here);

function parse(text) {
  const head = [];
  const frames = new Map();
  let current = null;
  for (const line of text.split("\n")) {
    if (line.startsWith("FRAME ")) {
      current = line.slice(6).trim();
      frames.set(current, []);
    } else if (line === "END" || line === "") {
      current = null;
    } else if (current) {
      frames.get(current).push(line);
    } else {
      head.push(line);
    }
  }
  return { head, frames };
}

const serialize = ({ head, frames }) =>
  [...head, ...[...frames].flatMap(([name, rows]) => [`FRAME ${name}`, ...rows]), "END", ""].join("\n");

const paint = (rows, row, from, text) => {
  const r = rows[row];
  rows[row] = r.slice(0, from) + text + r.slice(from + text.length);
};

const paintLeft = (rows, plan) => {
  for (const [row, text] of plan) paint(rows, row, 0, text);
};

const swapLegs = (text) =>
  text
    .replace(/bacb/g, "\u0001")
    .replace(/ba(\.+)cb/g, "\u0002$1\u0003")
    .replace(/aaa(\.+)cb/g, "aaa$1\u0003")
    .replace(/cb/g, "\u0003")
    .replace(/\u0001/g, "cbba")
    .replace(/\u0002/g, "cb")
    .replace(/\u0003/g, "ba");

const shiftDown = (rows, n) => [...Array.from({ length: n }, () => ".".repeat(rows[0].length)), ...rows.slice(0, rows.length - n)];

const changed = (a, b) => a.reduce((s, row, r) => s + [...row].filter((ch, c) => ch !== b[r][c]).length, 0);

const touchUps = {
  measurer: (g) => {
    paintLeft(g.frames.get("b"), [
      [25, "......gf..."],
      [26, "......gf..."],
      [27, ".....gf...."],
      [28, ".....hh...."],
      [29, ".....cb..dd"],
      [30, ".....aadd.."],
      [31, "..........."],
    ]);
    paintLeft(g.frames.get("c"), [
      [25, "...gf......"],
      [26, "...gf......"],
      [27, "...gf......"],
      [28, "...gf......"],
      [29, "...hh....dd"],
      [30, "...cb..dd.."],
      [31, "...aadd...."],
    ]);
    paintLeft(g.frames.get("d"), [
      [25, "........gf."],
      [26, ".......gf.."],
      [27, ".......hh.."],
      [28, ".......cb.."],
      [29, ".......aadd"],
      [30, "..........."],
      [31, "..........."],
    ]);
  },
  carriers: (g) => {
    const b = g.frames.get("b");
    const d = g.frames.get("d");
    const original = [...d];
    for (let r = 23; r <= 35; r++) paint(d, r, 26, swapLegs(b[r].slice(26, 38)));
    for (let r = 31; r <= 43; r++) paint(d, r, 10, swapLegs(b[r].slice(10, 21)));
    console.log(`carriers: frame d legs redrawn, ${changed(original, d)} pixels`);
    for (const [name, rows] of g.frames) {
      const was = [...rows];
      for (let r = 23; r <= 35; r++) paint(rows, r, 26, rows[r].slice(26, 38).replace(/cb/g, "dc"));
      for (let r = 31; r <= 43; r++) paint(rows, r, 10, rows[r].slice(10, 21).replace(/cb/g, "dc"));
      console.log(`carriers: frame ${name} near leg lit, ${changed(was, rows)} pixels`);
    }
    console.log("carriers: every frame moved down 2 rows");
    for (const [name, rows] of g.frames) g.frames.set(name, shiftDown(rows, 2));
  },
  folder: () => {},
};

for (const [figure, touchUp] of Object.entries(touchUps)) {
  const before = parse(readFileSync(runGrid(figure), "utf8"));
  const after = parse(readFileSync(runGrid(figure), "utf8"));
  touchUp(after);
  writeFileSync(siteGrid(figure), serialize(after));
  const counts = [...after.frames].map(([name, rows]) => `${name} ${changed(before.frames.get(name), rows)}`);
  console.log(`${figure}: pixels changed per frame: ${counts.join(", ")}`);
}

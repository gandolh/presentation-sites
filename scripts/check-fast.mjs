import { execFileSync, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).split("\n").filter(Boolean);
const changed = [
  ...new Set([
    ...git("diff", "--name-only", "--relative", "HEAD"),
    ...git("ls-files", "--others", "--exclude-standard"),
  ]),
];

const run = (command, args) => {
  const result = spawnSync(command, args, { stdio: "inherit", shell: process.platform === "win32" });
  if (result.status !== 0) process.exit(result.status ?? 1);
};

const workspaces = {
  "sites/auto-service/": "bavauto-gorj",
  "sites/saloon/": "ana-saloon",
  "sites/subcort/": "subcort",
  "sites/tractari/": "tractari",
  "sites/tavi/": "tavi-ceasornicaru",
  "sites/imbatranimos/": "imbatranimos-site",
  "sites/design-study/": "design-study",
  "packages/site-kit/": "@sites/kit",
};
const bots = "sites/saloon/marketing/bots/";
const typed = changed.filter((file) => /\.(astro|[cm]?[jt]sx?|json)$/.test(file) && !file.includes("/docs-site/"));
const toCheck = new Set();
let checkBots = false;
for (const file of typed) {
  if (file.startsWith(bots)) checkBots = true;
  else {
    const folder = Object.keys(workspaces).find((prefix) => file.startsWith(prefix));
    if (folder) toCheck.add(workspaces[folder]);
  }
}
if (toCheck.size > 0) run("npm", ["run", "typecheck", ...[...toCheck].flatMap((name) => ["-w", name])]);
if (checkBots) run("npm", ["--prefix", bots, "run", "typecheck"]);

const linted = changed.filter((file) => /\.(astro|[cm]?[jt]sx?)$/.test(file) && existsSync(file));
if (linted.length > 0) run("npx", ["eslint", "--no-warn-ignored", ...linted]);

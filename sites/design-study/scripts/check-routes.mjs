import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(join(root, "src/content/styles.ts"), "utf8");

const array = source.match(/export const styles: Style\[\] = \[([\s\S]*?)\n\];/);
if (!array) {
  console.error("check-routes: could not find the styles array in styles.ts");
  process.exit(1);
}

const blocks = [...array[1].matchAll(/\{([\s\S]*?)\n {2}\}/g)].map((m) => m[1]);
const slugs = blocks.map((block) => block.match(/slug: "([^"]+)"/)?.[1]);
if (slugs.some((slug) => !slug)) {
  console.error("check-routes: a style block in styles.ts has no slug");
  process.exit(1);
}

const required = (slug) => [
  `src/themes/${slug}/Shell.astro`,
  `src/themes/${slug}/Feed.astro`,
  `src/themes/${slug}/Post.astro`,
  `src/themes/${slug}/meta.ts`,
  `src/themes/${slug}/theme.css`,
  `src/pages/${slug}/index.astro`,
  `src/pages/${slug}/[slug].astro`,
  `src/themes/${slug}/Library.astro`,
  `src/pages/${slug}/library.astro`,
];

const missing = [];
for (const slug of slugs) {
  for (const file of required(slug)) {
    if (!existsSync(join(root, file))) missing.push(file);
  }
}

if (missing.length) {
  console.error(`check-routes: ${slugs.length} styles declared, ${missing.length} files missing:`);
  for (const file of missing) console.error(`  ${file}`);
  process.exit(1);
}

console.log(`check-routes: ${slugs.length} styles, all theme, route and library files present`);

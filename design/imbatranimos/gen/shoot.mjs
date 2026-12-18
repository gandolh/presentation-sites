// Renders both sketches: the first screen at 1280 x 800 and 390 x 844, and the whole page at both widths.
// `node gen/shoot.mjs` from design/imbatranimos; Playwright comes from the repo's own node_modules.
import { join } from "node:path";
import { chromium } from "playwright";
import { root, serve, settle } from "./serve.mjs";

const { server, origin } = await serve();
const browser = await chromium.launch();
try {
  for (const s of ["a", "b"]) {
    for (const [w, h, scale] of [
      [1280, 800, 1],
      [390, 844, 2],
    ]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale, colorScheme: "light", isMobile: w < 600, hasTouch: w < 600 });
      const page = await ctx.newPage();
      await page.goto(`${origin}/sketch-${s}/`);
      await settle(page);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: join(root, `sketch-${s}-${w}x${h}.png`) });
      await page.screenshot({ path: join(root, `sketch-${s}-full-${w}.png`), fullPage: true, scale: "css" });
      await ctx.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
console.log("wrote sketch-{a,b}-1280x800.png, -390x844.png and -full-{1280,390}.png");

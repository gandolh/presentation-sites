// The Floor checks on both sketches, the ones the repo's e2e Floor specs make on a site: contrast, focus, overflow,
// reduced motion, plus the fold at 1280 x 800, requests staying on the origin, and the copy button.
// `node gen/floor.mjs` from design/imbatranimos writes floor.md.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";
import { page as content } from "../content.mjs";
import { root, serve, settle } from "./serve.mjs";

const COLOR = `
  const canvas = document.createElement("canvas"); canvas.width = canvas.height = 1;
  const g = canvas.getContext("2d", { willReadFrequently: true });
  const rgba = (css) => { g.clearRect(0, 0, 1, 1); g.fillStyle = "#000"; g.fillStyle = css; g.fillRect(0, 0, 1, 1); const d = g.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const over = (top, under) => { const a = top[3]; return [0, 1, 2].map((i) => top[i] * a + under[i] * (1 - a)).concat([1]); };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const ratio = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
  const backdrop = (el) => { const layers = []; for (let n = el; n; n = n.parentElement) { const c = rgba(getComputedStyle(n).backgroundColor); if (c[3] > 0) layers.push(c); if (c[3] === 1) break; } let out = rgba(getComputedStyle(document.documentElement).backgroundColor); if (out[3] === 0) out = [255, 255, 255, 1]; for (const l of layers.reverse()) out = over(l, out); return out; };
`;

const views = [
  { name: "desktop", width: 1280, height: 800, mobile: false },
  { name: "phone", width: 390, height: 844, mobile: true },
];

const { server, origin } = await serve();
const browser = await chromium.launch();
const lines = [];
let failures = 0;
const record = (ok, what) => {
  if (!ok) failures++;
  lines.push(`- ${ok ? "pass" : "FAIL"}: ${what}`);
};

try {
  for (const s of ["a", "b"]) {
    lines.push("", `## Sketch ${s.toUpperCase()}`, "");
    for (const v of views) {
      const ctx = await browser.newContext({ viewport: { width: v.width, height: v.height }, isMobile: v.mobile, hasTouch: v.mobile });
      await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin });
      const page = await ctx.newPage();
      const offOrigin = [];
      page.on("request", (r) => { if (!r.url().startsWith(origin)) offOrigin.push(r.url()); });
      await page.goto(`${origin}/sketch-${s}/`);
      await settle(page);
      const at = `${v.width} x ${v.height}`;

      const contrast = await page.evaluate(`(() => { ${COLOR}
        const out = { fails: [], minText: 99, minIcon: 99 };
        const visible = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none"; };
        for (const el of document.querySelectorAll("body *")) {
          if (!visible(el) || el.closest("[hidden], .skip")) continue;
          const cs = getComputedStyle(el);
          const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
          if (!own) continue;
          const bg = backdrop(el), fg = over(rgba(cs.color), bg);
          const size = parseFloat(cs.fontSize), large = size >= 24 || (size >= 18.66 && parseInt(cs.fontWeight, 10) >= 700);
          const r = ratio(fg, bg), need = large ? 3 : 4.5;
          out.minText = Math.min(out.minText, r);
          if (r < need) out.fails.push(el.tagName.toLowerCase() + ":" + el.textContent.trim().slice(0, 30) + " " + r.toFixed(2));
        }
        return out; })()`);
      record(contrast.fails.length === 0, `${at}: text contrast, lowest ${contrast.minText.toFixed(2)}:1${contrast.fails.length ? " (" + contrast.fails.join("; ") + ")" : ""}`);

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      record(overflow <= 0, `${at}: no sideways scroll (scrollWidth minus width ${overflow}px)`);

      if (v.name === "desktop") {
        const fold = await page.evaluate(() => {
          const b = (sel) => document.querySelector(sel)?.getBoundingClientRect();
          const action = b(".btn--primary") ?? b(".plate");
          return { h1: b("h1").bottom, lead: b(".hero .lead").bottom, action: action.bottom, shot: b(".hero__shot img").top };
        });
        record(Math.max(fold.h1, fold.lead, fold.action) <= 800 && fold.shot < 800, `${at}: the name, the line, the action (bottom ${Math.round(fold.action)}px) and the desktop capture (top ${Math.round(fold.shot)}px) all on the first screen`);
      }

      // Focus: every tab stop shows a ring of 3:1 against what it is drawn over.
      const problems = [];
      const seen = new Set();
      for (let i = 0; i < 80; i++) {
        await page.keyboard.press("Tab");
        const stop = await page.evaluate(`(() => { ${COLOR}
          const el = document.activeElement; if (!el || el === document.body || el.dataset.floorSeen) return null; el.dataset.floorSeen = String(document.querySelectorAll("[data-floor-seen]").length);
          const cs = getComputedStyle(el), r = el.getBoundingClientRect();
          const ring = cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) >= 2 ? cs.outlineColor : null;
          const bd = backdrop(el.parentElement || el);
          return { label: el.dataset.floorSeen + " " + el.tagName.toLowerCase() + ":" + (el.getAttribute("href") || "") + ":" + (el.textContent || "").trim().slice(0, 24), ring: !!ring, ratio: ring ? ratio(over(rgba(ring), bd), bd) : 0, visible: r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight };
        })()`);
        if (!stop || seen.has(stop.label)) break;
        seen.add(stop.label);
        if (!stop.visible) problems.push(`${stop.label} not in view`);
        else if (!stop.ring) problems.push(`${stop.label} has no ring`);
        else if (stop.ratio < 3) problems.push(`${stop.label} ring ${stop.ratio.toFixed(2)}:1`);
      }
      record(seen.size > 0 && problems.length === 0, `${at}: ${seen.size} tab stops, each with a focus ring of 3:1 or more${problems.length ? " (" + problems.join("; ") + ")" : ""}`);

      // The copy button copies exactly the three lines shown.
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.locator(".copy").first().click();
      const copied = await page.evaluate(() => navigator.clipboard.readText());
      record(copied === content.run.commands.join("\n"), `${at}: the copy button copies the README's three lines exactly`);
      record(offOrigin.length === 0, `${at}: every request stays on the origin${offOrigin.length ? " (" + offOrigin.join(", ") + ")" : ""}`);
      await ctx.close();
    }

    // Reduced motion: nothing loops, no smooth scrolling.
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto(`${origin}/sketch-${s}/`);
    await page.waitForTimeout(500);
    const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length);
    const behavior = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
    record(running === 0 && behavior === "auto", `reduced motion: ${running} running animations, scroll-behavior ${behavior}`);

    // Scripting off: the content is there, the copy button hides (it needs scripting).
    const noJs = await browser.newContext({ javaScriptEnabled: false });
    const p2 = await noJs.newPage();
    await p2.goto(`${origin}/sketch-${s}/`);
    const shown = await p2.evaluate(() => ({ h2: document.querySelectorAll("h2").length, copy: getComputedStyle(document.querySelector(".copy")).display }));
    record(shown.h2 >= 5 && shown.copy === "none", `scripting off: ${shown.h2} sections with their heads, the copy button hidden`);
    await noJs.close();
    await ctx.close();
  }
} finally {
  await browser.close();
  server.close();
}

const md = [
  "# Floor checks on the two sketches",
  "",
  "Written by `node gen/floor.mjs` (Chromium through the repo's Playwright). The same checks the repo's e2e Floor specs make on a site, run on the static sketches; the site's own specs run in step 9.",
  ...lines,
  "",
].join("\n");
writeFileSync(join(root, "floor.md"), md);
console.log(md);
process.exit(failures ? 1 : 0);

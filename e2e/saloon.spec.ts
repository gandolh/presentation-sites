import { expect, test, type Locator, type Page } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { COLOR_MATHS, isPhone, siteOf } from "./floor.js";

test.beforeEach(({ browserName: _browser }, info) => {
  test.skip(siteOf(info) !== "saloon", "saloon's own spec");
});

const REDUCED = { reducedMotion: "reduce" } as const;

async function ready(page: Page, path = "/") {
  await page.goto(path);
  await page.addStyleTag({ content: "astro-dev-toolbar{display:none !important}" });
  await page.waitForLoadState("networkidle");
}

async function box(page: Page, selector: string) {
  const b = await page.locator(selector).first().boundingBox();
  if (!b) throw new Error(`${selector} has no box`);
  return b;
}

test.describe("first screens", () => {
  test("1280x800 holds all three price rows whole", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, viewport: { width: 1280, height: 800 }, ...REDUCED });
    const page = await context.newPage();
    await ready(page);
    const rows = page.locator(".menu__row");
    expect(await rows.count()).toBe(3);
    for (let i = 0; i < 3; i++) {
      const b = (await rows.nth(i).boundingBox())!;
      expect(b.y + b.height, `row ${i + 1} ends above the fold`).toBeLessThanOrEqual(800);
    }
    await context.close();
  });

  for (const [w, h] of [
    [390, 844],
    [360, 800],
  ] as const) {
    test(`${w}x${h} shows the first price row, Programează included, above the dock`, async ({ browser, baseURL }) => {
      const context = await browser.newContext({
        baseURL,
        viewport: { width: w, height: h },
        hasTouch: true,
        isMobile: true,
        ...REDUCED,
      });
      const page = await context.newPage();
      await ready(page);
      const dock = await box(page, "#mobile-booking-bar");
      const row = (await page.locator(".menu__row").first().boundingBox())!;
      expect(dock.y, "the dock sits at the bottom edge").toBeGreaterThan(h - 100);
      expect(row.y + row.height, "the first row clears the dock").toBeLessThanOrEqual(dock.y);
      await context.close();
    });
  }
});

test.describe("the docked booking bar", () => {
  test.beforeEach(({ browserName: _browser }, info) => {
    test.skip(!isPhone(info), "the dock is a phone control");
  });

  test("a wa.me link is in view at every scroll step, and the dock hides only beside the page's own buttons", async ({
    page,
  }) => {
    await page.emulateMedia(REDUCED);
    await ready(page);
    const dock = page.locator("#mobile-booking-bar");
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    const problems: string[] = [];
    for (let y = 0; y < total; y += 200) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
      await page.waitForTimeout(60);
      const state = await page.evaluate(() => {
        const dockEl = document.getElementById("mobile-booking-bar")!;
        const dockShown = dockEl.dataset.state === "shown";
        const inView = (el: Element) => {
          const r = el.getBoundingClientRect();
          return r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
        };
        const own = [...document.querySelectorAll("[data-booking-cta]")].some(inView);
        const wa = [...document.querySelectorAll('a[href*="wa.me"]')].some(inView);
        return { dockShown, own, wa };
      });
      if (!state.wa && !state.dockShown) problems.push(`scrollY ${y}: no WhatsApp link in view`);
      if (state.own && state.dockShown) problems.push(`scrollY ${y}: the dock doubles the page's own button`);
      if (!state.own && !state.dockShown)
        problems.push(`scrollY ${y}: the dock is hidden with no booking button on screen`);
    }
    expect(problems).toEqual([]);
    await expect(dock.locator('a[href^="tel:"]')).toHaveCount(1);
  });

  test("is there from the first paint and without scripts", async ({ browser, baseURL }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      baseURL,
      viewport: { width: 390, height: 844 },
      isMobile: true,
    });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("#mobile-booking-bar")).toBeVisible();
    await context.close();
  });

  test("hides while the menu is open", async ({ page }) => {
    await ready(page);
    await page.waitForFunction(() => document.querySelector('astro-island[component-url*="MobileMenu"][ssr]') === null);
    await expect(page.locator("#mobile-booking-bar")).toHaveAttribute("data-state", "shown");
    await page.getByRole("button", { name: "Deschide meniul" }).click();
    await expect(page.locator("#mobile-booking-bar")).toHaveAttribute("data-state", "hidden");
  });
});

test.describe("the clip check", () => {
  for (const width of [1280, 1024, 768, 390, 360]) {
    test(`no text box leaves an overflow-hidden ancestor at ${width}`, async ({ browser, baseURL }) => {
      const context = await browser.newContext({ baseURL, viewport: { width, height: 800 }, ...REDUCED });
      const page = await context.newPage();
      for (const path of ["/", "/termeni/"]) {
        await ready(page, path);
        await page.evaluate(() => document.querySelectorAll("details").forEach((d) => (d.open = true)));
        const clipped = await page.evaluate(() => {
          const out: string[] = [];
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            const text = (n.textContent ?? "").trim();
            const el = n.parentElement;
            if (!text || !el || el.closest(".sr-only") || ["SCRIPT", "STYLE"].includes(el.tagName)) continue;
            const range = document.createRange();
            range.selectNodeContents(n);
            const r = range.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            for (let a: HTMLElement | null = el; a && a !== document.documentElement; a = a.parentElement) {
              const cs = getComputedStyle(a);
              if (!/hidden|clip/.test(cs.overflowX + cs.overflowY)) continue;
              const b = a.getBoundingClientRect();
              if (
                r.left < b.left - 0.5 ||
                r.right > b.right + 0.5 ||
                r.top < b.top - 0.5 ||
                r.bottom > b.bottom + 0.5
              ) {
                out.push(`"${text.slice(0, 30)}" leaves <${a.tagName.toLowerCase()} class="${a.className}">`);
              }
            }
          }
          return out;
        });
        expect(clipped, `${path} at ${width}`).toEqual([]);
      }
      await context.close();
    });
  }
});

test.describe("the FAQ answers", () => {
  const openSecond = (page: Page) =>
    page.evaluate(async () => {
      const item = document.querySelectorAll<HTMLDetailsElement>(".faq__item")[1];
      const summary = item?.querySelector("summary");
      if (!item || !summary) throw new Error("no second question");
      const height = () => item.getBoundingClientRect().height;
      const closed = height();
      summary.click();
      const atOnce = height();
      await new Promise((resolve) => setTimeout(resolve, 600));
      return { closed, atOnce, settled: height(), open: item.open };
    });

  test("under reduced motion, opening a question shows the whole answer at once", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, viewport: { width: 1280, height: 800 }, ...REDUCED });
    const page = await context.newPage();
    await ready(page);
    const r = await openSecond(page);
    expect(r.open).toBe(true);
    expect(r.settled).toBeGreaterThan(r.closed + 40);
    expect(r.atOnce, "full height in the same frame").toBe(r.settled);
    await context.close();
  });

  test("with motion, the answer grows from the question's height", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    await ready(page);
    const r = await openSecond(page);
    expect(r.open).toBe(true);
    expect(r.atOnce, "the opening starts closed").toBeLessThan(r.closed + 1);
    expect(r.settled).toBeGreaterThan(r.closed + 40);
    await context.close();
  });

  test("a question opens without scripts", async ({ browser, baseURL }) => {
    const context = await browser.newContext({
      baseURL,
      viewport: { width: 390, height: 844 },
      javaScriptEnabled: false,
    });
    const page = await context.newPage();
    await page.goto("/");
    const item = page.locator(".faq__item").nth(2);
    await item.locator("summary").click();
    await expect(item).toHaveAttribute("open", "");
    await expect(item.locator("p")).toBeVisible();
    await context.close();
  });
});

interface StateRow {
  who: string;
  state: string;
  kind: "text" | "icon" | "edge" | "ring";
  ratio: number;
  need: number;
}

const MEASURE = `(() => {
  ${COLOR_MATHS}
  const el = window.__target;
  const rows = [];
  const visible = (n) => { const r = n.getBoundingClientRect(); const cs = getComputedStyle(n); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none"; };
  const label = (n) => n.tagName.toLowerCase() + (typeof n.className === "string" && n.className ? "." + n.className.split(" ")[0] : "") + ":" + (n.textContent || "").trim().slice(0, 24);
  for (const n of [el, ...el.querySelectorAll("*")]) {
    if (!visible(n)) continue;
    const cs = getComputedStyle(n);
    const own = [...n.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim().length > 0);
    if (own) {
      const bg = backdrop(n);
      const size = parseFloat(cs.fontSize);
      const large = size >= 24 || (size >= 18.66 && parseInt(cs.fontWeight, 10) >= 700);
      rows.push({ who: label(n), kind: "text", ratio: ratio(over(rgba(cs.color), bg), bg), need: large ? 3 : 4.5 });
    }
    if (n.tagName.toLowerCase() === "svg") {
      const bg = backdrop(n);
      rows.push({ who: label(n.parentElement) + " svg", kind: "icon", ratio: ratio(over(rgba(cs.color), bg), bg), need: 3 });
    }
  }
  const outer = backdrop(el.parentElement);
  const cs = getComputedStyle(el);
  if (window.__edge && parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== "none") {
    rows.push({ who: label(el), kind: "edge", ratio: ratio(over(rgba(cs.borderTopColor), outer), outer), need: 3 });
  }
  if (window.__ring) {
    const drawn = cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0;
    rows.push({ who: label(el), kind: "ring", ratio: drawn ? ratio(over(rgba(cs.outlineColor), outer), outer) : 0, need: 3 });
  }
  return rows;
})()`;

test.describe("the header nav marks the section being read", () => {
  test.beforeEach(({ browserName: _browser }, info) => {
    test.skip(isPhone(info), "the header nav is hidden on a phone");
  });

  const marked = (page: Page) => page.locator(".site-header__nav a[aria-current]").allInnerTexts();

  const scrollToHeader = (page: Page, id: string) =>
    page.evaluate((target) => {
      const top = document.getElementById(target)!.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top, behavior: "instant" });
    }, id);

  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    test(`one link at a time, with ${reducedMotion} motion`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion });
      await ready(page);
      expect(await marked(page), "the top of the page").toEqual([]);

      for (const [id, label] of [
        ["galerie", "Galerie"],
        ["intrebari", "Întrebări"],
        ["despre", "Despre"],
      ] as const) {
        await scrollToHeader(page, id);
        await expect.poll(() => marked(page), { message: id }).toEqual([label]);
      }

      const link = page.locator('.site-header__nav a[aria-current="true"]');
      const [own, hovered] = await link.evaluate((el) => {
        const probe = (value: string) => {
          const span = document.createElement("span");
          span.style.color = `var(${value})`;
          el.append(span);
          const color = getComputedStyle(span).color;
          span.remove();
          return color;
        };
        return [
          [getComputedStyle(el).color, getComputedStyle(el).backgroundColor],
          [probe("--color-on-surface"), probe("--color-surface-container")],
        ];
      });
      if (reducedMotion === "reduce") expect(own, "the hover look").toEqual(hovered);

      await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
      await expect.poll(() => marked(page), { message: "the bottom" }).toEqual(["Contact"]);

      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await expect.poll(() => marked(page), { message: "back at the top" }).toEqual([]);

      await page.locator(".site-header__nav").getByRole("link", { name: "Servicii" }).click();
      await expect.poll(() => marked(page), { message: "after a click" }).toEqual(["Servicii"]);
    });
  }

  test("a tall window marks nothing at the top, though the menu card is in the band", async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, viewport: { width: 1920, height: 1080 }, ...REDUCED });
    const page = await context.newPage();
    await ready(page);
    expect(await marked(page)).toEqual([]);
    await page.evaluate(() => window.scrollTo({ top: 60, behavior: "instant" }));
    await expect.poll(() => marked(page)).toEqual(["Servicii"]);
    await context.close();
  });

  test("without JavaScript nothing is marked and the nav still renders", async ({ browser, baseURL }) => {
    const context = await browser.newContext({
      baseURL,
      viewport: { width: 1280, height: 800 },
      javaScriptEnabled: false,
    });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator(".site-header__nav a")).toHaveCount(5);
    expect(await marked(page)).toEqual([]);
    await context.close();
  });
});

test("contrast holds in every state the floor spec skips", async ({ page }, info) => {
  test.setTimeout(180_000);
  const phone = isPhone(info);
  await page.emulateMedia(REDUCED);
  await ready(page);
  await page.addStyleTag({
    content: "*,*::before,*::after{transition:none !important;animation:none !important}",
  });
  await page.waitForFunction(() => document.querySelector('astro-island[component-url*="MobileMenu"][ssr]') === null);

  const rows: StateRow[] = [];
  const measure = async (target: Locator, who: string, state: string, edge: boolean, ring: boolean) => {
    await target.evaluate(
      (el, flags) => {
        const w = window as unknown as Record<string, unknown>;
        w["__target"] = el;
        w["__edge"] = flags.edge;
        w["__ring"] = flags.ring;
      },
      { edge, ring },
    );
    const found = await page.evaluate<Omit<StateRow, "state">[]>(MEASURE);
    for (const f of found) rows.push({ ...f, who: `${who} | ${f.who}`, state });
  };

  const check = async (
    target: Locator,
    who: string,
    opts: { edge?: boolean; hover?: boolean; keepScroll?: boolean },
  ) => {
    if (!opts.keepScroll) await target.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await page.mouse.move(1, 1);
    await measure(target, who, "rest", opts.edge ?? false, false);
    if (opts.hover && !phone) {
      const b = (await target.boundingBox())!;
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
      await measure(target, who, "hover", opts.edge ?? false, false);
      await page.mouse.move(1, 1);
    }
    await page.keyboard.press("Tab");
    await target.focus();
    await measure(target, who, "focus", opts.edge ?? false, true);
    await target.blur();
  };

  const each = async (selector: string, who: string, opts: { edge?: boolean; hover?: boolean; all?: boolean }) => {
    const loc = page.locator(selector);
    const n = await loc.count();
    let done = 0;
    for (let i = 0; i < n; i++) {
      const one = loc.nth(i);
      if (!(await one.isVisible())) continue;
      await check(one, `${who} #${i + 1}`, opts);
      done++;
      if (!opts.all) break;
    }
    return done;
  };

  const seen: Record<string, number> = {};
  for (const [name, selector, edge] of [
    ["btn-whatsapp", "main .btn-whatsapp, .wa-card", false],
    ["btn-line", ".btn-line", true],
    ["btn-primary", ".btn-primary", false],
    ["btn-pill", ".btn-pill", false],
    ["call-wide", ".call-wide", true],
  ] as const) {
    seen[name] = await each(selector, name, { edge, hover: true, all: true });
  }
  seen["link"] = await each(".link", "link", { hover: true, all: true });
  seen["nav"] = await each(".site-header__nav a", "header nav", { hover: true, all: true });
  seen["footer"] = await each(".footer__link", "footer link", { hover: true, all: true });
  seen["footer social"] = await each(".footer__social a", "footer social", { hover: true, all: true });
  if (phone) expect(seen["nav"], "the header nav is hidden on the phone").toBe(0);
  else expect(seen["nav"]).toBeGreaterThan(0);
  expect(seen["btn-whatsapp"]).toBeGreaterThan(0);
  expect(seen["btn-line"]).toBeGreaterThan(0);
  expect(seen["btn-primary"]).toBeGreaterThan(0);
  expect(seen["call-wide"]).toBeGreaterThan(0);
  expect(seen["link"]).toBeGreaterThan(0);
  expect(seen["footer"]).toBeGreaterThan(0);

  await page.locator("details").evaluateAll((all) => all.forEach((d) => ((d as HTMLDetailsElement).open = true)));
  const items = page.locator(".faq__item");
  const count = await items.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    const item = items.nth(i);
    await item.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await measure(item, `faq item ${i + 1} open`, "open", false, false);
    await check(item.locator("summary"), `faq summary ${i + 1}`, { hover: true, keepScroll: true });
  }
  await measure(page.locator(".faq__help"), "faq help card", "rest", false, false);

  if (phone) {
    const dock = page.locator("#mobile-booking-bar");
    await page.evaluate(() => window.scrollTo({ top: 1400, behavior: "instant" }));
    await expect(dock).toHaveAttribute("data-state", "shown");
    await measure(dock, "docked bar", "rest", false, false);
    await check(page.locator(".mbb__cta"), "dock whatsapp", { keepScroll: true });
    await check(page.locator(".mbb__call"), "dock call", { keepScroll: true });

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.getByRole("button", { name: "Deschide meniul" }).click();
    const drawer = page.getByRole("dialog");
    await expect(drawer).toBeVisible();
    await measure(drawer, "phone menu", "open", false, false);
    const links = drawer.locator("a");
    for (let i = 0; i < (await links.count()); i++) {
      await check(links.nth(i), `menu link ${i + 1}`, { keepScroll: true, edge: false });
    }
    await check(page.getByRole("button", { name: "Închide meniul" }), "menu close", { keepScroll: true });
  }

  const label = info.project.name;
  const lowest = (kind: StateRow["kind"]) => rows.filter((r) => r.kind === kind).sort((a, b) => a.ratio - b.ratio)[0];
  for (const kind of ["text", "icon", "edge", "ring"] as const) {
    const r = lowest(kind);
    console.log(
      `${label} states: lowest ${kind} ${r ? `${r.ratio.toFixed(2)}:1 (${r.state}, ${r.who})` : "none measured"}`,
    );
  }
  if (process.env["CONTRAST_ROWS"]) {
    console.log(`${label} rows ${JSON.stringify(rows)}`);
  }
  expect(rows.filter((r) => r.kind === "ring").length, "focus rings were measured").toBeGreaterThan(0);
  expect(rows.filter((r) => r.kind === "edge").length, "control edges were measured").toBeGreaterThan(0);
  const failures = rows
    .filter((r) => r.ratio < r.need)
    .map((r) => `${r.kind} ${r.state} ${r.who}: ${r.ratio.toFixed(2)} < ${r.need}`);
  expect(failures).toEqual([]);
});

test("shots: every screen once per width", async ({ browser, baseURL }) => {
  const dir = process.env["SHOTS_DIR"];
  test.skip(!dir, "set SHOTS_DIR to take the screenshots");
  test.setTimeout(240_000);
  mkdirSync(dir!, { recursive: true });
  for (const [width, height] of [
    [1280, 800],
    [390, 844],
    [360, 800],
  ] as const) {
    const phone = width < 700;
    const context = await browser.newContext({
      baseURL,
      viewport: { width, height },
      hasTouch: phone,
      isMobile: phone,
      ...REDUCED,
    });
    const page = await context.newPage();
    for (const [name, path] of [
      ["home", "/"],
      ["confidentialitate", "/confidentialitate/"],
      ["cookie-uri", "/cookie-uri/"],
      ["termeni", "/termeni/"],
    ] as const) {
      await ready(page, path);
      await page.screenshot({ path: join(dir!, `${name}-light-${width}.png`), fullPage: true });
      if (name === "home") await page.screenshot({ path: join(dir!, `${name}-first-light-${width}.png`) });
    }
    if (phone) {
      await ready(page);
      await page.waitForFunction(
        () => document.querySelector('astro-island[component-url*="MobileMenu"][ssr]') === null,
      );
      await page.getByRole("button", { name: "Deschide meniul" }).click();
      await page.waitForTimeout(500);
      await page.screenshot({ path: join(dir!, `drawer-light-${width}.png`) });
    }
    await context.close();
  }
});

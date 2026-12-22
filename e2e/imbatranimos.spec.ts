import { expect, test, type Page } from "@playwright/test";
import { isPhone, siteOf } from "./floor.js";

test.beforeEach(({ browserName: _browser }, info) => {
  test.skip(siteOf(info) !== "imbatranimos", "imbatranimos's own spec");
});

const still = (page: Page) => page.getByRole("img", { name: /^The ImbatranimOS desktop/ });
const film = (page: Page) => page.locator("video");
const pause = (page: Page) => page.getByRole("button", { name: "Pause the recording" });
const isPaused = (page: Page) => film(page).evaluate((v: HTMLVideoElement) => v.paused);

function requestsOf(page: Page) {
  const urls: string[] = [];
  page.on("request", (request) => urls.push(request.url()));
  return urls;
}

test("each in-page link lands on its section", async ({ page }) => {
  await page.goto("/");
  const links = page.locator('a[href^="#"]:visible');
  const count = await links.count();
  expect(count).toBeGreaterThan(2);
  for (let i = 0; i < count; i++) {
    const link = links.nth(i);
    const hash = (await link.getAttribute("href")) ?? "";
    await link.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(new RegExp(`${hash}$`));
    await expect(page.locator(hash), `${hash} is on screen`).toBeInViewport();
  }
});

test("each copy button copies exactly the text shown", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const boxes = page.locator("div:has(> pre):has(> button)");
  const count = await boxes.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    const box = boxes.nth(i);
    const shown = await box.locator("pre").innerText();
    expect(shown.split("\n")).toHaveLength(3);
    await box.getByRole("button").click();
    await expect(box.getByRole("button")).toHaveText("Copied");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(shown);
  }
});

test("the commands and their button stay on the screen", async ({ page }) => {
  await page.goto("/");
  const width = page.viewportSize()?.width ?? 0;
  for (const part of [page.locator("pre"), page.getByRole("button", { name: "Copy the three lines" })]) {
    const box = await part.boundingBox();
    expect(box && box.x + box.width).toBeLessThanOrEqual(width);
  }
});

test("the name stays on one line at every width", async ({ page }, info) => {
  test.skip(isPhone(info), "the desktop project resizes the window");
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 390, 768, 961, 1024, 1280, 1440, 1920, 2560]) {
    await page.setViewportSize({ width, height: 800 });
    const lines = await page.locator("h1").evaluate((h1) => {
      const range = document.createRange();
      range.selectNodeContents(h1);
      return range.getClientRects().length;
    });
    expect(lines, `${width} px`).toBe(1);
  }
});

test("the recording plays over its still, and Pause stops and restarts it", async ({ page }) => {
  await page.goto("/");
  await expect(film(page)).toHaveCSS("opacity", "1");
  expect(await isPaused(page)).toBe(false);
  await pause(page).click();
  await expect(pause(page)).toHaveAttribute("aria-pressed", "true");
  expect(await isPaused(page)).toBe(true);
  await pause(page).click();
  await expect(pause(page)).toHaveAttribute("aria-pressed", "false");
  expect(await isPaused(page)).toBe(false);
});

test("no request leaves the origin", async ({ page }) => {
  const urls = requestsOf(page);
  await page.goto("/");
  await expect(film(page)).toHaveCSS("opacity", "1");
  for (const image of await page.locator("img").all()) await image.scrollIntoViewIfNeeded();
  await page.waitForLoadState("networkidle");
  const { origin } = new URL(page.url());
  expect(urls.length).toBeGreaterThan(0);
  expect(urls.filter((url) => !url.startsWith("data:") && new URL(url).origin !== origin)).toEqual([]);
});

test.describe("under reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("the recording never loads and its still shows", async ({ page }) => {
    const urls = requestsOf(page);
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    expect(urls.filter((url) => url.endsWith(".mp4"))).toEqual([]);
    await expect(film(page)).toHaveCount(0);
    await expect(pause(page)).toBeHidden();
    await expect(still(page)).toBeVisible();
    expect(await still(page).evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  });
});

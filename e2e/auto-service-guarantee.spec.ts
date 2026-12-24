import { expect, test } from "@playwright/test";
import { pagesOf, siteOf } from "./floor.js";

test.beforeEach(({ browserName: _browser }, info) => {
  test.skip(siteOf(info) !== "auto-service", "the guarantee is auto-service's");
});

// The workshop gives 12 months on labour and at least 2 years on parts, so "12 luni" never stands for both.
test("every 12 luni on the site is for labour, and the pages that state it give both", async ({ page }) => {
  const paths = await pagesOf(page);
  expect(paths).toEqual(expect.arrayContaining(["/", "/servicii/"]));
  for (const path of paths) {
    await page.goto(path);
    const text = (await page.locator("body").textContent())!.replace(/\s+/g, " ");
    expect(text.match(/12 luni(?! la manoperă)/g), `${path}: a bare "12 luni"`).toBeNull();
    if (path === "/" || path === "/servicii/") {
      expect(text, path).toContain("12 luni la manoperă");
      expect(text, path).toContain("minim 2 ani la piese");
    }
  }
});

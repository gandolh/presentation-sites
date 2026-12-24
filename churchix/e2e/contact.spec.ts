import { expect, test, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { open } from "./floor.js";

const site = JSON.parse(
  readFileSync(
    join(import.meta.dirname, "..", "apps", "parohia-harlesti-bacau", "src", "content", "site.json"),
    "utf8",
  ),
)[0] as { contact: { email?: string } };

const note =
  "Trimiterea mesajelor nu este încă disponibilă pe acest site. Cererile de rugăciune se primesc la biserică.";

const googleHosts = /^https?:\/\/([^/]+\.)?(google\.com|gstatic\.com|googleapis\.com)\//;
const embed = /^https:\/\/www\.google\.com\/maps\?.*output=embed/;
const first = "Harta Google nu se încarcă automat, ca să vă protejăm confidențialitatea.";
const second =
  "Dacă apăsați „Încarcă harta”, Google primește adresa dumneavoastră IP și poate salva cookie-uri în browser.";
const place = "https://www.google.com/maps/search/?api=1&query=H%C3%A2rle%C8%99ti%20Filipe%C8%99ti%20Bac%C4%83u";

/** Lists every address asked outside the site, and answers Google's with a page of our own. */
async function watchOutside(page: Page, baseURL: string | undefined): Promise<string[]> {
  const origin = new URL(baseURL ?? "").origin;
  const asked: string[] = [];
  page.context().on("request", (request) => {
    const url = new URL(request.url());
    if (/^https?:$/.test(url.protocol) && url.origin !== origin) asked.push(request.url());
  });
  await page
    .context()
    .route(googleHosts, (route) =>
      route.fulfill({ contentType: "text/html", body: "<!doctype html><title>Stand-in</title><p>Stand-in" }),
    );
  return asked;
}

test.describe("Contact's map", () => {
  const loadButton = (page: Page) => page.getByRole("button", { name: "Încarcă harta" });
  const link = (page: Page) => page.getByRole("link", { name: "Deschide în Google Maps" });
  const island = (page: Page) => page.locator('astro-island[component-url*="MapConsent"]');

  test("nothing is asked before a click", async ({ page, baseURL }) => {
    const asked = await watchOutside(page, baseURL);
    await open(page, "/contact");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(1000);
    expect(asked).toEqual([]);
    await expect(loadButton(page)).toBeVisible();
    await expect(link(page)).toBeVisible();
    await expect(link(page)).toHaveAttribute("href", place);
    await expect(page.locator("iframe")).toHaveCount(0);
  });

  test("the button loads the map in the same box and takes the focus there", async ({ page, baseURL }) => {
    const asked = await watchOutside(page, baseURL);
    await open(page, "/contact");
    const ready = async () => {
      await island(page).locator("button").scrollIntoViewIfNeeded();
      await expect(island(page)).not.toHaveAttribute("ssr", /.*/);
    };
    await ready();
    const card = island(page).locator("..");
    const before = await card.boundingBox();
    await loadButton(page).focus();
    await page.keyboard.press("Enter");
    const map = page.locator("iframe");
    await expect(map).toBeVisible();
    await expect(map).toBeFocused();
    await expect(map).toHaveAttribute("title", /^Hartă: ./);
    await expect.poll(() => asked.filter((url) => embed.test(url))).toHaveLength(1);
    await expect(loadButton(page)).toBeHidden();
    expect((await card.boundingBox())?.height).toBe(before?.height);

    await page.reload();
    await ready();
    await expect(loadButton(page)).toBeVisible();
    await expect(map).toHaveCount(0);
  });

  test.describe("without JavaScript", () => {
    test.use({ javaScriptEnabled: false });

    test("the link stays, and the button and its sentence are hidden", async ({ page, baseURL }) => {
      const asked = await watchOutside(page, baseURL);
      await open(page, "/contact");
      await expect(page.getByText(first)).toBeVisible();
      await expect(link(page)).toBeVisible();
      await expect(page.getByText("Dacă apăsați")).toBeHidden();
      await expect(page.locator("button", { hasText: "Încarcă harta" })).toBeHidden();
      await expect(page.locator("main p", { hasText: first })).toHaveText(`${first} ${second}`);
      expect(asked).toEqual([]);
    });
  });
});

test.describe("Contact", () => {
  test("no form without an address reaches the page", async ({ page }) => {
    await open(page, "/contact");
    const actions = await page
      .locator("main form")
      .evaluateAll((forms) => forms.map((f) => f.getAttribute("action") ?? ""));
    expect(actions.filter((a) => !a.startsWith("mailto:"))).toEqual([]);
    expect(actions).toHaveLength(site.contact.email ? 1 : 0);
    if (!site.contact.email) await expect(page.getByRole("note")).toHaveText(note);
  });
});

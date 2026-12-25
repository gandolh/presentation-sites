import { expect, test, type Page } from "@playwright/test";
import { open } from "./floor.js";

/** Lists every mail address the page asks the browser to open. The headless browser opens none. */
async function watchMail(page: Page): Promise<string[]> {
  const asked: string[] = [];
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Page.enable");
  cdp.on("Page.frameRequestedNavigation", ({ url }) => {
    if (url.startsWith("mailto:")) asked.push(url);
  });
  return asked;
}

const plain = (page: Page) => page.getByText(/^Scrieți-ne la/);
const sent = (page: Page) => page.getByText("Dacă aplicația de email s-a deschis");

async function fillAndSend(page: Page) {
  await page.getByLabel("Nume și prenume").fill("Ștefan Brândușă & Ana");
  await page.getByLabel("Adresă de email").fill("ana@exemplu.test");
  await page.getByLabel("Mesajul dvs.").fill("Pentru sănătate.\nMulțumesc!");
  await expect(sent(page)).toBeHidden();
  await page.getByRole("button", { name: "Trimite mesajul" }).click();
  await expect(sent(page)).toBeVisible();
  await expect(sent(page)).toBeFocused();
}

const mail =
  "mailto:parohia@exemplu.test?subject=Cerere%20de%20rug%C4%83ciune" +
  "&body=Nume%3A%20%C8%98tefan%20Br%C3%A2ndu%C8%99%C4%83%20%26%20Ana%0D%0AEmail%3A%20ana%40exemplu.test" +
  "%0D%0A%0D%0APentru%20s%C4%83n%C4%83tate.%0D%0AMul%C8%9Bumesc!";

test.describe("the prayer form, with an address set", () => {
  test("stands in place of the note and asks for a mail with every part in it", async ({ page }) => {
    const asked = await watchMail(page);
    await open(page, "/contact");
    await expect(page.locator("main form")).toBeVisible();
    await expect(page.getByRole("note")).toHaveCount(0);
    await expect(plain(page)).toBeHidden();
    await expect(page.getByText("Adresa parohiei, harta și un formular")).toBeVisible();
    await fillAndSend(page);
    expect(asked).toEqual([mail]);
  });

  test("asks for one mail after a visit from the home page through the menu", async ({ page }) => {
    const asked = await watchMail(page);
    await open(page, "/");
    await page.evaluate(() => Object.assign(window, { stillTheFirstPage: true }));
    await page.getByRole("button", { name: "Deschide meniul" }).click();
    await page.getByRole("dialog", { name: "Meniu" }).getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL("/contact");
    await expect(page.getByRole("heading", { level: 1, name: "Contact" })).toBeVisible();
    expect(await page.evaluate(() => "stillTheFirstPage" in window)).toBe(true);
    await fillAndSend(page);
    expect(asked).toEqual([mail]);
  });

  test.describe("without JavaScript", () => {
    test.use({ javaScriptEnabled: false });

    test("gives way to the parish's address", async ({ page }) => {
      await open(page, "/contact");
      await expect(page.locator("main form")).toBeHidden();
      await expect(page.getByText("Trimite mesajul")).toHaveCount(2);
      await expect(page.getByText("Trimite mesajul").filter({ visible: true })).toHaveCount(0);
      await expect(plain(page)).toBeVisible();
      await expect(plain(page)).toHaveText("Scrieți-ne la parohia@exemplu.test.");
      const links = plain(page).locator("..").getByRole("link");
      await expect(links).toHaveCount(1);
      await expect(links).toHaveAttribute("href", "mailto:parohia@exemplu.test");
      await expect(page.getByText("Adresa parohiei și harta.")).toBeVisible();
      await expect(page.getByText("un formular")).toBeHidden();
    });
  });
});

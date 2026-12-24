import { expect, test } from "@playwright/test";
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

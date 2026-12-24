import { expect, test } from "@playwright/test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { open } from "./floor.js";

const dir = join(import.meta.dirname, "..", "apps", "parohia-harlesti-bacau", "src", "content", "campaigns");
const campaigns = readdirSync(dir)
  .filter((name) => name.endsWith(".md"))
  .map((name) => {
    const text = readFileSync(join(dir, name), "utf8");
    const title = /^title:\s*"?(.*?)"?\s*$/m.exec(text)?.[1];
    if (!title) throw new Error(`${name}: no title`);
    // A demonstration sum must never be shown, whatever its status says.
    const hidden = /^status:\s*"?archived"?\s*$/m.test(text) || text.includes("pentru demonstrație");
    return { title, hidden };
  });

test.describe("Campanie", () => {
  test("the giving page shows no archived or demonstration campaign", async ({ page }) => {
    await open(page, "/donatii");
    const main = page.locator("main");
    await expect(main.getByRole("heading").first()).toBeVisible();
    const text = await main.textContent();
    for (const { title, hidden } of campaigns) {
      if (hidden) expect(text).not.toContain(title);
    }
    if (campaigns.every((c) => c.hidden)) await expect(page.getByRole("progressbar")).toHaveCount(0);
  });
});

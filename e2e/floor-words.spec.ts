import { expect, test } from "@playwright/test";
import { pagesOf } from "./floor.js";

test("no inline link or emphasis is glued to the words beside it", async ({ page }) => {
  for (const path of await pagesOf(page)) {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const glued = await page.evaluate(() => {
      const before = /[\p{L}\p{N}.,:;!?)\]”%…·]$/u;
      const after = /^[\p{L}\p{N}]/u;
      const beside = (el: Element, side: "previousSibling" | "nextSibling") => {
        for (let n = el[side]; n; n = n[side]) {
          if (n instanceof Comment) continue;
          if (n instanceof Element && getComputedStyle(n).display !== "inline") return "";
          if (n.textContent) return n.textContent;
        }
        return "";
      };
      const found: string[] = [];
      for (const el of document.querySelectorAll("a, strong, b, em, code")) {
        const text = el.textContent ?? "";
        const own = getComputedStyle(el);
        const parent = el.parentElement;
        if (!text || !parent || !own.display.startsWith("inline")) continue;
        if (/flex|grid/.test(getComputedStyle(parent).display)) continue;
        const left = beside(el, "previousSibling");
        const right = beside(el, "nextSibling");
        const spaced = (margin: string, padding: string) => parseFloat(margin) > 0 || parseFloat(padding) > 0;
        if (before.test(left) && after.test(text) && !spaced(own.marginLeft, own.paddingLeft))
          found.push(`${left.slice(-20)}|${text.slice(0, 20)}`);
        // A letter at the end of the element must not run into the next word. A closing mark after it is punctuation.
        if (before.test(text) && after.test(right) && !spaced(own.marginRight, own.paddingRight))
          found.push(`${text.slice(-20)}|${right.slice(0, 20)}`);
      }
      // Both elements at a boundary report it.
      return [...new Set(found)];
    });
    expect.soft(glued, `${path} has glued words`).toEqual([]);
  }
});

// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import CopyIban from "./CopyIban.tsx";

const IBAN = "RO49 AAAA 1B31 0075 9384 0000";

let root: ReturnType<typeof createRoot>;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  // As on the page: the number is written beside the button, in the same card.
  document.body.innerHTML = `<div><p>Cont curent</p><p>${IBAN}</p><div id="mount"></div></div>`;
  root = createRoot(document.querySelector("#mount")!);
  act(() => root.render(<CopyIban iban={IBAN} />));
});

afterEach(() => {
  act(() => root.unmount());
  window.getSelection()?.removeAllRanges();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

async function press(newWay: "works" | "refused", oldWay: boolean): Promise<string> {
  const write = vi.spyOn(navigator.clipboard, "writeText");
  if (newWay === "works") write.mockResolvedValue();
  else write.mockRejectedValue(new Error("refused"));
  document.execCommand = () => oldWay;
  const button = document.querySelector("button")!;
  await act(async () => button.click());
  return button.textContent;
}

test("says copied when the clipboard takes the number", async () => {
  expect(await press("works", false)).toBe("Copiat!");
});

test("says copied when only the old way works", async () => {
  expect(await press("refused", true)).toBe("Copiat!");
});

test("when neither way works, selects the number on the page and says so", async () => {
  expect(await press("refused", false)).toBe("Selectat. Copiază-l de aici.");
  expect(window.getSelection()?.toString()).toBe(IBAN);
});

// @vitest-environment happy-dom
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";

import MapConsent from "./MapConsent.tsx";

const html = renderToStaticMarkup(
  <MapConsent src="https://maps.invalid/embed" href="https://maps.invalid/place" title="Hartă: Parohia de probă" />,
);
const page = new DOMParser().parseFromString(html, "text/html");

test("says what a click gives Google, before anything is loaded", () => {
  expect(page.querySelector("p")?.textContent).toBe(
    "Harta Google nu se încarcă automat, ca să vă protejăm confidențialitatea. " +
      "Dacă apăsați „Încarcă harta”, Google primește adresa dumneavoastră IP și poate salva cookie-uri în browser.",
  );
  expect(page.querySelector("button")?.textContent).toBe("Încarcă harta");
  expect(page.querySelector("button")?.getAttribute("type")).toBe("button");
  expect(page.querySelector("iframe")).toBeNull();
  expect(html).not.toContain("https://maps.invalid/embed");
});

test("links to the place in a new tab that gets no hold on this one", () => {
  const link = page.querySelector("a");
  expect(link?.textContent).toBe("Deschide în Google Maps");
  expect(link?.getAttribute("href")).toBe("https://maps.invalid/place");
  expect(link?.getAttribute("target")).toBe("_blank");
  expect(link?.getAttribute("rel")).toBe("noopener noreferrer");
});

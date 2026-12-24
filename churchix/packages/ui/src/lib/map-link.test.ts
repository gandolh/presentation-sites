import { expect, test } from "vitest";

import { mapLink } from "./map-link.ts";

test("opens the place the embedded map shows", () => {
  expect(mapLink("https://www.google.com/maps?q=S%C3%A2n%20Test&output=embed", "Strada 1, Testeni")).toBe(
    "https://www.google.com/maps/search/?api=1&query=S%C3%A2n%20Test",
  );
});

test.each(["https://www.google.com/maps/embed?pb=1", "https://www.google.com/maps?q=&output=embed"])(
  "opens the address when %s names no place",
  (embed) => {
    expect(mapLink(embed, "Strada 1, Testeni & Co")).toBe(
      "https://www.google.com/maps/search/?api=1&query=Strada%201%2C%20Testeni%20%26%20Co",
    );
  },
);

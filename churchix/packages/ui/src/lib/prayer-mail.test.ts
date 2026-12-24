import { expect, test } from "vitest";

import { prayerMailto } from "./prayer-mail.ts";

const subject = "Cerere%20de%20rug%C4%83ciune";

test("the subject and the body hold the name, the email and the message", () => {
  const address = prayerMailto("parohia@example.test", { name: "Ion", email: "ion@example.test", message: "Salut" });
  expect(address).toBe(
    `mailto:parohia@example.test?subject=${subject}&body=Nume%3A%20Ion%0D%0AEmail%3A%20ion%40example.test%0D%0A%0D%0ASalut`,
  );
});

test("Romanian letters, &, ? and a line break stay part of the body", () => {
  const address = prayerMailto("parohia@example.test", {
    name: "Ană & Ștefan",
    email: "",
    message: "Sănătate, îți?\nMulțumesc & Doamne ajută",
  });
  expect(address).toBe(
    `mailto:parohia@example.test?subject=${subject}&body=` +
      "Nume%3A%20An%C4%83%20%26%20%C8%98tefan%0D%0A%0D%0A" +
      "S%C4%83n%C4%83tate%2C%20%C3%AE%C8%9Bi%3F%0D%0AMul%C8%9Bumesc%20%26%20Doamne%20ajut%C4%83",
  );
});

test("a line break the browser already wrote as CR LF is not doubled", () => {
  const address = prayerMailto("parohia@example.test", { name: "Ion", email: "", message: "a\r\nb" });
  expect(address.endsWith("%0D%0Aa%0D%0Ab")).toBe(true);
});

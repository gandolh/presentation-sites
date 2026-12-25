import { defineConfig } from "@playwright/test";

const port = 4731;
const baseURL = `http://localhost:${port}`;
const addressPort = 4732;
const addressURL = `http://localhost:${addressPort}`;
const withAddress = "**/prayer-form.spec.ts";

const serve = (port: number, options = "") =>
  `npx astro dev --root ../apps/parohia-harlesti-bacau --port ${port} --host 127.0.0.1 --ignore-lock${options}`;

export default defineConfig({
  testDir: ".",
  workers: 1,
  reporter: "list",
  use: { baseURL, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
  projects: [
    { name: "churchix", testIgnore: withAddress, metadata: { device: "phone" } },
    {
      name: "churchix-desktop",
      testIgnore: withAddress,
      metadata: { device: "desktop" },
      use: { viewport: { width: 1280, height: 800 }, hasTouch: false, isMobile: false },
    },
    {
      name: "churchix-with-address",
      testMatch: withAddress,
      metadata: { device: "phone" },
      use: { baseURL: addressURL },
    },
  ],
  webServer: [
    { command: serve(port), url: baseURL, reuseExistingServer: false, timeout: 120_000 },
    {
      command: serve(addressPort, " --config ../../e2e/astro.with-address.config.mjs"),
      url: addressURL,
      reuseExistingServer: false,
      timeout: 120_000,
    },
  ],
});

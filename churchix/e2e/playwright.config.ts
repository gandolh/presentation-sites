import { defineConfig } from "@playwright/test";

const port = 4731;
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: ".",
  workers: 1,
  reporter: "list",
  use: { baseURL, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
  projects: [
    { name: "churchix", metadata: { device: "phone" } },
    {
      name: "churchix-desktop",
      metadata: { device: "desktop" },
      use: { viewport: { width: 1280, height: 800 }, hasTouch: false, isMobile: false },
    },
  ],
  webServer: {
    command: `npx astro dev --root ../apps/parohia-harlesti-bacau --port ${port} --host 127.0.0.1 --ignore-lock`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});

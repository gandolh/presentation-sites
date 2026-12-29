import { defineConfig } from "@playwright/test";

const sites: { name: string; port: number; testIgnore?: string; timeout?: number }[] = [
  { name: "auto-service", port: 4701 },
  { name: "saloon", port: 4702 },
  { name: "subcort", port: 4703 },
  { name: "tractari", port: 4704 },
  { name: "tavi", port: 4705, timeout: 120_000 },
  { name: "imbatranimos", port: 4706, testIgnore: "**/mobile-menu.spec.ts" },
];
const wanted = process.env.SITES?.split(",") ?? sites.map((s) => s.name);
const chosen = sites.filter((s) => wanted.includes(s.name));

export default defineConfig({
  testDir: ".",
  workers: 1,
  reporter: "list",
  use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
  projects: chosen.flatMap(({ name, port, testIgnore = [], timeout }) => {
    const baseURL = `http://localhost:${port}`;
    return [
      { name, testIgnore, timeout, metadata: { site: name, device: "phone" }, use: { baseURL } },
      {
        name: `${name}-desktop`,
        testIgnore,
        timeout,
        metadata: { site: name, device: "desktop" },
        use: { baseURL, viewport: { width: 1280, height: 800 }, hasTouch: false, isMobile: false },
      },
    ];
  }),
  webServer: chosen.map(({ name, port }) => ({
    command: `npx astro dev --root ../sites/${name} --port ${port} --host 127.0.0.1 --ignore-lock`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
    timeout: 120_000,
  })),
});

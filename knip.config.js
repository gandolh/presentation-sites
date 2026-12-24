import preset from "./vendor/house-style/knip.json" with { type: "json" };

export default {
  ...preset,
  ignore: [
    ...preset.ignore,
    "churchix/**",
    "sites/saloon/marketing/bots/**",
    "sites/*/docs-site/**",
    "sites/*/src/content/site.local.example.ts",
    "sites/auto-service/src/content/images.ts",
    "sites/subcort/src/content/images.ts",
    "sites/saloon/src/components/Testimonials.astro",
    "sites/saloon/src/content/testimonials.ts",
    "design/**",
  ],
  ignoreWorkspaces: ["sites/*/docs-site", "sites/design-study"],
  workspaces: {
    ".": { entry: ["scripts/*.{js,mjs,ts}", "e2e/playwright.config.ts"], ignoreDependencies: ["domutils"] },
    "sites/saloon": { ignoreDependencies: ["@iconify-json/ph"] },
    "packages/site-kit": { ignoreUnresolved: ["vite/client"] },
  },
};

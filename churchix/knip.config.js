import preset from "./vendor/house-style/knip.json" with { type: "json" };

export default {
  ...preset,
  ignoreWorkspaces: ["docs-site"],
  workspaces: {
    "apps/parohia-harlesti-bacau": { entry: ["src/styles/app.css"], ignoreDependencies: ["@churchix/config"] },
    ".": { entry: ["e2e/playwright.config.ts"], ignoreDependencies: ["domutils", "react"] },
    "packages/ui": { ignoreDependencies: ["zod"], ignoreUnresolved: ["vite/client"] },
  },
};

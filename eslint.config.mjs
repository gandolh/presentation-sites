import astro from "eslint-plugin-astro";
import { houseStyle } from "./vendor/house-style/eslint.config.js";

const root = import.meta.dirname;
const bots = "sites/saloon/marketing/bots";

const house = houseStyle({
  root,
  web: [
    "sites/auto-service/src",
    "sites/saloon/src",
    "sites/subcort/src",
    "sites/tractari/src",
    "sites/tavi/src",
    "sites/imbatranimos/src",
  ],
  scripts: ["scripts", "sites/*/scripts"],
  defaultExports: ["sites/*/src/components/**/*.tsx"],
  console: [`${bots}/src/core/logger.ts`, `${bots}/src/server.ts`],
  vitest: false,
  untyped: ["**/*.astro/*.ts"],
  ignores: ["churchix/**", "sites/*/docs-site/**", "sites/design-study/**", "**/.astro/**", "design/**"],
});

const block = (name) => house.find((config) => config.name === name);
const shapes = block("house-style/base");
const typed = block("house-style/typed");

export default [
  ...house,
  // eslint-plugin-astro's parser and rules for .astro files and the <script> blocks inside them.
  ...astro.configs["flat/recommended"],
  {
    name: "presentation-sites/astro",
    files: ["**/*.astro"],
    plugins: shapes.plugins,
    languageOptions: { parserOptions: { project: true } },
    rules: { ...shapes.rules, ...typed.rules },
  },
  {
    name: "presentation-sites/unchecked-index-off",
    files: ["sites/subcort/**", "sites/tractari/**"],
    rules: { "@typescript-eslint/no-unnecessary-type-assertion": "off" },
  },
  {
    name: "presentation-sites/bots-process-env-warns",
    files: [`${bots}/src/bots/responses/replies.ts`],
    rules: { "n/no-process-env": "warn" },
  },
];

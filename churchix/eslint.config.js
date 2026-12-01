import astro from "eslint-plugin-astro";
import { houseStyle } from "./vendor/house-style/eslint.config.js";

const root = import.meta.dirname;

const house = houseStyle({
  root,
  web: ["apps/parohia-harlesti-bacau/src", "packages/ui/src"],
  scripts: ["packages/*/scripts", "scripts"],
  defaultExports: ["packages/ui/src/islands/*.tsx"],
  untyped: ["**/*.astro/*.ts"],
  ignores: ["docs-site/**", "docs/**", "**/.astro/**"],
});

const block = (name) => house.find((config) => config.name === name);
const shapes = block("house-style/base");
const typed = block("house-style/typed");

export default [
  ...house,
  // eslint-plugin-astro's parser and rules for .astro files and the <script> blocks inside them.
  ...astro.configs["flat/recommended"],
  {
    name: "churchix/astro",
    files: ["**/*.astro"],
    plugins: shapes.plugins,
    languageOptions: { parserOptions: { project: true } },
    rules: { ...shapes.rules, ...typed.rules },
  },
];

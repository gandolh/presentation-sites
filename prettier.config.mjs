import house from "./vendor/house-style/prettier.config.js";

export default {
  ...house,
  plugins: ["prettier-plugin-astro"],
  overrides: [{ files: "*.astro", options: { parser: "astro" } }],
};

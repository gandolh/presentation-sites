// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: process.env.PUBLIC_BASE ?? "/",
  site: process.env.PUBLIC_SITE ?? "https://example.com",
  devToolbar: { enabled: false },

  vite: {
    plugins: [tailwindcss()],
    ssr: { noExternal: ["@sites/kit"] },
  },
});

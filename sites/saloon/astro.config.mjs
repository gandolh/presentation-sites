// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import icon from "astro-icon";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: process.env.PUBLIC_BASE ?? "/",
  site: process.env.PUBLIC_SITE ?? "https://gandolh.ro",
  integrations: [react(), icon()],

  vite: {
    plugins: [tailwindcss()],
    ssr: { noExternal: ["@sites/kit"] },
  },
});

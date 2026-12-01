// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: process.env.PUBLIC_BASE ?? "/",
  site: process.env.PUBLIC_SITE ?? "https://example.com",
  integrations: [react()],
  devToolbar: { enabled: false },

  vite: {
    plugins: [tailwindcss()],
    ssr: { noExternal: ["@sites/kit"] },
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [{ name: "three", test: /node_modules[\\/]three[\\/]/, maxSize: 500_000 }],
          },
        },
      },
    },
  },
});

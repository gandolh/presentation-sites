// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";

export default defineConfig({
  base: process.env.PUBLIC_BASE ?? "/",
  integrations: [react()],

  build: { format: "directory" },

  vite: {
    ssr: { noExternal: ["@sites/kit"] },
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [{ name: "three", test: /node_modules[\\/](three|@react-three)[\\/]/, maxSize: 500_000 }],
          },
        },
      },
    },
  },
});

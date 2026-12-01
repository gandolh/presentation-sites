import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

const base = process.env.BASE_PATH || undefined;

export default defineConfig({
  site: "https://parohia-harlesti.ro",
  base,
  integrations: [
    react(),
    {
      name: "churchix-global-styles",
      hooks: {
        "astro:config:setup": ({ injectScript }) => {
          injectScript("page-ssr", `import '/src/styles/app.css';`);
        },
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

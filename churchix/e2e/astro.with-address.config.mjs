import { fileURLToPath } from "node:url";
import app from "../apps/parohia-harlesti-bacau/astro.config.mjs";

/** The parish's site with an email address, for the tests of the prayer form. Its content file has none today. */
const address = "parohia@exemplu.test";
const site = fileURLToPath(new URL("../apps/parohia-harlesti-bacau/src/lib/site.ts", import.meta.url));

export default {
  ...app,
  vite: {
    ...app.vite,
    // The other test server runs over the same app and has the default one.
    cacheDir: "node_modules/.vite-with-address",
    plugins: [
      ...(app.vite?.plugins ?? []),
      {
        name: "parish-with-address",
        enforce: "pre",
        transform(_code, id) {
          if (id !== site) return null;
          return `
            import { getSite as read } from "./site.ts?content";
            export async function getSite() {
              const site = await read();
              return { ...site, contact: { ...site.contact, email: ${JSON.stringify(address)} } };
            }
          `;
        },
      },
    ],
  },
};

import { getEntry } from "astro:content";

export async function getSite() {
  const entry = await getEntry("site", "config");
  if (!entry) throw new Error('The "site" collection has no "config" entry.');
  return entry.data;
}

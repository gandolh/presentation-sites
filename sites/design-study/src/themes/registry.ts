import type { ThemeMeta } from "./types";

const metas = import.meta.glob<{ meta: ThemeMeta }>("./*/meta.ts");

export async function allThemeMeta(): Promise<ThemeMeta[]> {
  const loaded = await Promise.all(Object.values(metas).map((load) => load()));
  return loaded.map((m) => m.meta);
}

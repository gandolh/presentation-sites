import type { StyleSlug } from "../content/styles";

export type ThemeMeta = {
  slug: StyleSlug;
  swatch: { bg: string; fg: string; accent: string };
  themeColor: string;
  scheme: "light" | "dark";
};

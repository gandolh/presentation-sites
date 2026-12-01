export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL;
  const clean = path.startsWith("/") ? path.slice(1) : path;
  return base.endsWith("/") ? `${base}${clean}` : `${base}/${clean}`;
}

export function absoluteUrl(path: string): string {
  const site = import.meta.env.SITE;
  if (!site) {
    throw new Error(
      `absoluteUrl("${path}"): this site has no \`site\` in astro.config.mjs, ` +
        "so there is no origin to build absolute URLs on. Add " +
        '`site: process.env.PUBLIC_SITE ?? "https://gandolh.ro"`.',
    );
  }
  return new URL(withBase(path), site).href;
}

export function pagePath(pathname: string): string {
  const base = import.meta.env.BASE_URL;
  const root = base.endsWith("/") ? base : `${base}/`;
  if (pathname === root.slice(0, -1)) return "/";
  return pathname.startsWith(root) ? `/${pathname.slice(root.length)}` : pathname;
}

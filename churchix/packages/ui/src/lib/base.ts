function baseUrl(): string {
  // import.meta.env.BASE_URL is injected by Vite/Astro at build time.
  const raw = (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? "/";
  let b = raw.startsWith("/") ? raw : `/${raw}`;
  if (!b.endsWith("/")) b += "/";
  return b;
}

function isExternal(href: string): boolean {
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("//") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#") ||
    href.startsWith("data:")
  );
}

export function withBase(href: string | undefined | null): string {
  if (!href) return baseUrl();
  if (isExternal(href) || !href.startsWith("/")) return href;
  const b = baseUrl();
  return b + href.slice(1);
}

export function stripBase(pathname: string): string {
  const b = baseUrl();
  if (b === "/") return pathname || "/";
  if (pathname === b || pathname === b.slice(0, -1)) return "/";
  if (pathname.startsWith(b)) return "/" + pathname.slice(b.length);
  return pathname || "/";
}

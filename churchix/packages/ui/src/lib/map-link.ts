/**
 * The link to the place an embedded Google map shows, or to `fallback` when the embed address names no place. The embed
 * address itself is no good as a link: some of them open only in a frame.
 */
export function mapLink(embedUrl: string, fallback: string): string {
  const place = new URL(embedUrl).searchParams.get("q") || fallback;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}

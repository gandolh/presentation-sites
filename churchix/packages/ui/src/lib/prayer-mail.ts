export interface PrayerRequest {
  name: string;
  email: string;
  message: string;
}

/**
 * The `mailto:` address that opens a prayer request in the visitor's mail app. A form's own GET submit replaces the
 * address's query with the field names, which mail programs ignore, so the address is built here.
 */
export function prayerMailto(to: string, { name, email, message }: PrayerRequest): string {
  const head = [`Nume: ${name}`, ...(email ? [`Email: ${email}`] : [])].join("\n");
  // RFC 6068 wants CR LF between the lines of a body.
  const body = `${head}\n\n${message}`.replace(/\r\n|\r|\n/g, "\r\n");
  return `mailto:${to}?subject=${encodeURIComponent("Cerere de rugăciune")}&body=${encodeURIComponent(body)}`;
}

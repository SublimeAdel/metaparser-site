/** prepend https:// when the user omits a scheme so "example.com" parses. */
export function withScheme(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return trimmed;
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function hostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** google renders the breadcrumb path with " › " separators. */
export function serpPath(url: string): string {
  try {
    const { hostname: host, pathname } = new URL(url);
    const segments = pathname.split("/").filter(Boolean);
    return [host.replace(/^www\./, ""), ...segments].join(" › ");
  } catch {
    return url;
  }
}

export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

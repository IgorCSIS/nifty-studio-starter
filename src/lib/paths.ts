/** Join the configured base path onto a site-relative URL. */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith("/")
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("tel:") || path.startsWith("mailto:") || path.startsWith("#")) {
    return path;
  }
  if (path.startsWith("/#")) {
    return `${base.replace(/\/$/, "")}/${path.slice(1)}`;
  }
  const clean = path.replace(/^\//, "");
  return `${base}${clean}`;
}

export function absoluteUrl(path: string, site: URL | undefined): string {
  const origin = site ?? new URL("https://example.pages.dev");
  return new URL(withBase(path), origin).href;
}

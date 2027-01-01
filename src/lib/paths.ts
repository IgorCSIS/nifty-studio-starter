/** Links and addresses, on whatever domain or subpath the site is built for. */

export type Page = "home" | "services" | "about" | "thanks";

/** Sections that exist on each page. Every other # link goes to the home page. */
const SECTIONS: Record<Page, string[]> = {
  home: ["#top", "#services", "#projects", "#reviews", "#process", "#estimate", "#quote", "#faq"],
  services: ["#top", "#services", "#projects", "#estimate", "#quote"],
  about: ["#top"],
  thanks: ["#top"],
};

export function withBase(path = ""): string {
  const base = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
  return `${base}${path.replace(/^\//, "")}`;
}

/** Turns "#quote", "/about/" or a full address into a link that works from this page. */
export function linkFrom(page: Page, href: string): string {
  if (/^(https?:|tel:|mailto:)/.test(href)) return href;
  if (href.startsWith("#")) return SECTIONS[page].includes(href) ? href : `${withBase()}${href}`;
  return withBase(href);
}

export function absolute(path: string, site: URL | undefined): string {
  return new URL(path, site).href;
}

/** A picture named in the brand file: a path in public/, or a photo from art/photos/. */
export function picture(name: string, width: 800 | 1600 = 800): string {
  return name.includes("/") ? withBase(name) : withBase(`made/photos/${name.replace(/\.\w+$/, "")}-${width}.webp`);
}

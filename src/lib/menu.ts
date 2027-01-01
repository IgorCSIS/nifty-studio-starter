import { brand } from "../data/brand";

/** Section links, without the ones whose section is turned off. */
export const menuLinks = brand.nav.filter((item) => (item.href !== "#reviews" || brand.reviews) && (item.href !== "/about/" || brand.about));

/** Whole pages, listed in the footer. */
export const pageLinks = [
  { label: "All services and prices", href: "/services/" },
  ...(brand.about ? [{ label: `About ${brand.business.shortName}`, href: "/about/" }] : []),
].filter((page) => !menuLinks.some((item) => item.href === page.href));

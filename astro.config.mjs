// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

/**
 * Static Astro config for Nifty Studio client sites.
 *
 * `site` and `base` read from the environment so the same repo can ship on
 * Cloudflare Pages, a custom domain, or a preview URL without editing code.
 * Trailing slashes stay on so every canonical URL matches the sitemap.
 */
export default defineConfig({
  site: process.env.SITE_URL ?? "https://example.pages.dev",
  base: process.env.BASE_PATH ?? "/",
  trailingSlash: "always",
  output: "static",
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) => !page.includes("/thanks"),
    }),
  ],
});

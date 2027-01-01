import type { APIRoute } from "astro";
import { absolute, withBase } from "../lib/paths";

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absolute(withBase("sitemap-index.xml"), site)}\n`);

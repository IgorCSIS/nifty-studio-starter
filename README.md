# Nifty Studio Starter Kit

Reusable client website starter for Nifty Studio. Astro 4, Tailwind CSS, GSAP 3.15, Lenis, Cloudflare Pages, and Web3Forms. Static output, $0 hosting, SEO-ready local business pages.

The default brand is Ridgeview Remodeling, a fictional East County showcase. Swap the brand file and the mark, then ship.

## Quickstart

1. Use this repository as a template, or clone it.

```bash
git clone https://github.com/IgorCSIS/nifty-studio-starter.git
cd nifty-studio-starter
npm ci
```

2. Edit `src/data/brand.ts`. That file holds the business name, tagline, city, service areas, phone, email, Web3Forms key, palette, type, services, packages, before and after items, testimonials, and FAQ.

3. Replace `public/logo.svg` with the client mark. Update `public/favicon.svg` and `public/og-image.svg` to match.

4. Set the production URL.

```bash
SITE_URL=https://client.example npm run build
```

`astro.config.mjs` reads `SITE_URL` and `BASE_PATH`. Defaults are `https://example.pages.dev` and `/`. Trailing slashes stay on.

5. Preview locally.

```bash
npm run dev
npm run build
npm run preview
```

## Deploy to Cloudflare Pages

1. Create a Pages project from this repository.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Environment variables: `SITE_URL` set to the live domain, `BASE_PATH` set to `/`
5. After the first deploy, put the live URL in `public/robots.txt` if you want an absolute sitemap URL. The starter ships with `Sitemap: /sitemap-index.xml`.

## Stack

| Layer | Choice |
|---|---|
| Framework | Astro 4, static output |
| Styling | Tailwind CSS, tokens from `src/data/brand.ts` |
| Motion | GSAP 3.15 with ScrollTrigger, SplitText, and DrawSVG, plus Lenis |
| Forms | Web3Forms |
| Hosting | Cloudflare Pages |
| Search | `@astrojs/sitemap`, `public/robots.txt`, LocalBusiness, Service, and FAQPage JSON-LD |

## Routes

- `/` home, hero, before and after, services, packages, estimator, FAQ
- `/services/` services and packages
- `/about/` studio or company story
- `/thanks/` form success, noindex

## Launch notes

Read `CLIENT_LAUNCH_CHECKLIST.md` before a client site goes live. Replace sample testimonials with real reviews, or remove the section. Do not add Review schema for sample quotes.

# Nifty Studio Starter Kit by Nifty Studio

Start a new local business website quickly by changing one brand file and one logo.

**[Example site: ridgeview-demo.pages.dev](https://ridgeview-demo.pages.dev/)** · [Nifty Studio](https://niftystudio.pages.dev/)

[![The starter kit's sample remodeling website home](public/pictures/hero/house-golden.webp)](https://ridgeview-demo.pages.dev/)

## Features

- One brand file controls the name, contact details, colors, services, prices and copy.
- Includes service pages, a project estimator and a quote form.
- Checks for leftover sample content and missing pictures with `npm run check`.
- Includes a second sample brand, available through `npm run example`.

## Start a client site

Requires Node 20 or newer.

1. Fill in `src/data/brand.ts`.
2. Replace `art/mark.svg` with the client's mark.
3. Add the client's photos to `art/photos/`.
4. Run `npm run check`, then `npm run share` for the share image.
5. Work through [CLIENT_LAUNCH_CHECKLIST.md](CLIENT_LAUNCH_CHECKLIST.md).

## Deployment

Publish `dist/` to Cloudflare Pages. Set `PUBLIC_WEB3FORMS_ACCESS_KEY` so the quote form can send requests.

## How to run

```bash
npm ci
npm run dev
npm run build
```

## License

All rights reserved. See [LICENSE](LICENSE). Ridgeview and Larkmoor are fictional demo brands.

---

Built by Igor Lima for **[Nifty Studio](https://niftystudio.pages.dev/)**. [Get a fixed quote](https://niftystudio.pages.dev/#contact).

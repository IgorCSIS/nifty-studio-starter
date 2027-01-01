# Nifty Studio Starter Kit

A client site that starts at the level of the finished [Ridgeview demo](https://ridgeview-demo.pages.dev/). Change one brand file and one mark, and the page, the badge, the rendered buttons and the sample rooms all follow the client.

Astro 4, Tailwind, GSAP and Lenis. Static files on Cloudflare Pages, with quote requests sent by Web3Forms.

## Start a client site

Needs Node 20 or newer.

```bash
npm ci
npm run dev
```

1. **Fill in `src/data/brand.ts`.** Name, phone, cities, two colors, fonts, services, prices, estimator ranges and copy are all there. Your editor checks the shape as you type, and `src/data/types.ts` explains each field.
2. **Replace `art/mark.svg`.** Draw it in two flat colors, `fill="light"` and `fill="accent"`. It becomes the raised badge, the emblem on the tape measure, the tab icon and the share picture. Any other fill is kept as drawn.
3. **Add the client's photos to `art/photos/`.** Straight from the phone is fine. They are cropped to 4:3, sized for the web, and lose the location a phone saves in them. Name them in the brand file.
4. **Run `npm run check`.** It lists anything that still belongs to the sample brand, missing pictures, ranges that do not add up, and colors that would make text hard to read.
5. **Run `npm run share`** for the picture people see when the link is shared. It needs a browser once: `npx playwright install chromium`.

Then work through `CLIENT_LAUNCH_CHECKLIST.md`.

## See how far it goes

```bash
npm run example
```

This builds a second finished brand, Larkmoor Kitchen & Bath, into `dist-example/`. It has other colors and fonts, two services, one hero picture, job photos, and no reviews. Your own brand is not touched. Open `examples/larkmoor/brand.ts` beside the default one to see what changed.

## Choices in the brand file

| Field | What it does |
|---|---|
| `demo` | The demo notice in the bar, the footer and the search data. Set to `null` for a real client. |
| `colors` | Deep colors work best. A light one is taken down, so text on it stays readable. |
| `hero.stops` | One picture is a still hero. Two or more of the same view turn on the dial. Set `fade` for an ordinary photo. |
| `services.items` | Add, remove or reorder them. The page, form and estimator follow. |
| `picture.style` | `scene` is a rendered room, `photo` is real job photos, `band` is one dark full-width picture. |
| `button.kind` | `tape`, `print`, `drawer`, `tile`, `door` or `switch`. |
| `reviews`, `packages`, `about` | Set to `null` to leave them out, links included. |

Colors of the parts are made by `scripts/brand.mjs` from the masters in `art/parts/` and `art/rooms/`. It runs by itself before `dev`, `build` and `check`. Do not edit the `made` folders, because they are replaced.

## Pages

- `/` hero, services, reviews, process, estimator, quote form, questions
- `/services/` what each job includes, packages, estimator, quote form
- `/about/`
- `/thanks/` after the form is sent, kept out of search

## Deploy to Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- `NODE_VERSION`: `22`
- `SITE_URL`: the live address
- `PUBLIC_WEB3FORMS_ACCESS_KEY`: the client's form key, unless it is in the brand file

## License

MIT. The code is free to reuse. Ridgeview and Larkmoor are fictional demo brands, so use the client's own name, mark, prices and reviews.

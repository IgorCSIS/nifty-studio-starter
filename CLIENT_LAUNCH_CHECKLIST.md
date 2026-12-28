# Client launch checklist

One page. Work top to bottom before the site is handed over.

## Brand

- [ ] Trace the client logo to a clean SVG and replace `public/logo.svg`.
- [ ] Export a matching favicon and social image.
- [ ] Extract the palette and paste background, surface, ink, accent, and mute into `src/data/brand.ts`.
- [ ] Confirm type pairing in `brand.typography` and that the Google Fonts URL matches.
- [ ] Replace every Ridgeview field: name, tagline, phone, email, city, service areas, hours, services, packages, FAQ, and about copy.
- [ ] Set `brand.demo.enabled` to `false` for a real business.
- [ ] Replace sample testimonials with real reviews, or remove the section. Do not invent quotes.

## Local listings and NAP

- [ ] Name, address, and phone match on the site, Google Business Profile, Bing Places, and ChatGPT listings.
- [ ] Service area cities on the site match the listings.
- [ ] Hours match the listings.

## Search and schema

- [ ] Set `SITE_URL` to the live domain and rebuild.
- [ ] Open `/sitemap-index.xml` and confirm `/`, `/services/`, and `/about/` are listed.
- [ ] Confirm `public/robots.txt` allows search and AI crawlers and points to the sitemap.
- [ ] Validate JSON-LD for LocalBusiness, Service, and FAQPage in Google's Rich Results Test.
- [ ] Confirm sample or fictional brands keep the demo disclosure in the page and in JSON-LD.

## Form

- [ ] Create a Web3Forms access key for the client inbox.
- [ ] Paste the key into `brand.forms.web3formsAccessKey`.
- [ ] Send a test brief from the estimator and confirm the email arrives with the structured fields.
- [ ] Confirm `/thanks/` loads after a successful send.

## Quality

- [ ] Run Lighthouse on mobile for home, services, and about. Fix contrast, tap targets, and layout shift.
- [ ] Check the before and after slider, estimator, FAQ, and phone link on a phone.
- [ ] Confirm `prefers-reduced-motion` leaves all copy visible.
- [ ] Confirm the site still reads with JavaScript off.

## Deploy

- [ ] Cloudflare Pages build command `npm run build`, output `dist`.
- [ ] Production environment has `SITE_URL` and `BASE_PATH=/`.
- [ ] Custom domain attached, HTTPS on, and the canonical URL matches the live host.
- [ ] Client owns the repository, domain, and form inbox at handover.

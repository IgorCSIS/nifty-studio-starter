# Client launch checklist

Work from top to bottom before handing the site over. `npm run check` covers the items marked with *.

## Brand

- [ ] The client approved the two colors, the fonts and the mark on a phone and a desktop.
- [ ] `demo` is `null`.
- [ ] Name, phone, email, hours and cities are the client's. *
- [ ] The license line is real, or `null`.
- [ ] Every price and estimator range came from the client in writing.
- [ ] Every promise on the page is one the client keeps: reply time, warranty, crew, schedule.
- [ ] The photos are the client's own jobs. If a sample room stays, the page says it is a model. *
- [ ] Reviews are real and word for word, with `sample` set to `false`. If there are none, `reviews` is `null`. *
- [ ] `npm run share` has been run. *

## Form

- [ ] The Web3Forms key belongs to the client's inbox. *
- [ ] A test request from the live site arrived in that inbox, with the project and city in the subject.
- [ ] `/thanks/` opens after sending.

## Search

- [ ] `SITE_URL` is the live domain. *
- [ ] `/robots.txt` and `/sitemap-index.xml` show the live domain.
- [ ] Google's Rich Results Test reads the business, services and questions without errors.
- [ ] Name, address, phone and hours match Google Business Profile and Bing Places.

## On a real phone

- [ ] Tap every button, the menu, the call button and each question.
- [ ] Drag each before and after picture, and scroll past it.
- [ ] Try the estimator, then send it to the form.
- [ ] Turn on Reduce Motion and open the page again.

## Handover

- [ ] The custom domain works with HTTPS.
- [ ] The client owns the repository, the domain and the form inbox.

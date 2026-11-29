# CK Cars website

Static site built with Astro. Hosted in a private S3 bucket behind CloudFront — see `infra/README.md`.
Every push to `main` deploys automatically via GitHub Actions.

Where to edit:

- Business details, menu, booking widget settings: `src/data/site.js`
- Fleet: `src/data/fleet.js` (photos go in `public/fleet/<vehicle>/`)
- Airport town/route pages: `src/data/locations.js`
- Club pages: `src/data/clubs.js`
- Blog posts: `src/content/blog/` (copy `_TEMPLATE.md`)
- Colours, light/dark themes: `src/styles/global.css`

Placeholders still to fill are marked with `[square brackets]` on the pages and `TODO` in the data files.
All old page addresses are kept so Google rankings carry over.

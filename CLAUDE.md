# CK Cars website: brief for Claude

Read this before changing anything. It records the decisions made with the owner, Chris Brookes.

## The business
- **CK Cars** (legal name CK Cars Midlands Chauffeurs Limited, company no. 14977425). Use "CK Cars" in text; the legal name only where required (footer, legal, contact).
- Executive chauffeur service based in **Coalville, Leicestershire**. Family-run by **Chris and Kelly Brookes**, who are both **Full, assessed members of the Guild of Professional Chauffeurs**.
- Licensed private hire operator, North West Leicestershire District Council (PHO5). All chauffeurs hold full enhanced DBS checks and NWLDC licences.
- Chauffeurs always wear **formal suits**. Say "suited", never "uniformed" or "liveried", and never offer a choice of dress.
- Phone and WhatsApp: 01530 542123. Email: info@ck-cars.co.uk.
- Airport collections: flight tracking, **one hour's free waiting after landing**.
- Payment: card or bank transfer; corporate accounts subject to status; invoicing monthly, per job, per project or per passenger, with cost centres or PO references.
- Private aviation: has worked at both East Midlands private terminals (Signature, Advantage Flight Support), Birmingham, Manchester, Luton and Farnborough. Planeside access **subject to pre-approval** only.
- Cruise: clients send the confirmed disembarkation time; the collection is set to match. No free-waiting promise for cruises.
- Fleet and capacities live in `src/data/fleet.js`. BMW i7 LCi (2027) joins March 2027.

## Content rules
- **UK English.** Plain, direct, specific. No hype or unverifiable superlatives ("#1", "award-winning", "busiest").
- **No prices** anywhere, including "from £" prices. Weddings and proms are always quoted individually.
- **No drive times** or specific event dates unless Chris supplies them.
- **Never invent facts** about the business (response times, waiting policies, clients, awards). If unsure, leave it out and ask Chris.
- Address: show **"Coalville, Leicestershire"** only. Never publish a street address (the Google Business Profile hides it as a service-area business).
- Town and area pages must each have **genuinely local copy** (villages, routes, employers, venues). No template text with the name swapped.
- Client names and logos only with each client's permission.

## Brand
- Colours: logo green `#2d6a54` (accent text `#24584a` on light), silver `#c9cbcd`, ink `#0e0f11`, background `#faf8f4`. Tagline: "Discreet. Punctual. Immaculate."
- Fonts: Cormorant Garamond (headings) and Inter (body). Light/dark mode toggle.
- Logos in `public/brand/`: `logo-light.png` is the dark logo for light backgrounds; `logo-dark.png` is the white logo for dark backgrounds.

## How the site works
- Astro static site. `npm run build` = `astro build` + `scripts/optimise-images.mjs` (makes WebP sizes and srcsets for every JPEG).
- Push to `main` deploys to S3/CloudFront via `.github/workflows/deploy.yml` in about 2 minutes. A daily scheduled build at 06:17 UTC publishes future-dated blog posts.
- Preview address: https://dtmb7gakeigm0.cloudfront.net. `preview: true` in `src/data/site.js` keeps it out of Google; set it to `false` only at launch.
- Business details: `src/data/site.js`. Menus: `site.js` and the footer in `src/layouts/Base.astro`.
- Towns: `src/data/towns-new.js` (rich local pages) and legacy Derbyshire towns in `src/data/locations.js`. Grouped by county, Leicestershire & Rutland first.
- Blog: Markdown in `src/content/blog/` (see `_TEMPLATE.md`). A post goes live on its `date`.
- Photos and video are cached for 30 days. **When replacing a photo, use a new file name.**
- Schema (JSON-LD): LocalBusiness in `Base.astro`, breadcrumbs from Hero `crumbs`, Service on town pages, BlogPosting on posts. No self-serving review stars, no street address, no opening hours.
- Hero drone film loads only on screens 900px+ wide, after page load; phones get the still image.
- Contact form: Lambda + SES behind CloudFront (`infra/ck-cars-site.yaml`). Booking: CDS widget on `/book/`.
- Never change or remove existing page URLs without adding a redirect; many keep old WordPress addresses for SEO.

## Before pushing
- Build must pass, with no broken internal links.
- Check new or changed pages at phone width (390px).

## Launch checklist (still to do)
- Certificate, stack update with the domain, DNS change (keep the Microsoft 365 email records exactly as they are), then `preview: false`.
- Point the Google Business Profile website link at the new site.
- After launch: delete the Amplify app, cancel the old hosting.

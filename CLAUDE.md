# CK Cars website: brief for Claude

Read this before changing anything. It records the decisions made with the owner, Chris Brookes.

## The business
- **CK Cars** (legal name CK Cars Midlands Chauffeurs Limited, company no. 14977425). Use "CK Cars" in text; the legal name only where required (footer, legal, contact).
- Executive chauffeur service based in **Coalville, Leicestershire**. Family-run by **Chris and Kelly Brookes**, who are both **Full, assessed members of the Guild of Professional Chauffeurs**.
- Licensed private hire operator, North West Leicestershire District Council (PHO5, held by the limited company). VAT registered.
- Dashcams: aftermarket dashcams in some vehicles, factory built in cameras in others. Nothing records inside the vehicles. All chauffeurs hold full enhanced DBS checks and NWLDC licences.
- Chauffeurs always wear **formal suits**. Say "suited", never "uniformed" or "liveried", and never offer a choice of dress.
- Phone and WhatsApp: 01530 542123 (WhatsApp confirmed working). Every WhatsApp link uses `site.whatsappHref`, which types in "Hello CK Cars, I'd like a quote for ". Email: info@ck-cars.co.uk.
- Airport collections: flight tracking, **one hour's free waiting after landing**.
- Payment: card or bank transfer; corporate accounts subject to status; invoicing monthly, per job, per project or per passenger, with cost centres or PO references.
- Private aviation: has worked at both East Midlands private terminals (Signature, Advantage Flight Support), Birmingham, Manchester, Luton and Farnborough. Planeside access **subject to prior approval** only.
- Cruise: clients send the confirmed disembarkation time; the collection is set to match, with **30 minutes' free waiting** after it.
- Accessibility: **assistance dogs are welcome at no extra charge**. Wheelchair-accessible vehicles **may be possible through a trusted associate, depending on availability**; recommend booking well in advance.
- Hourly (as directed) hire: 4 hour minimum; can be extended on the day, subject to availability. The page is drafted in `src/pages/_hourly-hire.astro` and stays unpublished until Chris has hourly pricing set up in CDS.
- Child seats: **a limited number are available on request**, but clients are encouraged to bring their own. Cancellation: free more than 48 hours before, 50% between 48 and 24 hours, 100% within 24 hours (terms).
- Reviews are on **Google, Facebook and Trustpilot** only. **No testimonials** on the site (the old ones could not be traced). Link to the review platforms instead. Date any review figure ("as at").
- Fleet and capacities live in `src/data/fleet.js`. BMW i7 LCi (2027) joins March 2027.

## Content rules
- **UK English.** Plain, direct, specific. No hype or unverifiable superlatives ("#1", "award winning", "busiest").
- **No hyphens or dashes in visible text** (Chris's rule): "Mercedes Benz", "V Class", "S Class", "drop off", "near silent", "door to door", "20 to 40 minutes". No spaced dashes either: use a comma, colon or "to". Place names keep their hyphens (Ashby-de-la-Zouch, Stoke-on-Trent). URLs, slugs and file names are not visible text and keep theirs.
- **No prices** anywhere, including "from £" prices. Weddings and proms are always quoted individually.
- **No drive times** or specific event dates unless Chris supplies them.
- **Never invent facts** about the business (response times, waiting policies, clients, awards). If unsure, leave it out and ask Chris.
- Address: show **"Coalville, Leicestershire"** only. Never publish the operating centre's street address (the Google Business Profile hides it as a service-area business). The registered office (accountants, Lutterworth) is shown where company law requires it.
- The FAQ (`src/pages/frequently-asked-questions.astro`) only holds answers Chris has confirmed. Add to it only from confirmed facts.
- The old Events page is merged into the Sport and events page (`/services-chauffeur/sports-events-chauffeur-service/`); `/events/` redirects there.
- Sports venues (racecourses, circuits, Wimbledon, rugby, cricket, golf) and concert and theatre venues (category 'Concerts and shows') are in `src/data/venues.js` and get pages next to the football clubs (`clubs.js`). Venue copy: facts about the venue only, no event dates.
- Town and area pages must each have **genuinely local copy** (villages, routes, employers, venues). No template text with the name swapped.
- Client names and logos only with each client's permission (`approved` in the `clients` list in `site.js`). Approved (December 2026): Next, Videndum, Barratt Redrow. Dunelm said no: never use. Baker Hughes, Champneys, Inmarsat and Pragnell: removed from the list until they reply (logo files kept in `public/clients/`).

## Brand
- Colours: logo green `#2d6a54` (accent text `#24584a` on light), silver `#c9cbcd`, ink `#0e0f11`, background `#faf8f4`. Tagline: "Discreet. Punctual. Immaculate."
- Fonts: Cormorant Garamond (headings) and Inter (body). Light/dark mode toggle.
- Logo (from December 2026): the CK Midland Chauffeurs lockup. `public/brand/ck-midland-logo-v2.png` (dark, for light backgrounds), `ck-midland-logo-white-v2.png` (white, for dark mode, the footer and the menu), `ck-midland-icon-v2.png` and `ck-midland-icon-white-v2.png` (favicons, CK only). 720px wide, made from the 1419px file Chris supplied. Used through `src/components/Wordmark.astro`. Old logo files (`logo-*.png`, `monogram-*.png`) are no longer used.
- Side boxes (`.panel`) follow light and dark mode.

## How the site works
- Astro static site. `npm run build` = `astro build` + `scripts/optimise-images.mjs` (makes WebP sizes and srcsets for every JPEG, and adds width and height where an image has neither; global CSS keeps `height: auto`).
- Terms and conditions: `src/data/terms.md` (the master copy is Chris's Claude Doc "CK Cars Terms and Conditions"; change both together and update "Last updated").
- Sitemap: blog posts carry their `date` (or `updated:` if set) as lastmod; other pages carry none.
- Push to `main` deploys to S3/CloudFront via `.github/workflows/deploy.yml` in about 2 minutes. A daily scheduled build at 06:17 UTC publishes future-dated blog posts.
- Live at https://www.ck-cars.co.uk since 10 December 2026 (`preview: false` in `src/data/site.js`). The cloudfront.net address now forwards to www.
- Business details: `src/data/site.js`. Menus: `site.js` and the footer in `src/layouts/Base.astro`.
- Towns: all town pages are in `src/data/towns-new.js`, each with its own local copy (the Derbyshire pages were rewritten in December 2026 and keep the old addresses; Etwall sets its own `slug`). Grouped by county, Leicestershire & Rutland first.
- Blog: Markdown in `src/content/blog/` (see `_TEMPLATE.md`). A post goes live on its `date`.
- Photos and video are cached for 30 days. **When replacing a photo, use a new file name.**
- Schema (JSON-LD): LocalBusiness in `Base.astro`, breadcrumbs from Hero `crumbs`, Service on town pages, BlogPosting on posts. No self-serving review stars, no street address, no opening hours.
- Hero drone film (`public/media/ck-cars-drone-v2.mp4`, 1600px, about 2.7 MB) loads only on screens 900px+ wide, after page load; phones get the still image.
- Contact form: Lambda + SES behind CloudFront (`infra/ck-cars-site.yaml`). Booking: CDS widget on `/book/`.
- Never change or remove existing page URLs without adding a redirect; many keep old WordPress addresses for SEO.
- **Redirects live in `src/data/redirects.json` and must also be copied into the CloudFront Function (`REDIRECTS` in `infra/ck-cars-site.yaml`).** The build fails if the two differ. Live redirects only change when the stack is updated.
- **Changes to `infra/ck-cars-site.yaml` do not deploy by pushing.** Chris must update the `ck-cars-site` stack in CloudFormation.
- Contact form: suspected spam is still delivered, with "[Check: possible spam]" in the subject. Every enquiry is copied to a DynamoDB table for 90 days, and failures email an alert (SNS). After sending, visitors go to `/enquiry-sent/`.
- Security headers, including a Content-Security-Policy, are set in `SecurityHeadersPolicy` in the template. Adding an outside script, iframe or analytics service means adding it there too.
- Fonts are self-hosted in `public/fonts/` (no Google Fonts).
- IndexNow: after each deploy, `scripts/indexnow.mjs` sends Bing the sitemap pages whose content changed (hashes kept in S3 at `_deploy/page-hashes.json`). The key is the 32 character `.txt` file in `public/`; don't rename or delete it.
- Share image: `public/brand/share-ck-cars-i7.jpg` by default; pages can pass `shareImage` to `Base`.
- Review findings from December 2026, with evidence: `docs/website-review-2026-12.md`.

## Before pushing
- Build must pass, with no broken internal links.
- Check new or changed pages at phone width (390px).

## Launch checklist (still to do)
- Certificate, stack update with the domain, DNS change (keep the Microsoft 365 email records exactly as they are), then `preview: false`.
- Point the Google Business Profile website link at the new site.
- After launch: delete the Amplify app, cancel the old hosting.

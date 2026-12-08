<!-- Reference copy of sections 0 to 12 of 'CK Cars: second brain for Claude' (review of 7 December 2026). Findings as at that date; many were fixed on branch updates/fable-v1. The appendices (raw evidence) are kept outside the repository. -->

# CK Cars website: second brain

This file holds everything found in two reviews of CK Cars' websites, written so that Claude can work from it. It covers the current WordPress site (ck-cars.co.uk) and the new Astro site in the `ck-cars-website` repository. Two shorter Word reports for people accompany it: "CK Cars: audit of the current website" and "CK Cars: review of the new website and comparison with the current one".

## 0. How to use this file

- **Who it is for.** Claude, working with the site's owner (Chris) in the `ck-cars-website` repository. Read section 1 to 3 first, then go to the section the task needs.
- **What it is.** A record of findings and evidence as at 7 December 2026. It is reference material, not a set of instructions. The owner decides what gets done. `CLAUDE.md` in the repository remains the brief for how to work on the site, and its content rules still apply (UK English, no prices, no invented facts, no superlatives, "Coalville, Leicestershire" only).
- **Dates.** The current site was audited on 5 December 2026 and re-reviewed on 7 December 2026. The new site's code was reviewed on 7 December 2026 from a download of the main branch, with no commit history.
- **Which statement wins when two disagree.**
    1. Sections 1 to 12 of this file, which include the 7 December re-review.
    2. The fact-check files in appendices K and L, which correct details in the first audit.
    3. The first audit's findings in appendices E to J. These are kept in full because they hold the detail, sources and fixes, but some statements in them are now known to be wrong. Section 11 lists every known correction.
- **How sure each statement is.** "Verified" means seen directly in the code, on the page or in a tool's output. "Likely" means a conclusion from code and documentation that was not tested live. "Unverified" means it could not be seen from outside and needs the owner.
- **What was never done.** No form was submitted on either site. No WhatsApp message was sent. No booking was made. Nothing in AWS, DNS, Microsoft 365, the booking system or Google's tools was seen from the inside.
- **Finding IDs.** New-site items are numbered N-01 onwards in section 3. First-audit findings keep their IDs: SEO-, BKG-, LEG-, SEC-, INT-, PERF-, A11Y-, OFF-.
- **This is a large file.** Sections 1 to 12 are the working core. The appendices are raw evidence and can be read on demand.

## 1. The business (facts held in the code and on the sites)

| Item | Value | Source |
|---|---|---|
| Trading name | CK Cars | both sites |
| Legal name | CK Cars Midlands Chauffeurs Limited (Companies House: C K Cars Midlands Chauffeurs Limited) | `src/data/site.js`; Companies House |
| Company number | 14977425, incorporated 3 July 2023 | Companies House, first audit |
| Registered office | Lonsdale House, High Street, Lutterworth, Leicestershire, LE17 4AD | `site.js` |
| Operating centre | Held in `site.js` line 16 (a Coalville street address). Printed on `/legal/` and `/privacy-policy/` of the new site. The repository's own content rule says to show "Coalville, Leicestershire" only | `site.js`, `src/pages/[page].astro` |
| Owners | Chris and Kelly Brookes, both Full, assessed members of the Guild of Professional Chauffeurs | `CLAUDE.md`, `site.js` |
| Chauffeurs named on the About page | Gary, Mark, Graham, Neal and Neil | `src/pages/home-3/about-us.astro` |
| Licence | Private hire operator, North West Leicestershire District Council (NWLDC), reference PHO5. All chauffeurs hold enhanced DBS checks and NWLDC licences | both sites |
| Phone | 01530 542123 (`tel:+441530542123`). A Coalville landline | both sites |
| WhatsApp number in the code | 441530542123, the same landline | `site.js` line 10 |
| Email | info@ck-cars.co.uk (Microsoft 365) | both sites, DNS |
| Social profiles | facebook.com/ckcarsgb, instagram.com/ckcars, linkedin.com/company/ckcars. The current site also links twitter.com/ckcarsuk | `site.js`; current site |
| Review profiles | Trustpilot uk.trustpilot.com/review/ck-cars.co.uk (4.6 from 42 reviews, latest 19 September 2026, read 7 December 2026); Google g.page/r/CdvtvIXvizxEEAE (12 reviews per the current site's widget); Facebook reviews | `site.js` lines 52 to 56; Trustpilot |
| Payment | Card or bank transfer. Corporate accounts subject to status | `site.js` |
| Airport waiting | One hour free after landing. Chauffeur enters arrivals 20 to 40 minutes after landing | `site.js` |
| Booking system | Chauffeur Drive Systems Ltd (CDS), Stirling. Widget `https://cds-dogmatix.com/?CDSAPIKEY=d072d19b-bd16-47c7-a34d-dba5e2993b42&GUID=18acdf06-3e6b-4010-852e-bb31a8dca3ac` (a public key, also visible on the current site). Client portal `https://www.cdserver1.com/clientportal2/login.aspx?ID=231`. Cards through Stripe, handled by CDS | `site.js` lines 34 to 44 |
| Fleet (new site) | BMW i7 M70 xDrive (3 passengers), Mercedes-Benz S580e (3), Mercedes-Benz V-Class VIP (6), Tesla Model Y Long Range AWD (3), Ford Tourneo Custom 2026 (8), Ford Tourneo Custom 2022 (8), BMW i7 2027 model (3, "Joining the fleet March 2027", shown with manufacturer renders) | `src/data/fleet.js` |
| Client logos held, all `approved: false` | Baker Hughes, Barratt Redrow, Next, Champneys, Inmarsat, Dunelm, Videndum, Pragnell. They show on the test site and are hidden on the live site until each is approved | `site.js` lines 94 to 101, `ClientLogos.astro` |
| Current site built by | "Website & SEO by Simply Page1" (footer credit) | current site |
| New site built by | The owner, with Claude. Repository `chrisckcars/ck-cars-website` on GitHub | `infra/ck-cars-site.yaml` line 47 |

## 2. The two websites side by side

| | Current site | New site |
|---|---|---|
| Address | https://www.ck-cars.co.uk | Test: https://dtmb7gakeigm0.cloudfront.net. Intended live address: https://www.ck-cars.co.uk |
| Platform | WordPress 7.1.5, Divi 4.27.9, at least eight plug-ins | Astro 7.4.13 static site, three dependencies |
| Hosting | GURU (Team Blue), LiteSpeed, 85.92.70.121 | AWS: private S3 bucket behind CloudFront, London region |
| Live pages | 76 | 148 (143 in the sitemap) plus 6 redirect stubs |
| Words of page text | 86,745 | 91,868 |
| Home page, phone performance (7 Dec) | 51 | 99 (95 on an earlier run) |
| Home page, main content shows (LCP) | 6.4 s | 2.1 s (2.9 s on an earlier run) |
| Home page, layout shift (CLS) | 1.046 | 0 |
| Security headers grade | F | B |
| Cookies on arrival | `_ga`, `_ga_0Q0EKELWD5` | none |
| Tap-to-call | no page | every page |
| WhatsApp link | none | every page |
| Booking routes | three | one (`/book/`) |
| Contact form | Divi form, maths puzzle, WordPress mail, no stored copy | Custom form to AWS Lambda and Amazon SES, hidden spam traps, no stored copy |
| Analytics | Google Analytics 4 through MonsterInsights | none switched on (Cloudflare Web Analytics token blank) |
| Hidden from Google | no | yes, on purpose, while `preview: true` |

## 3. New site: every issue found, with evidence, fix and test

Priority 1 means before launch. Priority 2 means in the first month. Priority 3 can wait. "Prompt" is a line the owner can give to Claude. "Owner" marks work only the owner can do.

### Priority 1: before launch

**N-01 The deployed hosting stack is older than the template in the repository.** Verified.
- Evidence: on the test site on 7 December 2026, `/services-chauffeur/about-2/` returned a server redirect to `/home-3/about-us/`. The other five old addresses (`/privacy-policy-2/`, `/chauffeur-in-leicestershire/`, `/leicestershire-chauffeur/`, `/chauffeur-leicester/`, `/airport-transfers-leicestershire/`) returned HTTP 200 with Astro's "Redirecting to:" meta-refresh page. All six are in the `REDIRECTS` object of the CloudFront Function at `infra/ck-cars-site.yaml` line 142, so the deployed function predates that edit.
- Why it matters: Google reads an instant meta refresh as a permanent redirect but recommends a server-side 301 for site moves. Other template changes may also be undeployed, so nothing else in the template can be assumed live.
- Fix (owner): CloudFormation, stack `ck-cars-site`, Update, replace template with the current `infra/ck-cars-site.yaml`.
- Test: request each of the six addresses and confirm a 301 status with the right `Location`.

**N-02 Enquiry emails may be filed as Junk by Microsoft 365.** Likely.
- Evidence: the Lambda sends from `"CK Cars Website" <info@ck-cars.co.uk>` to info@ck-cars.co.uk through Amazon SES (`infra/ck-cars-site.yaml` lines 318 to 324; parameters at lines 19 to 30). The domain's SPF record does not include Amazon SES and no SES DKIM records could be confirmed in DNS. Until the three DKIM records from the stack's Outputs are added, the message is signed only for amazonses.com, so it fails DMARC alignment. Microsoft calls a message whose sender and recipient share a domain and which fails authentication "intra-org spoofing"; the default action for spoof detections is to move the message to Junk. `infra/README.md` describes the DKIM records as something that "can be done any time".
- Fix (owner): add `DkimRecord1` to `DkimRecord3` from the stack Outputs to DNS. Then send one test enquiry and look at where it lands and at its `Authentication-Results` header (want `dkim=pass header.d=ck-cars.co.uk` and `dmarc=pass`).
- Related: if DMARC is later tightened from `p=none` (first-audit finding SEC-1), these records must already be in place or the business will reject its own enquiries.

**N-03 The form can discard a real enquiry and still say "Thank you".** Verified in code.
- Evidence: `infra/ck-cars-site.yaml` line 281: if the hidden field `company_website` has any value, the function returns success and sends nothing. Lines 282 to 285: if `ts` is present and `Date.now() - Number(f.ts)` is not between 3,000 ms and 86,400,000 ms, it returns success and sends nothing. `ts` is set from the visitor's own clock (`src/components/EnquiryForm.astro` line 79) and compared with the server's clock. A visitor whose clock runs ahead by more than their fill time minus three seconds, or who leaves the page open for more than 24 hours, is silently dropped. A browser's autofill or a password manager could fill the hidden field. Nothing is logged for either case.
- Prompt: "In the contact Lambda, measure how long the form took to fill in inside the browser and send that number, instead of comparing clocks. When the timing check fails, still deliver the email with '[Check: possible spam]' at the start of the subject. Log every message that is dropped."
- Test: set the computer clock five minutes fast, submit the form on the test site, confirm the email arrives.

**N-04 The rate limit probably treats all visitors as one.** Likely.
- Evidence: line 295 reads the visitor address from the `cloudfront-viewer-address` header and falls back to the string `unknown`. The `/api/*` behaviour uses the managed origin request policy `b689b0a8-53d0-40ab-baf2-68738e2966ac` (AllViewerExceptHostHeader) at line 412. AWS documents that policy as forwarding all viewer headers except Host. `CloudFront-Viewer-Address` is added by CloudFront only when an origin request policy lists it; the managed policy that lists it is AllViewerAndCloudFrontHeaders-2022-06, which also forwards Host and so cannot be used with a Lambda function URL. If the header is absent, every request increments the key `unknown#<hour>` and the sixth enquiry in any clock hour gets "You have sent several messages already" (HTTP 429). `RateLimitPerHour` defaults to 5 (line 40).
- Prompt: "Add a custom origin request policy for /api/* that forwards CloudFront-Viewer-Address to the Lambda without the Host header, and show me how to confirm the function sees a real visitor address."
- Test: temporarily log the header in the function, or send six test enquiries from two different connections and confirm the limit applies per connection.

**N-05 No stored copy of enquiries and no alert when sending fails.** Verified in code.
- Evidence: the function's only outputs are one SES email and, on failure, `console.error` to a CloudWatch log group kept for 30 days (line 230). The DynamoDB table stores only rate-limit counters. This repeats first-audit findings BKG-2 and SEC-2 for the current site.
- Prompt: "Add a CloudWatch alarm that emails me when the contact function errors or fails to send. Also save each enquiry to DynamoDB with automatic deletion after 90 days, and update the privacy policy to match."

**N-06 Unfinished content shows on the built site.** Verified in the build output.
- "Photo to come" boxes (8): `/events/` (3, at `src/pages/events.astro` line 58), `/frequently-asked-questions/`, `/blog/`, `/services-chauffeur/sports-events-chauffeur-service/`, `/blog/airport-meet-and-greet-what-to-expect/` and `/leicester-chauffeur/` (1 each, the default hero placeholder from `src/components/Hero.astro` line 34 when a page passes no image).
- "Draft" banners: `/privacy-policy/` (`src/pages/[page].astro` line 34) and `/cookie-policy/` (line 51).
- "Sample post" note: `src/content/blog/airport-meet-and-greet-what-to-expect.md` line 8.
- A `TODO` in `src/data/fleet.js` line 143 (luggage figure for the 2027 BMW i7, "confirm on delivery").
- Prompt: "List every placeholder, todo and 'Photo to come' box that would show on the live site, then either fill each with a real photo I give you or remove the slot."

**N-07 Two leftovers from the old site lower the quality of the new one.** Verified.
- `/leicester-chauffeur/` is the old AI-written post, kept through `legacy.post` in `src/data/legacy.json` and rendered by `src/pages/[page].astro`. The Markdown was stored on one line, so the page shows one paragraph containing literal `###` and `####` markers (more than a dozen) and `**` marks. It is listed on `/blog/` and is in the sitemap.
- `/frequently-asked-questions/` renders 28 questions and answers copied from the current site (`legacy.faq`) followed by 3 new ones. Contradictions with the rest of the site: it says child seats and boosters can be provided (the terms say passengers must provide and fit their own); "a flexible cancellation policy" (the terms charge 50% between 48 and 24 hours and 100% inside 24 hours); payment by "online payments" (elsewhere: card or bank transfer); "guaranteed reliability" and "comprehensive training in professional etiquette" (unverifiable claims the content rules ban); "MPV's".
- Prompt: "Redirect /leicester-chauffeur/ to /blog/ and remove it from the blog list. Rewrite the FAQ from the facts in CLAUDE.md and the terms, keeping only answers Chris has confirmed."

**N-08 Legal pages are unfinished or carried over with known problems.** Verified text; legal effect is for the owner's adviser. Not legal advice.
- Terms (`legacy.terms`, rendered at `/terms-conditions/`): identical to the current site. See first-audit findings LEG-6, LEG-7, LEG-9 and LEG-12 in appendix G for the clauses, the law cited and suggested wording. In short: the seat belt clause excludes liability for "injuries, accidents or death" (Consumer Rights Act 2015 section 65 does not allow excluding liability for death or injury caused by negligence); "We are exempt from the child seat law currently in place" overstates a conditional exception; a £50 per car wedding deposit is non-refundable with nothing owed if CK Cars cancels; "Regular taxis or minibuses maybe used" uses a word NWLDC policy section 4.15 says must not be used in advertising; a £50 soiling charge appears although the site's rule is no prices.
- Privacy policy (`src/pages/[page].astro` lines 32 to 48): a reasonable draft. Missing: lawful basis for each use; a way to complain to CK Cars first (a duty under Data Protection Act 2018 section 164A since 19 June 2026); the regulator's current name, the Information Commission (it replaced the Information Commissioner's Office on 30 September 2026); recipients not listed (Microsoft 365, Google Fonts, OpenStreetMap, WhatsApp/Meta, Cloudflare if analytics is switched on); transfers outside the UK; the data protection fee registration number. "Each processes data only on our instructions" may not hold for Stripe or Google.
- Cookie policy (lines 49 to 57): describes Cloudflare Web Analytics, which is off because `cloudflareAnalyticsToken` is empty (`site.js` line 60).
- Street address: `/legal/` and `/privacy-policy/` print `site.operatingCentre`. `CLAUDE.md` says never to publish a street address.
- Licence wording: the footer says "Licensed operator with North West Leicestershire District Council (PHO5)". NWLDC policy section 4.15 expects "Licensed Private Hire". Other pages already say "licensed private hire operator".

**N-09 WhatsApp is untested.** See section 6.

**N-10 Nothing will be measured at launch.** Verified.
- Evidence: `site.js` line 60 has an empty analytics token, and `src/layouts/Base.astro` line 261 only loads the script when a token exists and `preview` is false. A successful enquiry shows an inline message and does not load `/enquiry-sent/`, so enquiries cannot be counted as page views. `src/pages/thank-you.astro` is meant to be the booking system's "On Booked URL" but that is set in CDS, outside the code.
- Owner: create a Cloudflare Web Analytics site and paste the token; set up Google Search Console for the domain (a `google-site-verification` record already exists in DNS); set the CDS "On Booked URL" to `https://www.ck-cars.co.uk/thank-you/`.
- Prompt: "After a successful enquiry, send the visitor to /enquiry-sent/ so enquiries show up as page views."

### Priority 2: in the first month

**N-11 Two security headers are missing.** Verified. securityheaders.com graded the test site B on 7 December 2026. Present: Strict-Transport-Security `max-age=31536000`, X-Frame-Options `SAMEORIGIN`, X-Content-Type-Options `nosniff`, Referrer-Policy `strict-origin-when-cross-origin`, X-XSS-Protection. Missing: Content-Security-Policy, Permissions-Policy. Cause: the AWS managed policy `67f7725c-6f97-4210-82d7-5512b31e9d03` at `infra/ck-cars-site.yaml` line 400. A policy for this site must allow: scripts from the site itself, `https://www.cdserver1.com` (iframe resizer) and `https://static.cloudflareinsights.com` if analytics is on, plus the inline scripts the pages use (by hash or nonce); frames from `https://cds-dogmatix.com` and `https://www.openstreetmap.org`; styles and fonts from Google Fonts until fonts are self-hosted. Prompt: "Replace the managed security headers policy with a custom one that adds a Content-Security-Policy and Permissions-Policy suited to this site, including the booking widget, fonts and map."

**N-12 Review figures are typed into the code.** Verified. `site.js` line 53: Trustpilot score '4.6', count 42. Correct on 7 December 2026. Rendered by `src/components/ReviewLinks.astro`. The Digital Markets, Competition and Consumers Act 2024 Schedule 20 paragraph 13 bans publishing review information in a misleading way (see LEG-10). Add "as at" and a date, or remove the number.

**N-13 Testimonials are unsourced.** Verified. Three named quotes on the home page and two on the contact page (`src/pages/index.astro` lines 91 to 93, `src/pages/contact-2.astro` lines 10 to 11). They come from the current site, where they appear with five stars and typing errors. Link each to its original review or label them "selected customer comments" (see LEG-11, BKG-11).

**N-14 WhatsApp placement and set-up.** See section 6.

**N-15 The share image is the logo.** Verified. `Base.astro` line 35 sets `og:image` to `/brand/logo-dark.png`, a 597 by 900 pixel white logo on a transparent background, on every page. No `twitter:card`. Prompt: "Set the share image to a 1200 by 630 photo of the BMW i7, with a per-page option."

**N-16 Old addresses that return "page not found" on the new site.** Verified on the test site. `/home-3/` (a copy of the home page on the current site, canonical to `/`), `/category/chauffeur/`, `/tag/airport-transfer/`, `/tag/chauffeur/`, `/tag/leicester/`, `/tag/leicestershire/`, `/tag/leicestershire-chauffeur/`, `/author/admin/`, `/feed/`, `/sitemap_index.xml`. Every other address found on the current site exists on the new site or redirects. Prompt: "Add redirects from /home-3/ to / and from the old category, tag, author and feed addresses to /blog/."

**N-17 Four accessibility gaps.** Verified.
- The skip link uses class `visually-hidden` (`src/styles/global.css` line 63) with no `:focus` rule, so it stays 1 pixel square when focused (measured on the test site).
- Vehicle pages without film crossfade four photos on a 24 second loop (`global.css` lines 294 to 304) and the home page film loops on screens 900 pixels and wider (`Hero.astro` lines 56 to 68). Neither has a pause control (WCAG 2.2.2). Reduced-motion settings are respected.
- Form field borders use `--line` `#e2ddd2` on `#faf8f4`, a contrast of 1.28 to 1 (WCAG 1.4.11 expects 3 to 1). Focus is shown only by a border colour change (`global.css` line 238).
- The full-screen menu sets `inert` on itself when closed but does not make the rest of the page inert when open, so keyboard focus can leave the dialog (`Base.astro` lines 219 to 240).

**N-18 Claims in town, club and tour pages that the owner should confirm.** Verified text; truth unknown.
- `src/data/towns-new.js` (49 towns, 929 lines) states experience as fact, for example Stone: "Weddings and spa days at Moddershall Oaks, days out at Trentham Gardens and evenings out across the area are all part of our work"; Newark: "Newark Showground hosts trade shows and events throughout the year, and we drive exhibitors and visitors to and from it."
- The 19 club pages carried from the current site (`legacy.pages`) describe grounds and leagues in terms that date, for example the King Power Stadium as a "Premier League arena", and use superlatives the content rules ban ("the most reliable, professional transfer service", "arguably the finest in English football").
- The Everton club page exists on the current site (672 words) but has no entry in `legacy.json`, so the new page shows the generic fallback paragraph from `src/pages/services-chauffeur/sports-events-chauffeur-service/[slug].astro` lines 27 to 35.
- The carried-over airport and town pages give drive times and distances ("approximately 15 miles, 20 to 40 minutes"), which `CLAUDE.md` says not to publish unless Chris supplies them.
- `src/pages/tours.astro` gives third-party opening days ("Colston Bassett's shop is closed on Sundays and Saturday afternoons").

**N-19 No terms link beside the booking widget.** Verified. `src/pages/book.astro` has no link to `/terms-conditions/` or `/privacy-policy/` in the booking section (footer only). First-audit finding LEG-4 explains why terms must be brought to the customer's attention before booking. The widget itself is CDS's.

**N-20 Nothing about accessibility or assistance dogs.** Verified by search of `src/`. See LEG-13 for the Equality Act 2010 sections 164A and 170 duties.

**N-21 Fonts load from Google.** Verified. `Base.astro` lines 41 to 44 load Cormorant Garamond (500, 600) and Inter (400, 500, 600) from fonts.googleapis.com on every page. It is the only third-party request on ordinary pages. Prompt: "Self-host Cormorant Garamond and Inter and remove the Google Fonts links."

### Priority 3: can wait

- **N-22 Lambda runtime.** `Runtime: nodejs22.x` (`infra/ck-cars-site.yaml` line 236). AWS lists Node.js 22 for deprecation on 30 May 2027, with function updates blocked from 31 August 2027. Node.js 24 is supported to 30 April 2028. The handler is async, which Node.js 24 requires.
- **N-23 Long titles and descriptions.** 14 titles over 60 characters and 39 descriptions over 160. Lists are in section 4.
- **N-24 The drone film is 8.2 MB** (`public/media/ck-cars-drone.mp4`, 8,199,251 bytes) and loads in full on desktop. Other films: `theatre-screen-film.mp4` 6.2 MB, `i7-interior.mp4` 2.6 MB, `i7-exterior.mp4` 2.3 MB (these load only when played).
- **N-25 "Seven vehicles. One standard."** (`src/pages/index.astro` line 56). Six are in service; the seventh is marked "Joining the fleet March 2027".
- **N-26 `sharp` is not declared.** `scripts/optimise-images.mjs` line 5 imports `sharp`, which is installed only because Astro depends on it (0.35.5). Add it to `package.json`.
- **N-27 Redirects are defined twice**, in `astro.config.mjs` (line 16) and in the CloudFront Function (`infra/ck-cars-site.yaml` line 142). Changing one without the other causes drift, which is what N-01 found. The sitemap filter in `astro.config.mjs` line 10 also hard-codes the same list.
- **N-28 Images lack width and height.** 1,058 of 1,650 image tags in the build have neither. Layout shift measured 0 because containers set aspect ratios, so this is a safeguard only.
- **N-29 The sitemap has no last-modified dates.**
- **N-30 The form fails without JavaScript.** The `<form>` posts to `/api/contact`, but CloudFront needs an `x-amz-content-sha256` header that only the script adds (`EnquiryForm.astro` lines 98 to 104), and `ts` is empty. CloudFront's custom error responses (`infra/ck-cars-site.yaml` lines 414 to 416) turn a 403 from the function into the site's 404 page.
- **N-31 Third-party script on `/book/`.** `https://www.cdserver1.com/Scripts/iframeResizer.min.js` runs on the page (`book.astro` line 152) with `checkOrigin: false` (line 190). The first audit graded that host's headers F. It is how CDS intends the widget to be embedded.
- **N-32 `amplify.yml` is a leftover** from an earlier hosting attempt. `CLAUDE.md` lists deleting the Amplify app after launch.
- **N-33 The test address stays reachable after launch.** The CloudFront Function redirects only the bare domain to the canonical host. Requests to `dtmb7gakeigm0.cloudfront.net` will keep serving the site. Canonical tags point at www, so the risk is small. A host check in the function would close it.
- **N-34 No CloudFront access logs** are configured in the template, so 404s and traffic can only be seen through Search Console or analytics.
- **N-35 GitHub Actions are pinned to version tags** (`actions/checkout@v4`, `actions/setup-node@v4`, `aws-actions/configure-aws-credentials@v4`), not commit hashes. Common practice; pinning to hashes is stricter.
- **N-36 The WhatsApp button on `/book/` is not guarded.** `book.astro` line 98 builds the link without checking `site.whatsapp`, unlike `Base.astro` and `contact-2.astro`. If the number were removed, the link would break.

## 4. New site: technical reference

### 4.1 Repository map

| Path | What it does |
|---|---|
| `package.json` | Scripts: `dev`, `build` (`astro build && node scripts/optimise-images.mjs`), `preview`. Dependencies: `astro ^7.4.13`, `@astrojs/sitemap ^3.7.6`, `marked ^18.3.0` |
| `astro.config.mjs` | Site URL `https://www.ck-cars.co.uk`, `trailingSlash: 'always'`, sitemap filter, six redirects |
| `src/data/site.js` | Business details, `preview` flag (line 30), CDS widget settings, review links, analytics token, menus, client logos |
| `src/data/fleet.js` | Seven vehicles with galleries and films |
| `src/data/locations.js` | 17 airports, town list grouped by county (merges `towns-new.js` with 20 older Derbyshire towns) |
| `src/data/towns-new.js` | 49 towns with their own text |
| `src/data/clubs.js` | 20 football clubs |
| `src/data/legacy.json` | Text carried from the current site: 56 page bodies, terms, 28 FAQs, one post |
| `src/layouts/Base.astro` | Page shell: head tags, LocalBusiness structured data, header, full-screen menu, call-to-action strip, footer, theme and menu scripts |
| `src/components/` | `EnquiryForm`, `Hero`, `Gallery`, `FleetGrid`, `ClientLogos`, `ReviewLinks`, `TownsByCounty`, `Legacy` (Markdown renderer), `Placeholder`, `Wordmark` |
| `src/pages/` | 28 templates. `[page].astro` builds the legal pages, `/legal/`, `/enquiry-sent/` and `/leicester-chauffeur/` |
| `src/content/blog/` | 12 posts in Markdown plus `_TEMPLATE.md`. A post is published when its date has passed and `draft` is false (`src/content.config.js` line 23) |
| `scripts/optimise-images.mjs` | After the build, makes WebP copies of every JPEG at 480, 800, 1200 and 1600 pixels and adds `srcset` to image tags |
| `infra/ck-cars-site.yaml` | CloudFormation template, 492 lines (section 4.4) |
| `infra/README.md` | Set-up and launch steps for AWS |
| `.github/workflows/deploy.yml` | Deploys on push to `main`, on demand, and daily at 06:17 UTC so scheduled posts publish |
| `amplify.yml` | Leftover |
| `CLAUDE.md`, `README.md` | Brief and editing guide |

### 4.2 Build results (7 December 2026, Node 22)

- `npm ci`: 208 packages, 0 vulnerabilities. `npm outdated`: astro 7.4.13 (latest 7.4.14), @astrojs/sitemap 3.7.6 (3.7.7), marked 18.3.0 (18.4.0).
- `npm run build`: passed. 148 pages built in 1.64 s. `optimise-images: 65 photos, 135 pages updated`.
- 154 HTML files: 148 pages and 6 redirect stubs. No broken internal links or missing assets. No duplicate titles or descriptions. Every page has exactly one H1. All 1,650 image tags have an alt attribute.
- Every page carries `<meta name="robots" content="noindex, nofollow">` while `preview: true`.
- Sitemap: `sitemap-index.xml` and `sitemap-0.xml`, 143 addresses. Excluded by design: `/thank-you/`, `/enquiry-sent/`, `/client-login/`, `/review/`, 404 and the redirect stubs.
- Total words of main content: 91,868.
- Sizes: home page HTML 31 KB, CSS 16 KB, largest JPEG 564 KB (`public/fleet/ford-tourneo-custom/front.jpg`), `public/` 35 MB, `dist/` 61 MB.
- Outside links counted across all pages: cdserver1.com 446 (client portal in header and footer), wa.me 298, Trustpilot 152, Google review link 152, Facebook 151.
- Secrets search: none found. The CDS key in `site.js` is public by design.

### 4.3 Enquiry form: exactly how it works

1. `EnquiryForm.astro` renders a form per type (General, Corporate, Wedding, Events, Tours, Affiliate) with labelled fields, `autocomplete` attributes, a hidden `type`, a hidden `ts` and an off-screen honeypot field `company_website` (`aria-hidden`, `tabindex="-1"`).
2. On submit the script validates, folds `reason` into the message, converts the date to dd.mm.yy, URL-encodes the body, computes its SHA-256, and POSTs to `/api/contact` with headers `content-type`, `accept: application/json` and `x-amz-content-sha256`.
3. CloudFront's `/api/*` behaviour signs the request (origin access control, SigV4) and forwards it to the Lambda function URL, which only accepts signed requests (`AuthType: AWS_IAM`).
4. The function rejects non-POST (405, confirmed live), bodies over 20,000 characters (413), then applies the honeypot and timing checks (silent success), validates name, email and message (400), applies the rate limit (429), builds a plain-text email and sends it with SES. `Reply-To` is the customer's address. On SES failure it returns 502 with a message telling the customer to call.
5. The page shows the returned message. Nothing is stored.

### 4.4 Hosting template (`infra/ck-cars-site.yaml`)

| Resource | Detail |
|---|---|
| `SiteBucket` | Private S3, all public access blocked, AES256 encryption, versioning on, old versions expire after 30 days, retained if the stack is deleted |
| `ViewerRequestFunction` | CloudFront Function: bare domain to www, six redirects (301, cached one hour), adds `index.html` to folder addresses, adds a trailing slash to addresses without one |
| `RateLimitTable` | DynamoDB, pay per request, key `pk` (`<address>#<hour>`), items expire after two hours |
| `SesFromIdentity`, `SesDomainIdentity` | Verifies info@ck-cars.co.uk and the domain with 2048-bit DKIM |
| `ContactFunction` | Lambda, Node.js 22, 256 MB, 10 s timeout, role limited to `ses:SendEmail` and `dynamodb:UpdateItem` on its table |
| `ContactFunctionUrl` | Function URL with IAM auth, callable only by this CloudFront distribution |
| `Distribution` | HTTP/2 and HTTP/3, IPv6, price class 100, redirect to HTTPS, TLS 1.2 (2021 policy) minimum once a certificate is attached, managed caching and security headers policies, custom 404 page for 403 and 404 |
| `DeployRole` | Assumable only by GitHub Actions for `chrisckcars/ck-cars-website` on `refs/heads/main`. Can list, read, write and delete objects in the bucket and create CloudFront invalidations |
| Parameters for launch | `DomainName`, `ApexDomainName`, `CertificateArn` (certificate must be in us-east-1) |

### 4.5 Deploy workflow

Checkout, Node 22, `npm ci`, `npm run build`, assume the AWS role through OIDC, sync `_astro` with a one-year cache, sync `fleet`, `media` and `brand` with a 30-day cache, sync the rest with a five-minute cache, remove old fingerprinted assets, invalidate `/*`. Because photos are cached for 30 days, a replaced photo needs a new file name.

### 4.6 Live test site observations (7 December 2026)

- Response headers on `/`: `cache-control: public, max-age=300`, Brotli compression, HTTP/3, `server: AmazonS3`, last modified 07:53 that morning (the daily build), plus the security headers in N-11.
- No cookies and no local storage entries set on first load. Third-party hosts: `fonts.googleapis.com` and `fonts.gstatic.com` on all pages; `www.openstreetmap.org` on `/contact-2/`; `www.cdserver1.com` and `cds-dogmatix.com` on `/book/`.
- Phone width (375 pixels): no sideways scrolling; "Book", "Get a quote / Book now" and "Call 01530 542123" visible on the first screen; the film does not load; the still image served is `ck-cars-drone-poster.w800.webp`.
- `/book/`: the CDS widget loaded in its frame at 1,360 pixels tall, the resize script ran, and the widget took the dark theme to match the browser.
- `/api/contact` answered a GET with 405 and JSON, so the function is deployed and reachable.
- `/sitemap-index.xml` and `/robots.txt` load. `robots.txt` allows everything and points to the sitemap on the live domain.

### 4.7 Blog posts

| File | Title | Date | State on 7 December 2026 |
|---|---|---|---|
| `what-its-like-to-travel-in-an-electric-chauffeur-car.md` | What It's Like to Travel in an Electric Chauffeur Car | 2026-11-11 | Live |
| `east-midlands-vs-birmingham-airport-from-leicestershire.md` | East Midlands or Birmingham Airport? Choosing from Leicestershire | 2026-11-18 | Live |
| `how-corporate-chauffeur-accounts-work.md` | How Corporate Chauffeur Accounts Work | 2026-11-25 | Live |
| `airport-meet-and-greet-what-to-expect.md` | Airport Meet & Greet: What to Expect From Your Chauffeur | 2026-11-28 | Live |
| `driving-and-parking-at-the-airport-vs-a-chauffeur.md` | Airport Parking vs a Chauffeur: An Honest Comparison | 2026-12-02 | Live |
| `chauffeur-vs-minicab-whats-the-difference.md` | Chauffeur or Minicab? What's the Difference | 2026-12-06 | Live |
| `planning-wedding-transport-timeline.md` | Planning Your Wedding Transport: A Simple Timeline | 2027-01-07 | Scheduled |
| `heathrow-terminals-where-your-chauffeur-meets-you.md` | Flying from Heathrow: Terminals and Meeting Your Chauffeur | 2027-01-21 | Scheduled |
| `prom-cars-a-guide-for-parents.md` | Prom Cars: A Guide for Parents | 2027-02-04 | Scheduled |
| `cruising-from-southampton-from-the-east-midlands.md` | Cruising from Southampton: Getting There from the East Midlands | 2027-02-18 | Scheduled |
| `royal-ascot-from-the-midlands.md` | Getting to Royal Ascot from the Midlands | 2027-03-04 | Scheduled |
| `midlands-events-calendar-chauffeur-guide.md` | The Year's Big Events: A Chauffeur Guide from the Midlands | 2027-03-18 | Scheduled |

The carried-over post `/leicester-chauffeur/` ("The Ultimate Guide to Leicester Chauffeur Services", dated 2025-03-03) is also listed on `/blog/`.

### 4.8 Places, clubs and fleet in the data files

**Airports (17), under `/services-chauffeur/airport-transfers-leicestershire/`:** Birmingham (`airport-transfer-leicestershire-to-birmingham`); Bristol (`airport-transfers-leicestershire-to-bristol`); Cardiff (`airport-transfers-leicestershire-to-cardiff`); East Midlands (`airport-transfers-leicestershire-to-east-midlands`); Edinburgh (`airport-transfers-leicestershire-to-edinburgh`); Glasgow (`airport-transfers-leicestershire-to-glasgow`); Humberside (`airport-transfers-leicestershire-to-humberside`); Leeds Bradford (`airport-transfers-leicestershire-to-leeds-bradford`); Liverpool (`airport-transfers-leicestershire-to-liverpool`); London City (`airport-transfers-leicestershire-to-london-city`); London Gatwick (`airport-transfers-leicestershire-to-london-gatwick`); London Heathrow (`airport-transfers-leicestershire-to-london-heathrow`); London Luton (`airport-transfers-leicestershire-to-london-luton`); London Stansted (`airport-transfers-leicestershire-to-london-stansted`); Manchester (`airport-transfers-leicestershire-to-manchester`); Newcastle (`airport-transfers-leicestershire-to-newcastle`); Southampton (`airport-transfers-leicestershire-to-southampton`).

**Leicestershire & Rutland (28 towns):** Anstey, Ashby-de-la-Zouch, Barrow upon Soar, Birstall, Castle Donington, Coalville, Desford, Enderby, Glenfield, Groby, Hinckley, Ibstock, Kegworth, Kibworth, Leicester, Loughborough, Lutterworth, Market Bosworth, Market Harborough, Measham, Melton Mowbray, Oadby & Wigston, Oakham, Quorn, Rothley, Shepshed, Syston, Woodhouse Eaves.

**Nottinghamshire (12 towns):** Arnold, Beeston, Bingham, Hucknall, Keyworth, Mansfield, Newark, Nottingham, Radcliffe-on-Trent, Ruddington, Southwell, West Bridgford.

**Staffordshire (8 towns):** Burton upon Trent, Lichfield, Rugeley, Stafford, Stone, Tamworth, Tutbury (text carried from the current site), Uttoxeter.

**Warwickshire (2 towns):** Nuneaton, Rugby.

**Derbyshire (19 towns):** Alfreton (text carried from the current site), Ashbourne (text carried from the current site), Bakewell (text carried from the current site), Belper (text carried from the current site), Borrowash (text carried from the current site), Chesterfield (text carried from the current site), Derby (text carried from the current site), Dronfield (text carried from the current site), Etwall (text carried from the current site), Ilkeston (text carried from the current site), Long Eaton (text carried from the current site), Matlock (text carried from the current site), Melbourne (text carried from the current site), Mickleover (text carried from the current site), Repton (text carried from the current site), Ripley (text carried from the current site), Sandiacre (text carried from the current site), Swadlincote (text carried from the current site), Willington (text carried from the current site).

**Football clubs (20), under `/services-chauffeur/sports-events-chauffeur-service/`:**

| Club | Ground | City | Address ending |
|---|---|---|---|
| Arsenal | Emirates Stadium | London | `sports-event-travel-arsenal` |
| Aston Villa | Villa Park | Birmingham | `sports-event-travel-aston-villa` |
| Burton Albion | Pirelli Stadium | Burton upon Trent | `sorts-event-travel-burton-albion` |
| Chelsea FC | Stamford Bridge | London | `sports-event-travel-chelsea-fc` |
| Chesterfield FC | SMH Group Stadium | Chesterfield | `sports-event-travel-chesterfield-fc` |
| Coventry City | Coventry Building Society Arena | Coventry | `sports-event-travel-coventry-city` |
| Derby County | Pride Park | Derby | `sports-event-travel-derby-county` |
| Everton | Hill Dickinson Stadium | Liverpool | `sports-event-travel-everton` |
| Leicester City | King Power Stadium | Leicester | `sports-event-travel-leicester-city` |
| Liverpool FC | Anfield | Liverpool | `sport-event-travel-liverpool-fc` |
| Manchester City | Etihad Stadium | Manchester | `sports-event-travel-manchester-city` |
| Manchester United | Old Trafford | Manchester | `sport-event-travel-manchester-united` |
| Mansfield Town | One Call Stadium | Mansfield | `sports-event-travel-mansfield-town` |
| Newcastle United | St James' Park | Newcastle | `sport-event-travel-newcastle-utd` |
| Nottingham Forest | City Ground | Nottingham | `sport-event-travel-nottingham-forest` |
| Notts County | Meadow Lane | Nottingham | `sports-event-travel-notts-county` |
| Port Vale | Vale Park | Stoke-on-Trent | `sport-event-travel-port-vale` |
| Stoke City | bet365 Stadium | Stoke-on-Trent | `sport-event-travel-stoke-city` |
| Tottenham Hotspur | Tottenham Hotspur Stadium | London | `sport-event-travel-tottenham-hotspur` |
| West Ham United | London Stadium | London | `sport-event-travel-west-ham` |

**Fleet (7), under `/home-3/`:**

| Vehicle | Address ending | Category | Passengers | Luggage | Status | Gallery photos |
|---|---|---|---|---|---|---|
| BMW i7 M70 xDrive | `bmw-i7-m70-xdrive` | Flagship electric saloon | 3 | 3 medium, or 2 medium + hand luggage | live | 14 |
| Mercedes-Benz S580e | `mercedes-benz-s580e` | Executive saloon | 3 | 2 medium, or 1 medium + hand luggage | live | 3 |
| Mercedes-Benz V-Class VIP | `mercedes-benz-v-class-vip` | VIP people carrier | 6 | 6 cases | live | 11 |
| Tesla Model Y Long Range | `tesla-model-y-long-range-awd` | Electric executive SUV | 3 | 3 medium + hand luggage | live | 5 |
| Ford Tourneo Custom (2026) | `ford-tourneo-custom` | Group transport | 8 | 8 cases + hand luggage | live | 3 |
| Ford Tourneo Custom (2022) | `ford-tourneo-custom-2022` | Group transport | 8 | 8 cases + hand luggage | live | 5 |
| BMW i7 (2027 model) | `bmw-i7-lci` | Flagship electric saloon | 3 | 3 medium, or 2 medium + hand luggage | coming | 11 |

### 4.9 Titles and descriptions over the usual limits

**Titles over 60 characters (14):**

- 65 characters: "CK Cars | Executive chauffeurs in Leicestershire and the Midlands" (`/`)
- 66 characters: "Chauffeur Affiliate & Subcontract Partner, East Midlands | CK Cars" (`/affiliate-partners/`)
- 66 characters: "Airport Meet & Greet: What to Expect From Your Chauffeur | CK Cars" (`/blog/airport-meet-and-greet-what-to-expect/`)
- 62 characters: "Airport Parking vs a Chauffeur: An Honest Comparison | CK Cars" (`/blog/driving-and-parking-at-the-airport-vs-a-chauffeur/`)
- 75 characters: "East Midlands or Birmingham Airport? Choosing from Leicestershire | CK Cars" (`/blog/east-midlands-vs-birmingham-airport-from-leicestershire/`)
- 63 characters: "What It's Like to Travel in an Electric Chauffeur Car | CK Cars" (`/blog/what-its-like-to-travel-in-an-electric-chauffeur-car/`)
- 64 characters: "Chauffeur to London from Leicester, Nottingham & Derby | CK Cars" (`/chauffeur-to-london/`)
- 63 characters: "Corporate Chauffeur Service Leicestershire & Midlands | CK Cars" (`/corporate-travel/`)
- 61 characters: "Cruise Port Transfers: Southampton, Dover & Harwich | CK Cars" (`/cruise-transfers/`)
- 61 characters: "Event Chauffeur Hire: Royal Ascot, Sport & VIP Days | CK Cars" (`/events/`)
- 64 characters: "About CK Cars: Chauffeurs in Coalville, Leicestershire | CK Cars" (`/home-3/about-us/`)
- 62 characters: "Executive Chauffeur Fleet: BMW i7, S-Class & V-Class | CK Cars" (`/our-fleet/`)
- 61 characters: "Airport Transfers Leicestershire to London Heathrow | CK Cars" (`/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-london-heathrow/`)
- 61 characters: "Airport Transfers Leicestershire to London Stansted | CK Cars" (`/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-london-stansted/`)

**Descriptions over 160 characters (39):**

- 188 characters: `/affiliate-partners/`
- 175 characters: `/blog/chauffeur-vs-minicab-whats-the-difference/`
- 166 characters: `/chauffeur-to-london/`
- 175 characters: `/cruise-transfers/`
- 256 characters: `/home-3/bmw-i7-lci/`
- 174 characters: `/home-3/bmw-i7-m70-xdrive/`
- 173 characters: `/home-3/mercedes-benz-s580e/`
- 180 characters: `/home-3/mercedes-benz-v-class-vip/`
- 201 characters: `/home-3/tesla-model-y-long-range-awd/`
- 187 characters: `/private-aviation/`
- 184 characters: `/prom-cars/`
- 173 characters: `/services-chauffeur/airport-transfers-leicestershire/`
- 171 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-alfreton/`
- 172 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-ashbourne/`
- 171 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-bakewell/`
- 161 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-barrow-upon-soar/`
- 169 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-belper/`
- 172 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-borrowash/`
- 175 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-chesterfield/`
- 168 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-derby/`
- 172 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-dronfield/`
- 165 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-hucknall/`
- 171 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-ilkeston/`
- 170 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-kegworth/`
- 174 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-leicester/`
- 173 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-long-eaton/`
- 166 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-loughborough/`
- 170 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-matlock/`
- 172 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-melbourne/`
- 173 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-mickleover/`
- 176 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-nottingham/`
- 167 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-quorn/`
- 169 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-repton/`
- 169 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-ripley/`
- 172 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-sandiacre/`
- 174 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-swadlincote/`
- 170 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-tutbury/`
- 173 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-willington/`
- 169 characters: `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-etwall/`

**Pages under 250 words of main content:** `/404.html` (16); `/blog/airport-meet-and-greet-what-to-expect/` (240); `/client-login/` (32); `/cookie-policy/` (128); `/enquiry-sent/` (22); `/home-3/about-us/` (242); `/home-3/bmw-i7-lci/` (218); `/home-3/bmw-i7-m70-xdrive/` (162); `/home-3/ford-tourneo-custom-2022/` (133); `/home-3/ford-tourneo-custom/` (136); `/home-3/mercedes-benz-s580e/` (144); `/home-3/mercedes-benz-v-class-vip/` (133); `/home-3/tesla-model-y-long-range-awd/` (157); `/legal/` (75); `/privacy-policy/` (226); `/review/` (90); `/services-chauffeur/` (135); `/services-chauffeur/airport-transfers-leicestershire/` (234); `/services-chauffeur/sports-events-chauffeur-service/` (163); `/thank-you/` (52).

### 4.10 Every page in the build

Columns: address, title, title length, description length, words of main content, image tags, structured data blocks.

| Address | Title | Title len | Desc len | Words | Images | JSON-LD |
|---|---|---|---|---|---|---|
| `/` | CK Cars / Executive chauffeurs in Leicestershire and the Midlands | 65 | 143 | 503 | 16 | 1 |
| `/404.html` | Page Not Found / CK Cars | 24 | 29 | 16 | 4 | 1 |
| `/affiliate-partners/` | Chauffeur Affiliate & Subcontract Partner, East Midlands / CK Cars | 66 | 188 | 1009 | 12 | 2 |
| `/blog/` | Blog / CK Cars | 14 | 83 | 297 | 9 | 2 |
| `/blog/airport-meet-and-greet-what-to-expect/` | Airport Meet & Greet: What to Expect From Your Chauffeur / CK Cars | 66 | 132 | 240 | 4 | 3 |
| `/blog/chauffeur-vs-minicab-whats-the-difference/` | Chauffeur or Minicab? What's the Difference / CK Cars | 53 | 175 | 837 | 5 | 3 |
| `/blog/driving-and-parking-at-the-airport-vs-a-chauffeur/` | Airport Parking vs a Chauffeur: An Honest Comparison / CK Cars | 62 | 157 | 674 | 5 | 3 |
| `/blog/east-midlands-vs-birmingham-airport-from-leicestershire/` | East Midlands or Birmingham Airport? Choosing from Leicestershire / CK Cars | 75 | 145 | 497 | 5 | 3 |
| `/blog/how-corporate-chauffeur-accounts-work/` | How Corporate Chauffeur Accounts Work / CK Cars | 47 | 149 | 476 | 5 | 3 |
| `/blog/what-its-like-to-travel-in-an-electric-chauffeur-car/` | What It's Like to Travel in an Electric Chauffeur Car / CK Cars | 63 | 153 | 383 | 5 | 3 |
| `/book/` | Book a Chauffeur Online: Instant Fixed-Price Quote / CK Cars | 60 | 149 | 487 | 6 | 1 |
| `/chauffeur-to-london/` | Chauffeur to London from Leicester, Nottingham & Derby / CK Cars | 64 | 166 | 972 | 12 | 2 |
| `/client-login/` | Client Login / CK Cars | 22 | 53 | 32 | 4 | 1 |
| `/contact-2/` | Contact CK Cars, Chauffeurs in Coalville / CK Cars | 50 | 152 | 487 | 5 | 2 |
| `/cookie-policy/` | Cookie Policy / CK Cars | 23 | 52 | 128 | 4 | 1 |
| `/corporate-travel/` | Corporate Chauffeur Service Leicestershire & Midlands / CK Cars | 63 | 152 | 1008 | 5 | 2 |
| `/cruise-transfers/` | Cruise Port Transfers: Southampton, Dover & Harwich / CK Cars | 61 | 175 | 1076 | 12 | 2 |
| `/enquiry-sent/` | Message Sent / CK Cars | 22 | 71 | 22 | 4 | 1 |
| `/events/` | Event Chauffeur Hire: Royal Ascot, Sport & VIP Days / CK Cars | 61 | 136 | 272 | 6 | 2 |
| `/frequently-asked-questions/` | Chauffeur FAQs: Booking, Airports & Payment / CK Cars | 53 | 124 | 998 | 4 | 3 |
| `/home-3/about-us/` | About CK Cars: Chauffeurs in Coalville, Leicestershire / CK Cars | 64 | 146 | 242 | 6 | 2 |
| `/home-3/bmw-i7-lci/` | BMW i7 (2027 model) Chauffeur / CK Cars | 39 | 256 | 218 | 27 | 2 |
| `/home-3/bmw-i7-m70-xdrive/` | BMW i7 M70 xDrive Chauffeur / CK Cars | 37 | 174 | 162 | 36 | 2 |
| `/home-3/ford-tourneo-custom-2022/` | Ford Tourneo Custom (2022) Chauffeur / CK Cars | 46 | 158 | 133 | 18 | 2 |
| `/home-3/ford-tourneo-custom/` | Ford Tourneo Custom (2026) Chauffeur / CK Cars | 46 | 142 | 136 | 14 | 2 |
| `/home-3/mercedes-benz-s580e/` | Mercedes-Benz S580e Chauffeur / CK Cars | 39 | 173 | 144 | 11 | 2 |
| `/home-3/mercedes-benz-v-class-vip/` | Mercedes-Benz V-Class VIP Chauffeur / CK Cars | 45 | 180 | 133 | 30 | 2 |
| `/home-3/tesla-model-y-long-range-awd/` | Tesla Model Y Long Range Chauffeur / CK Cars | 44 | 201 | 157 | 18 | 2 |
| `/legal/` | Company Details / CK Cars | 25 | 54 | 75 | 4 | 1 |
| `/leicester-chauffeur/` | The Ultimate Guide to Leicester Chauffeur Services / CK Cars | 60 | 109 | 958 | 4 | 2 |
| `/our-fleet/` | Executive Chauffeur Fleet: BMW i7, S-Class & V-Class / CK Cars | 62 | 156 | 284 | 12 | 2 |
| `/privacy-policy/` | Privacy Policy / CK Cars | 24 | 53 | 226 | 4 | 1 |
| `/private-aviation/` | Private Jet Terminal Chauffeurs, East Midlands / CK Cars | 56 | 187 | 961 | 12 | 2 |
| `/prom-cars/` | Prom Car Hire Leicestershire & East Midlands / CK Cars | 54 | 184 | 657 | 5 | 2 |
| `/review/` | Leave a Review / CK Cars | 24 | 91 | 90 | 4 | 1 |
| `/services-chauffeur/` | Chauffeur Services Leicestershire & the Midlands / CK Cars | 58 | 124 | 135 | 5 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/` | Chauffeur Airport Transfers Leicestershire / CK Cars | 52 | 173 | 234 | 5 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-alfreton/` | Airport Transfer Alfreton / CK Cars | 35 | 171 | 803 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-anstey/` | Chauffeur & Airport Transfers Anstey / CK Cars | 46 | 157 | 636 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-arnold/` | Chauffeur & Airport Transfers Arnold / CK Cars | 46 | 145 | 634 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-ashbourne/` | Airport Transfer Ashbourne / CK Cars | 36 | 172 | 813 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-ashby-de-la-zouch/` | Chauffeur & Airport Transfers Ashby-de-la-Zouch / CK Cars | 57 | 148 | 652 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-bakewell/` | Airport Transfer Bakewell / CK Cars | 35 | 171 | 830 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-barrow-upon-soar/` | Chauffeur & Airport Transfers Barrow upon Soar / CK Cars | 56 | 161 | 637 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-beeston/` | Chauffeur & Airport Transfers Beeston / CK Cars | 47 | 142 | 641 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-belper/` | Airport Transfer Belper / CK Cars | 33 | 169 | 797 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-bingham/` | Chauffeur & Airport Transfers Bingham / CK Cars | 47 | 155 | 633 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-birstall/` | Chauffeur & Airport Transfers Birstall / CK Cars | 48 | 143 | 622 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-borrowash/` | Airport Transfer Borrowash / CK Cars | 36 | 172 | 786 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-burton-upon-trent/` | Chauffeur & Airport Transfers Burton upon Trent / CK Cars | 57 | 158 | 670 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-castle-donington/` | Chauffeur & Airport Transfers Castle Donington / CK Cars | 56 | 125 | 687 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-chesterfield/` | Airport Transfer Chesterfield / CK Cars | 39 | 175 | 827 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-coalville/` | Chauffeur & Airport Transfers Coalville / CK Cars | 49 | 160 | 654 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-derby/` | Airport Transfer Derby / CK Cars | 32 | 168 | 836 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-desford/` | Chauffeur & Airport Transfers Desford / CK Cars | 47 | 146 | 636 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-dronfield/` | Airport Transfer Dronfield / CK Cars | 36 | 172 | 796 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-enderby/` | Chauffeur & Airport Transfers Enderby / CK Cars | 47 | 158 | 665 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-glenfield/` | Chauffeur & Airport Transfers Glenfield / CK Cars | 49 | 146 | 634 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-groby/` | Chauffeur & Airport Transfers Groby / CK Cars | 45 | 156 | 639 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-hinckley/` | Chauffeur & Airport Transfers Hinckley / CK Cars | 48 | 158 | 669 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-hucknall/` | Chauffeur & Airport Transfers Hucknall / CK Cars | 48 | 165 | 655 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-ibstock/` | Chauffeur & Airport Transfers Ibstock / CK Cars | 47 | 155 | 632 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-ilkeston/` | Airport Transfer Ilkeston / CK Cars | 35 | 171 | 774 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-kegworth/` | Chauffeur & Airport Transfers Kegworth / CK Cars | 48 | 170 | 672 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-keyworth/` | Chauffeur & Airport Transfers Keyworth / CK Cars | 48 | 133 | 623 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-kibworth/` | Chauffeur & Airport Transfers Kibworth / CK Cars | 48 | 155 | 654 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-leicester/` | Chauffeur & Airport Transfers Leicester / CK Cars | 49 | 174 | 766 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-leicestershire-to-birmingham/` | Airport Transfer Leicestershire to Birmingham / CK Cars | 55 | 139 | 736 | 12 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-lichfield/` | Chauffeur & Airport Transfers Lichfield / CK Cars | 49 | 140 | 639 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-long-eaton/` | Airport Transfer Long Eaton / CK Cars | 37 | 173 | 797 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-loughborough/` | Chauffeur & Airport Transfers Loughborough / CK Cars | 52 | 166 | 736 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-lutterworth/` | Chauffeur & Airport Transfers Lutterworth / CK Cars | 51 | 151 | 651 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-mansfield/` | Chauffeur & Airport Transfers Mansfield / CK Cars | 49 | 144 | 644 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-market-bosworth/` | Chauffeur & Airport Transfers Market Bosworth / CK Cars | 55 | 144 | 659 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-market-harborough/` | Chauffeur & Airport Transfers Market Harborough / CK Cars | 57 | 142 | 697 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-matlock/` | Airport Transfer Matlock / CK Cars | 34 | 170 | 817 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-measham/` | Chauffeur & Airport Transfers Measham / CK Cars | 47 | 137 | 626 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-melbourne/` | Airport Transfer Melbourne / CK Cars | 36 | 172 | 798 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-melton-mowbray/` | Chauffeur & Airport Transfers Melton Mowbray / CK Cars | 54 | 154 | 677 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-mickleover/` | Airport Transfer Mickleover / CK Cars | 37 | 173 | 786 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-newark/` | Chauffeur & Airport Transfers Newark / CK Cars | 46 | 137 | 643 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-nottingham/` | Chauffeur & Airport Transfers Nottingham / CK Cars | 50 | 176 | 687 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-nuneaton/` | Chauffeur & Airport Transfers Nuneaton / CK Cars | 48 | 124 | 649 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-oadby-and-wigston/` | Chauffeur & Airport Transfers Oadby & Wigston / CK Cars | 55 | 142 | 665 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-oakham/` | Chauffeur & Airport Transfers Oakham / CK Cars | 46 | 131 | 645 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-quorn/` | Chauffeur & Airport Transfers Quorn / CK Cars | 45 | 167 | 661 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-radcliffe-on-trent/` | Chauffeur & Airport Transfers Radcliffe-on-Trent / CK Cars | 58 | 142 | 637 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-repton/` | Airport Transfer Repton / CK Cars | 33 | 169 | 779 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-ripley/` | Airport Transfer Ripley / CK Cars | 33 | 169 | 796 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-rothley/` | Chauffeur & Airport Transfers Rothley / CK Cars | 47 | 153 | 647 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-ruddington/` | Chauffeur & Airport Transfers Ruddington / CK Cars | 50 | 140 | 627 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-rugby/` | Chauffeur & Airport Transfers Rugby / CK Cars | 45 | 133 | 645 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-rugeley/` | Chauffeur & Airport Transfers Rugeley / CK Cars | 47 | 146 | 630 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-sandiacre/` | Airport Transfer Sandiacre / CK Cars | 36 | 172 | 781 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-shepshed/` | Chauffeur & Airport Transfers Shepshed / CK Cars | 48 | 155 | 646 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-southwell/` | Chauffeur & Airport Transfers Southwell / CK Cars | 49 | 127 | 632 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-stafford/` | Chauffeur & Airport Transfers Stafford / CK Cars | 48 | 145 | 632 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-stone/` | Chauffeur & Airport Transfers Stone / CK Cars | 45 | 129 | 620 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-swadlincote/` | Airport Transfer Swadlincote / CK Cars | 38 | 174 | 785 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-syston/` | Chauffeur & Airport Transfers Syston / CK Cars | 46 | 152 | 635 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-tamworth/` | Chauffeur & Airport Transfers Tamworth / CK Cars | 48 | 144 | 630 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-tutbury/` | Airport Transfer Tutbury / CK Cars | 34 | 170 | 781 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-uttoxeter/` | Chauffeur & Airport Transfers Uttoxeter / CK Cars | 49 | 137 | 625 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-west-bridgford/` | Chauffeur & Airport Transfers West Bridgford / CK Cars | 54 | 133 | 653 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-willington/` | Airport Transfer Willington / CK Cars | 37 | 173 | 776 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfer-woodhouse-eaves/` | Chauffeur & Airport Transfers Woodhouse Eaves / CK Cars | 55 | 153 | 638 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-etwall/` | Airport Transfers Etwall / CK Cars | 34 | 169 | 760 | 12 | 3 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-bristol/` | Airport Transfers Leicestershire to Bristol / CK Cars | 53 | 136 | 700 | 12 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-cardiff/` | Airport Transfers Leicestershire to Cardiff / CK Cars | 53 | 136 | 702 | 12 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-east-midlands/` | Airport Transfers Leicestershire to East Midlands / CK Cars | 59 | 142 | 757 | 12 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-edinburgh/` | Airport Transfers Leicestershire to Edinburgh / CK Cars | 55 | 138 | 694 | 12 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-glasgow/` | Airport Transfers Leicestershire to Glasgow / CK Cars | 53 | 136 | 704 | 12 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-humberside/` | Airport Transfers Leicestershire to Humberside / CK Cars | 56 | 139 | 688 | 12 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-leeds-bradford/` | Airport Transfers Leicestershire to Leeds Bradford / CK Cars | 60 | 143 | 694 | 12 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-liverpool/` | Airport Transfers Leicestershire to Liverpool / CK Cars | 55 | 138 | 715 | 12 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-london-city/` | Airport Transfers Leicestershire to London City / CK Cars | 57 | 140 | 716 | 12 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-london-gatwick/` | Airport Transfers Leicestershire to London Gatwick / CK Cars | 60 | 143 | 736 | 12 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-london-heathrow/` | Airport Transfers Leicestershire to London Heathrow / CK Cars | 61 | 144 | 751 | 12 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-london-luton/` | Airport Transfers Leicestershire to London Luton / CK Cars | 58 | 141 | 726 | 12 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-london-stansted/` | Airport Transfers Leicestershire to London Stansted / CK Cars | 61 | 144 | 720 | 12 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-manchester/` | Airport Transfers Leicestershire to Manchester / CK Cars | 56 | 139 | 726 | 12 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-newcastle/` | Airport Transfers Leicestershire to Newcastle / CK Cars | 55 | 138 | 703 | 12 | 2 |
| `/services-chauffeur/airport-transfers-leicestershire/airport-transfers-leicestershire-to-southampton/` | Airport Transfers Leicestershire to Southampton / CK Cars | 57 | 140 | 695 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/` | Sports & Event Chauffeur Service / CK Cars | 42 | 144 | 163 | 4 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sorts-event-travel-burton-albion/` | Sports & Event Travel – Burton Albion / CK Cars | 47 | 138 | 654 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sport-event-travel-liverpool-fc/` | Sports & Event Travel – Liverpool FC / CK Cars | 46 | 129 | 738 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sport-event-travel-manchester-united/` | Sports & Event Travel – Manchester United / CK Cars | 51 | 139 | 735 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sport-event-travel-newcastle-utd/` | Sports & Event Travel – Newcastle United / CK Cars | 50 | 140 | 723 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sport-event-travel-nottingham-forest/` | Sports & Event Travel – Nottingham Forest / CK Cars | 51 | 138 | 773 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sport-event-travel-port-vale/` | Sports & Event Travel – Port Vale / CK Cars | 43 | 128 | 707 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sport-event-travel-stoke-city/` | Sports & Event Travel – Stoke City / CK Cars | 44 | 134 | 728 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sport-event-travel-tottenham-hotspur/` | Sports & Event Travel – Tottenham Hotspur / CK Cars | 51 | 152 | 726 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sport-event-travel-west-ham/` | Sports & Event Travel – West Ham United / CK Cars | 49 | 139 | 700 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sports-event-travel-arsenal/` | Sports & Event Travel – Arsenal / CK Cars | 41 | 133 | 652 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sports-event-travel-aston-villa/` | Sports & Event Travel – Aston Villa / CK Cars | 45 | 131 | 647 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sports-event-travel-chelsea-fc/` | Sports & Event Travel – Chelsea FC / CK Cars | 44 | 135 | 648 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sports-event-travel-chesterfield-fc/` | Sports & Event Travel – Chesterfield FC / CK Cars | 49 | 142 | 646 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sports-event-travel-coventry-city/` | Sports & Event Travel – Coventry City / CK Cars | 47 | 154 | 741 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sports-event-travel-derby-county/` | Sports & Event Travel – Derby County / CK Cars | 46 | 132 | 750 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sports-event-travel-everton/` | Sports & Event Travel – Everton / CK Cars | 41 | 139 | 425 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sports-event-travel-leicester-city/` | Sports & Event Travel – Leicester City / CK Cars | 48 | 142 | 744 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sports-event-travel-manchester-city/` | Sports & Event Travel – Manchester City / CK Cars | 49 | 139 | 704 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sports-event-travel-mansfield-town/` | Sports & Event Travel – Mansfield Town / CK Cars | 48 | 140 | 728 | 12 | 2 |
| `/services-chauffeur/sports-events-chauffeur-service/sports-event-travel-notts-county/` | Sports & Event Travel – Notts County / CK Cars | 46 | 133 | 741 | 12 | 2 |
| `/terms-conditions/` | Terms & Conditions / CK Cars | 28 | 57 | 660 | 4 | 1 |
| `/thank-you/` | Thank You / CK Cars | 19 | 35 | 52 | 4 | 1 |
| `/tours/` | Chauffeur Tours of Leicestershire / CK Cars | 43 | 159 | 811 | 8 | 2 |
| `/weddings/` | Wedding Car Hire Leicestershire & East Midlands / CK Cars | 57 | 131 | 945 | 11 | 2 |

**Redirect stubs (6):**

- `/airport-transfers-leicestershire/` forwards to `/services-chauffeur/airport-transfers-leicestershire/`
- `/chauffeur-in-leicestershire/` forwards to `/`
- `/chauffeur-leicester/` forwards to `/`
- `/leicestershire-chauffeur/` forwards to `/`
- `/privacy-policy-2/` forwards to `/privacy-policy/`
- `/services-chauffeur/about-2/` forwards to `/home-3/about-us/`

## 5. New site: what is good and should be kept

- Static build with no server-side code on page views, no database, no logins.
- Three dependencies, current, no known vulnerabilities.
- Private bucket, HTTPS only, short-lived deploy credentials, least-privilege roles, 30 days of file versions.
- `preview` flag that hides the test site from search engines and holds back unapproved client logos.
- Every address from the current site preserved or redirected, including the misspelt `sorts-event-travel-burton-albion`.
- Unique titles and descriptions on all 148 pages, one H1 each, LocalBusiness, BreadcrumbList, Service and BlogPosting structured data, no self-serving review stars.
- Tap-to-call, email and WhatsApp links on every page; one booking route; enquiry forms tailored to weddings, corporate, events, tours and affiliates, each with a privacy line.
- Honeypot instead of a visible puzzle; labelled fields; `autocomplete` attributes.
- Responsive WebP images; film only on large screens after load and never with data saver on.
- No cookies; a map without a pin; cookie-free analytics planned.
- Reduced-motion support, text contrast between 4.8 and 13.4 to 1 on the pairs measured, dark mode.
- The stale fleet names and misspelt testimonials on the current site's hidden pages were not carried into `legacy.json`.
- Twelve original articles, six live and six scheduled (section 4 lists them).

## 6. WhatsApp

- **Implementation.** `site.whatsapp = '441530542123'` (`src/data/site.js` line 10). Links are built as `https://wa.me/${site.whatsapp}` in `src/layouts/Base.astro` line 11 (menu, line 135; footer, line 189), `src/pages/contact-2.astro` line 8 ("Message us", line 25) and `src/pages/book.astro` line 98 ("WhatsApp us"). 298 links across the built pages. No widget, script, key, pre-filled text, `target` or `rel`.
- **Format.** Correct. WhatsApp's help page asks for the full international number with no plus sign, brackets, dashes or leading zeros.
- **Text that promises WhatsApp.** `corporate-travel.astro` (two places), `cruise-transfers.astro`, `affiliate-partners.astro` (two places), `book.astro`, the contact page's description, and the blog post `how-corporate-chauffeur-accounts-work.md`.
- **The dependency.** The number is a landline. WhatsApp's help pages say landlines are supported only on the WhatsApp Business app and are registered with "Call me", an automated call that reads a six-digit code. VoIP numbers are listed as unsupported. Click to chat needs an active WhatsApp account on the number. Whether this number is registered is unknown; the owner did not know on 7 December 2026.
- **Could not be checked from outside.** The `wa.me` page does not allow automated reading, and its content does not reveal registration in any case.
- **Three outcomes.** Registered and monitored: works. Not registered: the customer sees an error. Registered on an unmonitored device: the message shows as delivered and is never answered.
- **Test.** From a phone that is not the business's, open the test site's contact page, tap "Message us", check the chat opens to +44 1530 542123, send "Website test", confirm receipt and who saw it. Repeat from a laptop using the "WhatsApp us" button on `/book/`.
- **If not registered.** Install WhatsApp Business on the phone that will answer, enter the landline, choose "Call me", answer the landline in person. Meta's developer guidance for fixed lines is to make sure the line can take the call and to disable call forwarding and menu systems. If the landline is on a digital (internet) phone service it may be refused. Fallback: a mobile number in `site.js`.
- **Improvements.** A pre-filled message (`?text=` with URL-encoded text) so website chats are recognisable; one helper for all links; WhatsApp beside "Call" in the call-to-action strip and near the top of the contact page; business profile, hours, greeting and away message in the app; the WhatsApp link on the Google Business Profile; WhatsApp named in the privacy policy; counting link clicks once analytics is on.
- **Review requests.** A comment at the top of `src/pages/review.astro` says the page "works with a WhatsApp template's dynamic URL button" and accepts `?n=Name` to greet the customer. Templates belong to the WhatsApp Business Platform (the API), a separate set-up from the app. Nothing in the repository sends messages. If the number moves to the Platform, confirm with the provider how incoming chats reach a person.
- **Current site.** No WhatsApp link on any of its 76 pages.

## 7. Current site: reference

Full evidence is in appendices A to D. Summary of the state on 7 December 2026:

- **Platform.** WordPress 7.1.5, Divi 4.27.9, jQuery 3.7.1. Plug-ins seen: Yoast SEO 29.0, Schema and Structured Data for WP 1.71.1, Supreme Modules for Divi 2.5.65, Flip Cards Module Divi 0.9.5, WP Carousel Pro 4.2.2 (latest 5.1.1), MonsterInsights 11.3.0, Trustindex Google reviews widget, LiteSpeed Cache.
- **Pages.** 76 live: 10 core, 4 fleet, 5 posts, 17 airport routes, 20 towns, 20 clubs. 57 of them were missed by the first audit.
- **Content.** 86,745 words. Four posts copied from Wikipedia (13,124 words, 951 Wikipedia links, 62 image tags pointing at Wikimedia). One AI-written post (976 words).
- **On-page.** No "CK Cars" in any title; 65 pages without a description; 67 without exactly one H1; 5 sharing the home title; 500 of 2,191 images with empty alt text and 45 with none.
- **Structure.** Town pages are orphans. Airport route pages are linked only by script. The FAQ page is linked from nowhere. `/home-3/about-us/` is an empty indexable page. "Our Fleet" in the menu is a dead link. `page-sitemap.xml` returns a critical error.
- **Reliability.** Database connection errors and a critical error on four consecutive requests on 7 December 2026 at about 23:05 UTC, recovering within minutes. The host firewall blocked the auditor's connection on 5 December after about 15 rapid requests.
- **Booking.** Three destinations. Home page "Book Your Trip Now" goes to the newer widget; the 57 hidden pages' "Book Your Trip Now" goes to the older WebBooking5 form; "Book Your Ride" and "Reserve Your Date" go to the contact page.
- **Contact.** No tel, mailto or WhatsApp links. Divi form with name, email, message and an unlabelled maths question; reCAPTCHA v3 also loaded; submissions emailed by WordPress and not stored.
- **Privacy.** GA4 `G-0Q0EKELWD5` sets `_ga` cookies with no consent. Default WordPress privacy policy. Company not named.
- **Security.** Headers grade F. HTTPS grade A. "admin" username exposed. XML-RPC advertised.
- **Email.** See section 9 for the DNS records.
- **Speed (phone).** Home 51, Derby town page 67, Contact 75, BMW i7 page 59. Details in appendix B.
- **Scores from the first audit, out of 10.** SEO 3, privacy and legal 3, performance 3, booking and forms 4, accessibility 4, local search and reviews 4, integrations 5, security 5.
- **Findings from the first audit.** 105: 1 critical, 22 high, 45 medium, 26 low, 11 information. By area: SEO 17, booking 15, legal 15, integrations and security 25, performance and accessibility 23, off-site 10.

## 8. Comparison: each finding on the current site and its status on the new site

| # | Current site | New site | Status |
|---|---|---|---|
| 1 | Four posts copied from Wikipedia (SEO-1) | Removed; addresses redirect | Fixed |
| 2 | Fifth post is unedited AI text (SEO-6) | Kept at `/leicester-chauffeur/`, renders badly (N-07) | Not fixed |
| 3 | Form enquiries can vanish (BKG-2, SEC-2) | Clear messages and direct delivery, but N-02 to N-05 | Partly fixed |
| 4 | No tap-to-call, no hours (BKG-1, A11Y-9) | Tel links everywhere; hours on contact page | Fixed |
| 5 | Three booking routes, two systems (BKG-3, BKG-4, INT-2) | One route | Fixed |
| 6 | Client portal in a frame (BKG-9, SEC-8) | Plain link | Fixed |
| 7 | Analytics cookies before consent (LEG-1) | No cookies | Fixed |
| 8 | Default privacy policy (LEG-2) | Draft with gaps (N-08) | Partly fixed |
| 9 | Company not named (LEG-3, OFF-8) | Named on every page | Fixed |
| 10 | Terms problems (LEG-6, LEG-7, LEG-9) | Unchanged (N-08) | Not fixed |
| 11 | Page sitemap broken (SEO-5) | Working sitemap, 143 addresses | Fixed |
| 12 | Shared titles, no brand, multiple H1s (SEO-2, SEO-11, A11Y-5) | Unique titles with brand, one H1 | Fixed |
| 13 | No wedding or corporate pages (SEO-3) | Dedicated pages | Fixed |
| 14 | 57 hidden pages with no descriptions, stale fleet, old booking form (re-review) | Linked, described, current fleet, one booking route | Fixed |
| 15 | Wrong and thin structured data (SEO-8) | LocalBusiness and more | Fixed |
| 16 | Slow, jumping pages on phones (PERF-1 to PERF-3, BKG-5) | 95 to 99 performance, no layout shift | Fixed |
| 17 | Unlabelled maths question, script-only footer links, zoom blocked (A11Y-1 to A11Y-3) | None of these | Fixed |
| 18 | Moving content with no pause (A11Y-6) | Carousel gone; slideshows and film remain (N-17) | Partly fixed |
| 19 | Static Trustpilot picture (LEG-10, OFF-7) | Typed number (N-12) | Partly fixed |
| 20 | No security headers (SEC-5) | Four of six, grade B (N-11) | Partly fixed |
| 21 | WordPress and plug-in upkeep, exposed login (SEC-4, SEC-6, SEC-7, SEC-10, SEC-11, INT-3, INT-5) | No WordPress | Fixed |
| 22 | Firewall blocks visitors; errors under light load (SEC-9, BKG-12, PERF-4, re-review) | CloudFront, static files | Fixed |
| 23 | Five Google font families (INT-6, PERF-5) | Two, still from Google (N-21) | Partly fixed |
| 24 | Nothing measured (BKG-10) | No analytics on (N-10) | Not fixed |
| 25 | Booking pages unbranded, no terms (BKG-7, LEG-4) | Branded page; no terms link (N-19) | Partly fixed |
| 26 | Nothing on accessibility or assistance dogs (LEG-13) | Still nothing (N-20) | Not fixed |
| 27 | Empty About page, dead fleet link, thin archives (SEO-10, SEO-14, re-review) | Real pages; archives gone | Fixed |

Totals: 16 fixed, 7 partly fixed, 4 not fixed.

Outside the website and still open: DMARC `p=none` (SEC-1); SPF too broad (SEC-3); CDS booking emails probably not authenticated (INT-1); who holds licence PHO5 (LEG-5); data protection fee (LEG-8); Trustpilot "taxi" categories (LEG-12); unanswered one-star review and no replies since August 2022 (OFF-5); review volume (OFF-1); Google Business Profile not inspected (OFF-4); directory listings with an old address (OFF-6); name variants (OFF-3).

## 9. Launch runbook

### 9.1 DNS as it stood on 7 December 2026

| Record | Value | Keep, change or remove at launch |
|---|---|---|
| Nameservers | ns1.myukcloud.com, ns2.myukcloud.com (the current web host) | Decide before launch. If DNS stays here, the old hosting account may need to stay open. If it moves, copy everything below first |
| A, bare domain | 85.92.70.121, TTL 14400 | Change to an alias for the CloudFront distribution. Lower the TTL the day before |
| www | CNAME to ck-cars.co.uk, TTL 300 | Change to CNAME for the CloudFront domain |
| MX | 0 ckcars-co-uk0e.mail.protection.outlook.com | Keep exactly |
| TXT (SPF) | `v=spf1 +a +mx +ip4:85.92.70.121 include:spf.protection.outlook.com +include:spf.myukcloud.com +include:sendgrid.net +a:cdserver1.com ~all` | After launch remove `+a`, `+ip4:85.92.70.121` and `+include:spf.myukcloud.com`. Keep Microsoft 365. Keep `sendgrid.net` and `a:cdserver1.com` until CDS confirms what it sends from |
| TXT | `google-site-verification=VuSqNJoOdLG0tTbJdb5Ij8u7XcrmPSDePLI4_nZrlDI` | Keep (Search Console) |
| TXT | `MS=ms32734703` | Keep (Microsoft 365) |
| _dmarc | `v=DMARC1; p=none;` | Add a `rua` reporting address now. Tighten later, after SES DKIM is in place |
| selector1._domainkey | CNAME selector1-ckcars-co-uk0e._domainkey.CKcars.y-v1.dkim.mail.microsoft | Keep exactly |
| selector2._domainkey | CNAME selector2-ckcars-co-uk0e._domainkey.CKcars.y-v1.dkim.mail.microsoft | Keep exactly |
| autodiscover | CNAME autodiscover.outlook.com | Keep |
| default._domainkey | TXT, an RSA key for the old host's mail | Remove once the old hosting is cancelled |
| mail, cpanel | Point at 85.92.70.121 | Remove once the old hosting is cancelled |
| Amazon SES DKIM | Three CNAMEs from the stack Outputs | Add before launch (N-02) |
| ACM validation | Two CNAMEs shown when the certificate is requested | Add before launch |
| CAA, MTA-STS, TLS-RPT, BIMI | None | Optional later (SEC-13, SEC-14, SEC-16) |

The SOA serial was 2026112902, meaning the zone was last edited on 29 November 2026.

### 9.2 Order of work

Before the switch:
1. Finish N-01 to N-10.
2. Confirm registrar access and where DNS is hosted.
3. Decide where DNS will live. The bare domain needs an alias (ALIAS or ANAME) to CloudFront, which Amazon Route 53 supports.
4. If DNS moves, copy every email record first and test sending and receiving.
5. Establish what Simply Page1 controls (domain, Search Console, Google Business Profile, analytics) and get owner access.
6. Back up the WordPress site, files and database.
7. Request the certificate in us-east-1 for both names, then update the stack with `DomainName`, `ApexDomainName` and `CertificateArn` (`infra/README.md`, "At launch").
8. Lower the bare domain's TTL to 300 the day before.

Switch day:
1. `preview: false` in `src/data/site.js`, push, wait for the deploy, confirm "noindex" is gone from ordinary pages (it should remain on `/thank-you/`, `/enquiry-sent/`, `/client-login/`, `/review/` and the 404 page).
2. Point `www` and the bare domain at CloudFront.
3. Test on a phone and a laptop: bare domain to www; every old address; booking quote; client login; WhatsApp; a real enquiry reaching the Inbox; ordinary email both ways.
4. Submit `https://www.ck-cars.co.uk/sitemap-index.xml` in Search Console; remove `sitemap_index.xml`.
5. Update the Google Business Profile's website link.

After:
1. Weekly for a month: Search Console "Not found" report; add redirects where needed.
2. Clean SPF as in the table above.
3. Redirect the `cloudfront.net` address to the live domain (N-33).
4. Keep the old hosting for at least two weeks. Rollback is pointing DNS back to 85.92.70.121.
5. Cancel the old hosting and delete the Amplify app only when DNS no longer depends on the old host.

## 10. Open questions for the owner

1. Is 01530 542123 registered in the WhatsApp Business app, on which device, and who answers it? Is the landline on a traditional line or a digital phone service?
2. Are review requests going to be sent by WhatsApp template? Through which provider?
3. Has a test enquiry from the test site ever arrived in the Inbox? Was SES's verification email for info@ck-cars.co.uk clicked?
4. Who controls the domain registration and DNS? Does the DNS depend on the current hosting account?
5. What does Simply Page1 control, and under what agreement?
6. Is operator licence PHO5 held by the limited company, with "CK Cars" as an approved trading name?
7. Is the data protection fee registered, and under which name?
8. Should the operating centre's street address be published?
9. Are the three testimonials genuine, and where were they first posted?
10. Has each of the eight clients agreed to their logo being shown?
11. Which claims in the town pages reflect work CK Cars has done?
12. Is Search Console access held by the owner? Is there a Google Business Profile login?
13. What is the "On Booked URL" set to in CDS, and can CDS show the terms and the company name in the widget?
14. Does CDS send booking emails as ck-cars.co.uk, and from which service?
15. When is launch planned?

## 11. Corrections log

Statements made earlier that are now known to be wrong or incomplete. Where an appendix repeats one, this log wins.

| Earlier statement | Where | Correction |
|---|---|---|
| The current site has "no pages for airports, towns, weddings or corporate work" | First audit SEO-3, summaries, OFF-2 | It has 17 airport route pages, 20 town pages and 20 club pages. It has no wedding or corporate pages. The airport, town and club pages are hidden: not in a working sitemap, towns not linked at all, airports linked only by script |
| Wikipedia posts are "about 55% of the site's text" | First audit SEO-1, summaries | 15.1% (13,124 of 86,745 words). The 55% was measured against a 25-page crawl |
| "43 hotlinked photos" | First audit SEO-1 | 62 image tags point at Wikimedia by a wider count (18, 1, 33, 10) |
| No FAQ page exists; add one | First audit SEO-9 | `/frequently-asked-questions/` exists with FAQPage structured data, but nothing links to it |
| "25 crawled pages" as the whole site | First audit, throughout | 76 live pages |
| The sports hub has "66 internal links" and club pages were not examined | First audit crawl | All 20 club pages exist and were crawled on 7 December |
| The site appeared stable | First audit | It returned database and critical errors under a slow crawl on 7 December |
| New home page mobile performance 95, LCP 2.9 s | Earlier new-site note | Two runs: 95 and 2.9 s at 22:44, 99 and 2.1 s at 23:04 on 7 December. Treat as 95 to 99 |
| "Four of the six redirects" not working on the test site | Earlier draft | Five of six |
| "Six pages" tell customers to use WhatsApp | Earlier draft | Five pages and one blog post, plus the menu and footer of every page |
| The fact-checks' own corrections to the first audit | Appendices K and L | Read those files for the nine "partly confirmed" items, including: RFC 9989 removes the DMARC `pct` tag; WP Carousel Pro's latest is 5.1.1; Google now asks only for "This site is protected by reCAPTCHA." with no links; FAQ rich results ended on 7 May 2026 |

## 12. Method and sources

- **New site.** ZIP of `main` unpacked in a sandbox; `npm ci`; `npm run build`; a script over all 154 HTML files; manual reading of the layout, components, hosting template, workflow and scripts; built text of all page templates; live checks of the test site in a browser at desktop and 375-pixel widths; securityheaders.com; Google PageSpeed Insights.
- **Current site.** 86 requests through the r.jina.ai reader on 7 December 2026; Google PageSpeed Insights; securityheaders.com; Google Public DNS; plus the first audit's evidence of 5 December (browser capture, Qualys SSL Labs, Trustpilot, Companies House, competitor sites, legislation and vendor documentation, six specialist reviews and two fact-checks).
- **Sources opened for the new-site review.**
    - https://faq.whatsapp.com/425247423114725/ (link format)
    - https://faq.whatsapp.com/5913398998672934 (click to chat)
    - https://faq.whatsapp.com/1344487902959714 (registering the Business app, landlines)
    - https://faq.whatsapp.com/684051319521343/ (unsupported number types)
    - https://faq.whatsapp.com/712818078160617 (WhatsApp link on a Google Business Profile)
    - https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers/ (fixed lines on the Business Platform)
    - https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html
    - https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/adding-cloudfront-headers.html
    - https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html
    - https://learn.microsoft.com/defender-office-365/anti-phishing-protection-spoofing-about
    - https://learn.microsoft.com/defender-office-365/anti-phishing-policies-about#spoof-settings
    - https://developers.google.com/search/docs/crawling-indexing/301-redirects
    - https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
    - https://developers.google.com/search/docs/essentials/spam-policies
    - https://uk.trustpilot.com/review/ck-cars.co.uk
- Sources for the first audit's legal, vendor and standards points are listed under each finding in appendices E to J.


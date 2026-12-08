import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';

// Old addresses that move to a new page. One list, in src/data/redirects.json.
// Live, the CloudFront Function answers these with a 301; Astro also builds an instant-redirect page
// for each, as a fallback. Addresses with a file extension (e.g. .xml) are handled by CloudFront only.
const { redirects: all } = JSON.parse(readFileSync(new URL('./src/data/redirects.json', import.meta.url), 'utf8'));
const redirects = Object.fromEntries(Object.entries(all).filter(([from]) => !from.slice(0, -1).includes('.')));
const redirectPaths = new Set(Object.keys(all));
const hidden = /\/(thank-you|enquiry-sent|client-login|review|404)\/?$/;

export default defineConfig({
  site: 'https://www.ck-cars.co.uk',
  trailingSlash: 'always',
  // sitemap-index.xml for Google. Leaves out pages that shouldn't be in search, and redirect stubs.
  integrations: [
    sitemap({
      filter: (page) => !hidden.test(page) && !redirectPaths.has(new URL(page).pathname),
    }),
  ],
  build: { format: 'directory' },
  redirects,
});

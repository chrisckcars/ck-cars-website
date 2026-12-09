import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

// Old addresses that move to a new page. One list, in src/data/redirects.json.
// Live, the CloudFront Function answers these with a 301; Astro also builds an instant-redirect page
// for each, as a fallback. Addresses with a file extension (e.g. .xml) are handled by CloudFront only.
const { redirects: all } = JSON.parse(readFileSync(new URL('./src/data/redirects.json', import.meta.url), 'utf8'));
const redirects = Object.fromEntries(Object.entries(all).filter(([from]) => !from.slice(0, -1).includes('.')));
const redirectPaths = new Set(Object.keys(all));
// Blog posts carry their publish date (or `updated:` if set) as <lastmod> in the sitemap.
// Other pages get none: a build date on every page would tell Google nothing.
const blogDir = new URL('./src/content/blog/', import.meta.url);
const postDates = new Map();
for (const f of readdirSync(blogDir).filter((f) => f.endsWith('.md') && !f.startsWith('_'))) {
  const fm = readFileSync(new URL(f, blogDir), 'utf8').split('---')[1] || '';
  const d = (fm.match(/^updated:\s*(\S+)/m) || fm.match(/^date:\s*(\S+)/m) || [])[1];
  if (d) postDates.set(`/blog/${f.replace(/\.md$/, '')}/`, d);
}
const hidden = /\/(thank-you|enquiry-sent|client-login|review|404)\/?$/;

export default defineConfig({
  site: 'https://www.ck-cars.co.uk',
  trailingSlash: 'always',
  // sitemap-index.xml for Google. Leaves out pages that shouldn't be in search, and redirect stubs.
  integrations: [
    sitemap({
      filter: (page) => !hidden.test(page) && !redirectPaths.has(new URL(page).pathname),
      serialize: (item) => {
        const d = postDates.get(new URL(item.url).pathname);
        if (d) item.lastmod = new Date(d).toISOString();
        return item;
      },
    }),
  ],
  build: { format: 'directory' },
  redirects,
});

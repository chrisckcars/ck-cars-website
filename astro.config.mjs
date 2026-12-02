import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.ck-cars.co.uk',
  trailingSlash: 'always',
  // sitemap-index.xml for Google. Leaves out pages that shouldn't be in search, and redirect stubs.
  integrations: [
    sitemap({
      filter: (page) => !/\/(thank-you|enquiry-sent|client-login|review|404)\/?$/.test(page)
        && !/\/(services-chauffeur\/about-2|privacy-policy-2|chauffeur-in-leicestershire|leicestershire-chauffeur|chauffeur-leicester|airport-transfers-leicestershire)\/$/.test(new URL(page).pathname.replace(/^\/services-chauffeur\/airport-transfers-leicestershire\/$/, '/keep/')),
    }),
  ],
  build: { format: 'directory' },
  // Old addresses that move to a new page. Pages built as instant redirects.
  redirects: {
    '/services-chauffeur/about-2/': '/home-3/about-us/',
    '/privacy-policy-2/': '/privacy-policy/',
    // Old blog posts that were copied from Wikipedia: redirected rather than carried over
    '/chauffeur-in-leicestershire/': '/',
    '/leicestershire-chauffeur/': '/',
    '/chauffeur-leicester/': '/',
    '/airport-transfers-leicestershire/': '/services-chauffeur/airport-transfers-leicestershire/',
  },
});

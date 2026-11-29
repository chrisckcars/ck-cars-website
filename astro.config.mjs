import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.ck-cars.co.uk',
  trailingSlash: 'always',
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

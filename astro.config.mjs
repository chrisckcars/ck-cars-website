import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.ck-cars.co.uk',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Old addresses that move to a new page. Pages built as instant redirects.
  redirects: {
    '/home-3/tesla-model-y-long-range-awd/': '/our-fleet/',
    '/services-chauffeur/about-2/': '/home-3/about-us/',
  },
});

// Core business details — edit here and every page updates.
export const site = {
  name: 'CK Cars',
  legalName: 'CK Cars Midlands Chauffeurs Limited',
  tagline: 'Executive chauffeurs in Leicestershire and the Midlands',
  phone: '01530 542123',
  phoneHref: 'tel:+441530542123',
  email: 'info@ck-cars.co.uk',
  // WhatsApp: international format, no + or spaces
  whatsapp: '441530542123',
  // Text that WhatsApp types in for the customer when they tap a WhatsApp link.
  whatsappText: "Hello CK Cars, I'd like a quote for ",
  address: 'Coalville, Leicestershire',
  area: 'Based in Coalville. We cover Leicestershire and the East Midlands, and travel UK wide for airport transfers and events.',
  licence: 'Licensed private hire operator, North West Leicestershire District Council (PHO5)',
  companyNumber: '14977425',
  registeredOffice: 'Lonsdale House, High Street, Lutterworth, Leicestershire, LE17 4AD',
  payment: 'Card or bank transfer. Corporate account facilities available, subject to status.',
  airportWaiting: 'One hour of free waiting after landing. Your chauffeur enters the arrivals hall 20 to 40 minutes after landing, depending on the airport.',
  // Official profiles, used in the schema data Google reads (sameAs).
  socialProfiles: [
    'https://www.facebook.com/ckcarsgb',
    'https://www.instagram.com/ckcars/',
    'https://www.linkedin.com/company/ckcars/',
  ],
  guild: 'Chris and Kelly are both Full, assessed members of the Guild of Professional Chauffeurs.',
  guildUrl: 'https://guildofprofessionalchauffeurs.co.uk/',
  vetting: 'Every chauffeur holds a full enhanced DBS check and is licensed by North West Leicestershire District Council.',
  url: 'https://www.ck-cars.co.uk',
  // PREVIEW: keeps search engines out of the test site. Set to false at launch.
  preview: true,

  // CDS booking widget. Styling is set through URL parameters (see /book/).
  cds: {
    widgetUrl:
      'https://cds-dogmatix.com/?CDSAPIKEY=d072d19b-bd16-47c7-a34d-dba5e2993b42&GUID=18acdf06-3e6b-4010-852e-bb31a8dca3ac',
    // Shared settings. FONTSIZE MEDIUM stops iPhones zooming in on fields.
    params: { EDGES: 'HARD', FONTSIZE: 'MEDIUM', RESIZE: 'TRUE' },
    // Colours per theme, matched to the site (hex without #). COLOR = buttons/highlights, PCOLOR = price label.
    // Logo green for buttons in both modes (white text stays readable); prices in the site's accent green.
    themes: {
      LIGHT: { COLOR: '2D6A54', PCOLOR: '24584A' },
      DARK: { COLOR: '2D6A54', PCOLOR: '8EC5AD' },
    },
    clientPortalUrl: 'https://www.cdserver1.com/clientportal2/login.aspx?ID=231',
  },

  // Drone film (a reshoot with the blue i7 is planned).
  heroVideo: '/media/ck-cars-drone.mp4',
  heroPoster: '/media/ck-cars-drone-poster.jpg',

  // Review platforms. Leave a url empty to hide that platform.
  reviews: {
    trustpilot: { label: 'Trustpilot', score: '4.6', count: 42, asOf: 'December 2026', url: 'https://uk.trustpilot.com/review/ck-cars.co.uk', leave: 'https://uk.trustpilot.com/evaluate/ck-cars.co.uk' },
    google: { label: 'Google', url: 'https://g.page/r/CdvtvIXvizxEEAE', leave: 'https://g.page/r/CdvtvIXvizxEEAE/review' },
    facebook: { label: 'Facebook', url: 'https://www.facebook.com/ckcarsgb/reviews', leave: 'https://www.facebook.com/ckcarsgb/reviews' },
  },

  // Contact form endpoint (Lambda + SES behind CloudFront). Only works on the CloudFront site.
  // Cloudflare Web Analytics (cookie-free). Paste the token from the snippet Cloudflare gives you.
  cloudflareAnalyticsToken: '8a611640ab3e442887bae57e185fca4f',
  formEndpoint: '/api/contact',
};
// Every WhatsApp link on the site uses this, so the opening message is the same everywhere.
site.whatsappHref = site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappText)}` : null;


export const bookHref = '/book/';
export const clientLoginHref = site.cds.clientPortalUrl || '/client-login/';

// Full-screen menu
export const menu = {
  primary: [
    { label: 'Corporate travel', href: '/corporate-travel/' },
    { label: 'Airport transfers', href: '/services-chauffeur/airport-transfers-leicestershire/' },
    { label: 'Private aviation', href: '/private-aviation/' },
    { label: 'Chauffeur to London', href: '/chauffeur-to-london/' },
    { label: 'Cruise transfers', href: '/cruise-transfers/' },
    { label: 'Events', href: '/events/' },
    { label: 'Sporting events', href: '/services-chauffeur/sports-events-chauffeur-service/' },
    { label: 'Weddings', href: '/weddings/' },
    { label: 'Prom cars', href: '/prom-cars/' },
    { label: 'Tours', href: '/tours/' },
    { label: 'Fleet', href: '/our-fleet/' },
    { label: 'About', href: '/home-3/about-us/' },
    { label: 'Contact', href: '/contact-2/' },
  ],
  secondary: [
    { label: 'Get a quote / Book now', href: bookHref },
    { label: 'Client login', href: clientLoginHref },
    { label: 'Blog', href: '/blog/' },
    { label: 'FAQ', href: '/frequently-asked-questions/' },
  ],
};

// "Trusted by" logos. Set approved: true once each client gives written permission.
// While site.preview is true every logo shows; on the live site only approved ones appear.
export const clients = [
  { name: 'Baker Hughes', file: 'baker-hughes', ratio: 6.2, approved: false },
  { name: 'Barratt Redrow', file: 'barratt-redrow', ratio: 6.21, approved: false },
  { name: 'Next', file: 'next', ratio: 5.2, approved: false },
  { name: 'Champneys', file: 'champneys', ratio: 3.42, approved: false },
  { name: 'Inmarsat', file: 'inmarsat', ratio: 2.57, approved: false },
  { name: 'Dunelm', file: 'dunelm', ratio: 2.59, approved: false },
  { name: 'Videndum', file: 'videndum', ratio: 2.28, approved: false },
  { name: 'Pragnell', file: 'pragnell', ratio: 2.38, approved: false },
];

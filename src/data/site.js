// Core business details — edit here and every page updates.
export const site = {
  name: 'CK Cars',
  legalName: 'CK Cars Midlands Chauffeurs Limited',
  tagline: 'Executive chauffeurs in Leicestershire and the Midlands',
  phone: '01530 542123',
  phoneHref: 'tel:+441530542123',
  email: 'info@ck-cars.co.uk',
  // TODO: add the WhatsApp number in international format without + or spaces, e.g. '447700900123'
  whatsapp: '',
  address: 'Coalville, Leicestershire',
  area: 'Based in Coalville. We cover Leicestershire and the East Midlands, and travel UK-wide for airport transfers and events.',
  licence: 'Licensed operator with North West Leicestershire District Council (PHO5)',
  // TODO: company number and registered office for the footer and legal page
  companyNumber: '',
  registeredOffice: '',
  url: 'https://www.ck-cars.co.uk',
  // PREVIEW: keeps search engines out of the test site. Set to false at launch.
  preview: true,

  // CDS booking widget. Styling is set through URL parameters (see /book/).
  cds: {
    widgetUrl:
      'https://cds-dogmatix.com/?CDSAPIKEY=d072d19b-bd16-47c7-a34d-dba5e2993b42&GUID=18acdf06-3e6b-4010-852e-bb31a8dca3ac',
    params: { COLOR: 'B8955A', PCOLOR: 'B8955A', EDGES: 'HARD', FONTSIZE: 'MEDIUM', RESIZE: 'TRUE' },
    // TODO: CDS client portal link for existing account clients
    clientPortalUrl: '',
  },

  // Contact form endpoint (Lambda + SES behind CloudFront). Only works on the CloudFront site.
  formEndpoint: '/api/contact',
};

export const bookHref = '/book/';
export const clientLoginHref = site.cds.clientPortalUrl || '/client-login/';

// Full-screen menu
export const menu = {
  primary: [
    { label: 'Corporate travel', href: '/corporate-travel/' },
    { label: 'Airport transfers', href: '/services-chauffeur/airport-transfers-leicestershire/' },
    { label: 'Events', href: '/events/' },
    { label: 'Weddings', href: '/weddings/' },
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

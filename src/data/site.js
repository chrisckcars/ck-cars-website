// Core business details — edit here and every page updates.
export const site = {
  name: 'CK Cars',
  legalName: 'CK Cars Midlands Chauffeurs Limited',
  tagline: 'Executive Chauffeur Service in Leicestershire & the Midlands',
  phone: '01530 542123',
  phoneHref: 'tel:+441530542123',
  email: 'info@ck-cars.co.uk',
  address: 'Coalville, Leicestershire',
  licence: 'Licensed Operator with NWLDC (PHO5)',
  url: 'https://www.ck-cars.co.uk',
  // PREVIEW: keeps search engines out of the test site. Set to false at launch.
  preview: true,
  // Existing booking system links (kept from the current site)
  bookingUrl:
    'https://cds-dogmatix.com/?CDSAPIKEY=d072d19b-bd16-47c7-a34d-dba5e2993b42&GUID=18acdf06-3e6b-4010-852e-bb31a8dca3ac',
  webBookingUrl:
    'https://www.cdserver1.com/WebBooking/WebBooking5.aspx?ID=18acdf06-3e6b-4010-852e-bb31a8dca3ac',
  // TEMPORARY: images load from the current site. Move into /public before the old site is switched off.
  img: {
    logo: 'https://www.ck-cars.co.uk/wp-content/uploads/2024/04/CK-Midland-Chauffeurs.png',
    logoWhite: 'https://www.ck-cars.co.uk/wp-content/uploads/2024/04/CK-Midland-Chauffeurs-white-01.png',
    heroVideo: 'https://www.ck-cars.co.uk/wp-content/uploads/2024/10/CK-Cars-Drone.mp4',
    hero: 'https://www.ck-cars.co.uk/wp-content/uploads/2026/03/pexels-tima-miroshnichenko-5717573.jpg',
  },
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/home-3/about-us/' },
  {
    label: 'Our Fleet',
    href: '/our-fleet/',
    children: 'fleet',
  },
  {
    label: 'Services',
    href: '/services-chauffeur/',
    children: [
      { label: 'Airport Transfers', href: '/services-chauffeur/airport-transfers-leicestershire/' },
      { label: 'Sports & Event Travel', href: '/services-chauffeur/sports-events-chauffeur-service/' },
      { label: 'Corporate Travel', href: '/services-chauffeur/#corporate' },
      { label: 'Wedding Cars', href: '/services-chauffeur/#weddings' },
    ],
  },
  { label: 'Blog', href: '/blog/' },
  { label: 'FAQ', href: '/frequently-asked-questions/' },
  { label: 'Contact', href: '/contact-2/' },
];

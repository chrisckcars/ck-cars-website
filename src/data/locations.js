// Airport transfer pages. Slugs match the current site so Google rankings carry over.
// verified: true = address confirmed live on the current site.
const slugify = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const townNames = [
  'Alfreton', 'Ashbourne', 'Bakewell', 'Belper', 'Borrowash', 'Chesterfield', 'Derby', 'Dronfield',
  'Ilkeston', 'Long Eaton', 'Matlock', 'Melbourne', 'Mickleover', 'Repton', 'Ripley', 'Sandiacre',
  'Swadlincote', 'Tutbury', 'Willington',
];

export const towns = [
  ...townNames.map((name) => ({
    name,
    title: `Airport Transfer ${name}`,
    slug: slugify(`Airport Transfer ${name}`),
    verified: name === 'Derby',
  })),
  { name: 'Etwall', title: 'Airport Transfers Etwall', slug: 'airport-transfers-etwall', verified: false },
];

const airportNames = [
  'Bristol', 'Cardiff', 'East Midlands', 'Edinburgh', 'Glasgow', 'Humberside', 'Leeds Bradford',
  'Liverpool', 'London City', 'London Gatwick', 'London Heathrow', 'London Luton', 'London Stansted',
  'Manchester', 'Newcastle', 'Southampton',
];

export const airports = [
  {
    name: 'Birmingham',
    title: 'Airport Transfer Leicestershire to Birmingham',
    slug: 'airport-transfer-leicestershire-to-birmingham',
    verified: false,
  },
  ...airportNames.map((name) => ({
    name,
    title: `Airport Transfers Leicestershire to ${name}`,
    slug: slugify(`Airport Transfers Leicestershire to ${name}`),
    verified: name === 'London Heathrow',
  })),
];

export const airportCodes = {"Birmingham": "BHX", "Bristol": "BRS", "Cardiff": "CWL", "East Midlands": "EMA", "Edinburgh": "EDI", "Glasgow": "GLA", "Humberside": "HUY", "Leeds Bradford": "LBA", "Liverpool": "LPL", "London City": "LCY", "London Gatwick": "LGW", "London Heathrow": "LHR", "London Luton": "LTN", "London Stansted": "STN", "Manchester": "MAN", "Newcastle": "NCL", "Southampton": "SOU"};

export const airportBase = '/services-chauffeur/airport-transfers-leicestershire';

// Airport transfer pages. Slugs match the current site so Google rankings carry over.
// verified: true = address confirmed live on the current site.
import { newTowns } from './towns-new.js';

const slugify = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// New towns get richer titles and their own local copy (see towns-new.js).
export const towns = [
  ...newTowns.map((t) => ({ ...t, title: `Chauffeur & Airport Transfers ${t.name}`, slug: t.slug || slugify(`Airport Transfer ${t.name}`) })),
];

// Home market first.
export const countyOrder = ['Leicestershire & Rutland', 'Nottinghamshire', 'Staffordshire', 'Warwickshire', 'Derbyshire'];
export const townsByCounty = countyOrder.map((county) => ({
  county,
  towns: towns.filter((t) => t.county === county).sort((a, b) => a.name.localeCompare(b.name)),
}));
export const townByName = Object.fromEntries(towns.map((t) => [t.name, t]));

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
    // Heathrow, Gatwick and Stansted drop 'London' in the title to keep it under Google's 60 characters.
    title: `Airport Transfers Leicestershire to ${name.replace(/^London (Heathrow|Gatwick|Stansted)$/, '$1')}`,
    slug: slugify(`Airport Transfers Leicestershire to ${name}`),
    verified: name === 'London Heathrow',
  })),
];

export const airportCodes = {"Birmingham": "BHX", "Bristol": "BRS", "Cardiff": "CWL", "East Midlands": "EMA", "Edinburgh": "EDI", "Glasgow": "GLA", "Humberside": "HUY", "Leeds Bradford": "LBA", "Liverpool": "LPL", "London City": "LCY", "London Gatwick": "LGW", "London Heathrow": "LHR", "London Luton": "LTN", "London Stansted": "STN", "Manchester": "MAN", "Newcastle": "NCL", "Southampton": "SOU"};

export const airportBase = '/services-chauffeur/airport-transfers-leicestershire';

// Fleet. `slug` keeps the existing page address where one exists.
// `image` is temporary (hotlinked from the current site) — replace with files in /public.
export const fleet = [
  {
    slug: 'mercedes-benz-s580e',
    name: 'Mercedes-Benz S580e',
    category: 'Executive Saloon',
    passengers: 3,
    luggage: 2,
    image: null,
    status: 'live',
    summary:
      'The benchmark executive saloon. A plug-in hybrid S-Class that glides silently through town on electric power, with a rear cabin built for working or resting on the move.',
    highlights: ['Plug-in hybrid — silent electric running in town', 'Rear executive seating with climate control', 'Ideal for corporate roadshows and airport runs', 'Privacy glass'],
  },
  {
    slug: 'bmw-i7-m70-xdrive',
    name: 'BMW i7 M70 xDrive',
    category: 'Electric Executive Saloon',
    passengers: 3,
    luggage: 2,
    image: 'https://www.ck-cars.co.uk/wp-content/uploads/2026/06/IMG_6717.jpeg',
    status: 'live',
    summary:
      'Fully electric, whisper-quiet and exceptionally refined. The i7 M70 pairs flagship comfort with zero tailpipe emissions — the natural choice for clients with sustainability commitments.',
    highlights: ['100% electric — zero tailpipe emissions', 'Exceptionally quiet cabin', 'Air suspension for a smooth ride', 'Rear comfort seating'],
  },
  {
    slug: 'bmw-i7-lci',
    name: 'BMW i7 (2027 model)',
    category: 'Electric Executive Saloon',
    passengers: 3,
    luggage: 2,
    image: null,
    status: 'coming',
    comingNote: 'Joining the fleet March 2027',
    summary: 'The updated BMW i7 joins the CK Cars fleet in March 2027, adding further electric executive capacity.',
    highlights: ['100% electric', 'Latest-generation BMW flagship', 'Available to book from March 2027'],
  },
  {
    slug: 'mercedes-benz-v-class-vip',
    name: 'Mercedes-Benz V-Class VIP',
    category: 'Luxury MPV',
    passengers: 6,
    luggage: 6,
    image: 'https://www.ck-cars.co.uk/wp-content/uploads/2026/06/IMG_9331-1.jpeg',
    status: 'live',
    summary:
      'A VIP-specification V-Class with a starlight headliner and lounge-style seating. Room for the whole party and their luggage, without compromising on luxury.',
    highlights: ['Starlight headliner', 'VIP lounge-style seating', 'Up to 6 passengers', 'Generous luggage space'],
  },
  {
    slug: 'ford-tourneo-custom',
    name: 'Ford Tourneo Custom',
    category: 'Group Travel',
    passengers: 8,
    luggage: 8,
    image: 'https://www.ck-cars.co.uk/wp-content/uploads/2026/06/f6ba5c35-1805-4e34-93d1-676cfab8609c-1.jpeg',
    status: 'live',
    note: 'Two in the fleet — 2022 and 2026 models',
    summary:
      'Comfortable, spacious group transport. With two Tourneo Customs in the fleet (2022 and 2026), we can move larger groups together for match days, events and airport runs.',
    highlights: ['Two vehicles — 2022 and 2026 models', 'Reclining rear seats', 'Rear climate control', 'Ample luggage space'],
  },
];

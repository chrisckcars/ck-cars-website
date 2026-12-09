// Sporting venues other than football grounds (football clubs are in clubs.js).
// Each page lives at `${clubBase}/<slug>/`. Keep `about` to facts about the venue itself:
// no event dates, no drive times and no promises about where cars can stop (each venue sets its own rules).
// Sponsored names change: check `name` before launch.

export const sportOrder = ['Horse racing', 'Motorsport', 'Tennis', 'Rugby', 'Cricket', 'Golf'];

export const venues = [
  // Horse racing
  { sport: 'Horse racing', name: 'Ascot Racecourse', short: 'Ascot', place: 'Ascot, Berkshire', slug: 'chauffeur-to-ascot-racecourse',
    about: 'Home of Royal Ascot, five days of racing attended by the Royal Family, with a strict dress code in the Royal Enclosure. Racing runs through the year, including King George weekend in the summer and British Champions Day in the autumn.',
    tip: 'For Royal Ascot, tell us which enclosure you have tickets for when you book, so we can plan your arrival around it.' },
  { sport: 'Horse racing', name: 'Cheltenham Racecourse', short: 'Cheltenham', place: 'Prestbury Park, Gloucestershire', slug: 'chauffeur-to-cheltenham-racecourse',
    about: 'The home of jump racing and of the Cheltenham Festival, four days that draw some of the biggest crowds in British racing.',
    tip: 'Festival week is busy on every road into Cheltenham. Booking early gives you the widest choice of collection times.' },
  { sport: 'Horse racing', name: 'Aintree Racecourse', short: 'Aintree', place: 'Aintree, Liverpool', slug: 'chauffeur-to-aintree-racecourse',
    about: 'Home of the Grand National, run over the famous fences at the three day Grand National Festival.',
    tip: 'Ladies Day and Grand National day are the busiest days, so let us know your plans early.' },
  { sport: 'Horse racing', name: 'Epsom Downs', short: 'Epsom', place: 'Epsom, Surrey', slug: 'chauffeur-to-epsom-downs',
    about: 'Home of the Derby, one of the oldest and best known flat races in the world, run on the Downs in the summer.',
    tip: 'We can combine Derby day with a stay in London or a collection from a London hotel.' },
  { sport: 'Horse racing', name: 'Leicester Racecourse', short: 'Leicester', place: 'Oadby, Leicestershire', slug: 'chauffeur-to-leicester-racecourse',
    about: 'Our nearest racecourse, on the edge of Oadby just south east of Leicester, with flat racing in the warmer months and jump racing in the winter.',
    tip: 'Ideal for a short evening out: collected from home, taken home after the last race.' },
  { sport: 'Horse racing', name: 'Nottingham Racecourse', short: 'Nottingham', place: 'Colwick Park, Nottingham', slug: 'chauffeur-to-nottingham-racecourse',
    about: 'Flat racing beside Colwick Country Park on the east side of Nottingham, popular for summer evening meetings.',
    tip: 'A good choice for a group day out in one of our eight seaters.' },
  { sport: 'Horse racing', name: 'Uttoxeter Racecourse', short: 'Uttoxeter', place: 'Uttoxeter, Staffordshire', slug: 'chauffeur-to-uttoxeter-racecourse',
    about: 'A popular jump racing course in east Staffordshire, best known for the Midlands Grand National.',
    tip: 'Easy to reach from Leicestershire and Derbyshire for a relaxed day at the races.' },
  { sport: 'Horse racing', name: 'Southwell Racecourse', short: 'Southwell', place: 'Rolleston, Nottinghamshire', slug: 'chauffeur-to-southwell-racecourse',
    about: 'Racing all year round near the minster town of Southwell, on an all weather track as well as turf.',
    tip: 'Winter and evening fixtures are where a chauffeur really helps: no dark country lanes for you to drive home on.' },

  // Motorsport
  { sport: 'Motorsport', name: 'Silverstone Circuit', short: 'Silverstone', place: 'Silverstone, Northamptonshire', slug: 'chauffeur-to-silverstone',
    about: 'Home of the British Grand Prix and the British round of MotoGP. Big race weekends bring heavy traffic to the roads around the circuit.',
    tip: 'For Grand Prix weekend, book well ahead and tell us which entrance and car park your tickets are for.' },
  { sport: 'Motorsport', name: 'Donington Park', short: 'Donington', place: 'Castle Donington, Leicestershire', slug: 'chauffeur-to-donington-park',
    about: 'On our doorstep in North West Leicestershire. The circuit hosts British Superbikes and touring car rounds, and the Download Festival is held on the neighbouring land.',
    tip: 'Close to home for us, so short notice bookings are often possible.' },
  { sport: 'Motorsport', name: 'Goodwood', short: 'Goodwood', place: 'Chichester, West Sussex', slug: 'chauffeur-to-goodwood',
    about: 'Home of the Festival of Speed and the Revival, and of Glorious Goodwood race week on the racecourse above the estate.',
    tip: 'A long day, so we can plan a comfort stop on the way and an evening return to suit you.' },

  // Tennis
  { sport: 'Tennis', name: 'Wimbledon', short: 'Wimbledon', place: 'All England Lawn Tennis Club, London SW19', slug: 'chauffeur-to-wimbledon',
    about: 'The Championships, the oldest tennis tournament in the world and the only Grand Slam played on grass, in south west London.',
    tip: 'We can drop you, wait nearby and collect you when play finishes, however late it runs.' },
  { sport: 'Tennis', name: 'Nottingham Tennis Centre', short: 'Nottingham tennis', place: 'West Bridgford, Nottingham', slug: 'chauffeur-to-nottingham-tennis-centre',
    about: 'Hosts international grass court tournaments in the weeks leading up to Wimbledon.',
    tip: 'Close to Trent Bridge and the City Ground, so easy to combine with a day out in Nottingham.' },

  // Rugby
  { sport: 'Rugby', name: 'Welford Road', short: 'Welford Road', place: 'Leicester', slug: 'chauffeur-to-welford-road',
    about: 'Home of Leicester Tigers, one of the most successful clubs in English rugby, a short walk from Leicester city centre.',
    tip: 'Great for corporate hospitality: we collect your guests and take them home after the match.' },
  { sport: 'Rugby', name: 'Principality Stadium', short: 'Principality Stadium', place: 'Cardiff', slug: 'chauffeur-to-principality-stadium',
    about: 'Home of Welsh rugby in the centre of Cardiff, with a retractable roof, hosting Six Nations matches, autumn internationals and major concerts.',
    tip: 'Match days fill Cardiff city centre, so we agree the drop off and collection points with you in advance.' },
  { sport: 'Rugby', name: 'Murrayfield Stadium', short: 'Murrayfield', place: 'Edinburgh', slug: 'chauffeur-to-murrayfield',
    about: 'Home of Scottish rugby and the largest stadium in Scotland, in the west of Edinburgh.',
    tip: 'A long day from the Midlands, so we can plan the journey around an overnight stay in Edinburgh.' },
  { sport: 'Rugby', name: 'Allianz Stadium, Twickenham', short: 'Twickenham', place: 'Twickenham, London', slug: 'chauffeur-to-twickenham',
    about: 'The home of England rugby, for Six Nations matches, autumn internationals and the Premiership final.',
    tip: 'International days are busy across west London, so we plan the route and timings in advance.' },

  // Cricket
  { sport: 'Cricket', name: 'Trent Bridge', short: 'Trent Bridge', place: 'West Bridgford, Nottingham', slug: 'chauffeur-to-trent-bridge',
    about: 'Home of Nottinghamshire and a regular England Test venue, beside the River Trent.',
    tip: 'Test match days are long: we drop you before the first ball and collect you at stumps.' },
  { sport: 'Cricket', name: 'Edgbaston', short: 'Edgbaston', place: 'Birmingham', slug: 'chauffeur-to-edgbaston',
    about: 'Home of Warwickshire and a regular venue for England Test matches and international white ball cricket.',
    tip: 'Ideal for groups: our eight seaters keep everyone together.' },
  { sport: 'Cricket', name: "Lord's Cricket Ground", short: "Lord's", place: "St John's Wood, London", slug: 'chauffeur-to-lords',
    about: 'The home of cricket and of Middlesex, hosting Test matches and the major domestic finals.',
    tip: 'We can combine a day at Lord\'s with a London hotel stay or an evening event.' },
  { sport: 'Cricket', name: 'Grace Road', short: 'Grace Road', place: 'Leicester', slug: 'chauffeur-to-grace-road',
    about: 'Home of Leicestershire County Cricket Club, in the south of the city.',
    tip: 'Close to home for us, perfect for a relaxed day of county cricket.' },

  // Golf
  { sport: 'Golf', name: 'The Belfry', short: 'The Belfry', place: 'Wishaw, North Warwickshire', slug: 'chauffeur-to-the-belfry',
    about: 'Has hosted the Ryder Cup four times, more than any other venue, and is popular for corporate golf days.',
    tip: 'Room for golf bags: tell us how many players and bags when you book and we will send the right vehicle.' },
  { sport: 'Golf', name: 'JCB Golf and Country Club', short: 'JCB Golf', place: 'Rocester, Staffordshire', slug: 'chauffeur-to-jcb-golf-and-country-club',
    about: 'A championship course and clubhouse built by JCB at Rocester, near its world headquarters on the Staffordshire and Derbyshire border.',
    tip: 'Close to home for us, and ideal for corporate golf days and hospitality.' },
  { sport: 'Golf', name: 'The Old Course, St Andrews', short: 'St Andrews', place: 'St Andrews, Fife', slug: 'chauffeur-to-st-andrews',
    about: 'The Home of Golf, on the Fife coast, where golf has been played for six hundred years and The Open is regularly held.',
    tip: 'A trip worth doing properly: we can plan the journey around overnight stays, with room for everyone\'s clubs.' },
];

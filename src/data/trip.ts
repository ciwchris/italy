// Italy itinerary trip data — ported from the design prototype (sketch-kit.jsx).
// Dates are derived from a single `tripStart`; weather values are static
// placeholders that the client may replace with live data when in range.

export type IconName =
  | 'bus'
  | 'clock'
  | 'fork'
  | 'walk'
  | 'pin'
  | 'boat'
  | 'bed'
  | 'plane';

export interface TripEvent {
  title: string;
  time?: string;
  note?: string;
  icon: IconName;
  place?: string;
  detail: string;
}

export interface Optional {
  title: string;
  price: string;
  priceNum: number;
  desc: string;
}

export interface Weather {
  /** Static fallback icon key: 'sun' | 'cloud'. */
  icon: 'sun' | 'cloud';
  /** Static fallback temperature label, e.g. "26°". */
  t: string;
}

export interface Day {
  n: number;
  places: string[];
  weather: Weather;
  blurb: string;
  events: TripEvent[];
  meals: string[];
  optionals: Optional[];
  /** Optional photo key override (public/photos/<key>.jpg). Falls back to the
   *  day's representative place when omitted. */
  photoKey?: string;
}

export interface Trip {
  name: string;
  totalDays: number;
  tripStart: string; // ISO date (YYYY-MM-DD), Day 1
  days: Day[];
}

export const TRIP: Trip = {
  name: 'ITALY',
  totalDays: 16,
  tripStart: '2026-07-11',
  days: [
    {
      n: 1,
      places: ['Rome'],
      weather: { icon: 'sun', t: '26°' },
      blurb:
        'Welcome to Rome — a glorious city of antiquities, Renaissance palaces and baroque churches. Settle in, then meet your group.',
      events: [
        {
          time: '09:30',
          title: 'Arrival transfer (FCO)',
          note: 'Also 12:30 & 15:30',
          icon: 'bus',
          place: 'Leonardo da Vinci Airport, Rome',
          detail:
            'Your arrival transfer departs Leonardo da Vinci airport (FCO) at 09:30, with later departures at 12:30 and 15:30. Settle in to Rome before the group comes together this evening.',
        },
        {
          time: '17:30',
          title: 'Meet your Travel Director',
          note: 'Hotel lobby',
          icon: 'clock',
          detail:
            'Meet your Travel Director at 17:30 to get oriented for the days ahead and answer any questions before dinner.',
        },
        {
          time: '19:30',
          title: 'Welcome dinner',
          note: 'Roman specialties, local restaurant',
          icon: 'fork',
          place: 'Trastevere, Rome',
          detail:
            'Get to know your fellow travelers over a dinner of Roman specialties at a local restaurant — a relaxed start to your journey through Italy.',
        },
      ],
      meals: ['Dinner'],
      optionals: [],
    },
    {
      n: 2,
      places: ['Rome'],
      photoKey: 'colosseum',
      weather: { icon: 'sun', t: '24°' },
      blurb:
        'Art, antiquity, piazzas and palaces — a guided walk with a Local Expert has it all.',
      events: [
        {
          title: 'Guided walk with Local Expert',
          note: 'Backstreets passeggiata, across the Tiber',
          icon: 'walk',
          place: 'Piazza Navona, Rome',
          detail:
            'Sightsee the local way, with a leisurely passeggiata through the backstreets where a friend in Rome explains how modern life takes place. Cross the Tiber river to enjoy ancient Rome with your Local Expert.',
        },
        {
          title: 'Enter the Colosseum',
          note: 'Stories of how ancient Romans were entertained',
          icon: 'pin',
          place: 'Colosseum, Rome',
          detail:
            'Enter the Colosseum and imagine the roar of the spectators as you hear stories of how ancient Romans liked to be entertained inside this vast amphitheatre.',
        },
      ],
      meals: ['Breakfast'],
      optionals: [
        {
          title: 'Rome of the Ancient Christians',
          price: '52.00 EUR',
          priceNum: 52,
          desc:
            "Uncover the origins of early Christianity with your Local Expert as you visit the Catacombs, created in the 2nd century AD as secret burial grounds — a vast underground network revealing how Christians gathered during Roman persecution. Continue past the Baths of Caracalla, once among the empire's grandest, and the Pyramid of Cestius, a symbol of Rome's fascination with Egypt.",
        },
        {
          title: 'Roman Dinner Party',
          price: '79.00 EUR',
          priceNum: 79,
          desc:
            'Enjoy an evening of delicious Roman cuisine with drinks and a great Italian ambiance.',
        },
      ],
    },
    {
      n: 3,
      places: ['Rome', 'Sorrento'],
      weather: { icon: 'sun', t: '27°' },
      blurb:
        'Leave the bustle of Rome for the peaceful charm of the countryside and the Sorrento coast.',
      events: [
        {
          title: 'Scenic drive south to Sorrento',
          icon: 'bus',
          place: 'Sorrento, Italy',
          detail:
            'The roads wind through sun-dappled hills of golden wheat and olive trees, past stone villages and citrus groves. As you approach Sorrento, dramatic cliffs and pastel buildings appear above the shimmering sea — an idyllic coastal paradise.',
        },
      ],
      meals: ['Breakfast'],
      optionals: [
        {
          title: 'Amalfi Coast Drive & Positano Visit',
          price: '81.00 EUR',
          priceNum: 81,
          desc:
            "Drive along the clear blue waters and picturesque resorts of the Amalfi Coast, arguably the most glamorous and scenic stretch of coast in Europe. Minibuses wind down serpentine roads to the artists' paradise of Positano — explore elegant shops, watch artists at work, or enjoy an aperitivo in a beachside cafe.",
        },
        {
          title: 'Sorrento Evening',
          price: '85.00 EUR',
          priceNum: 85,
          desc:
            "A chance to enjoy a delicious dinner of local specialties at one of the area's unique local restaurants — an incredible dining experience featuring some of the famous dishes of this region.",
        },
      ],
    },
    {
      n: 4,
      places: ['Capri'],
      weather: { icon: 'sun', t: '28°' },
      blurb: 'The impossibly blue sea welcomes you to the sun-drenched island of Capri.',
      events: [
        {
          title: 'Cruise to Capri by jetfoil',
          icon: 'boat',
          place: 'Marina Grande, Capri',
          detail:
            'The impossibly blue sea welcomes you to the sun-drenched island of Capri as you cruise across by jetfoil.',
        },
        {
          title: 'Orientation walk with Local Expert',
          icon: 'walk',
          place: 'Capri, Italy',
          detail:
            "On arrival, meet your Local Expert for an orientation walk through Capri's narrow alleyways.",
        },
        {
          title: 'Insight Choice: Gardens or limoncello',
          icon: 'pin',
          place: 'Gardens of Augustus, Capri',
          detail:
            "Choose to visit the immaculate Gardens of Augustus with a Local Expert and admire the views over the Faraglioni Rocks — or enjoy a tasting of limoncello, Capri's famous lemon liqueur.",
        },
      ],
      meals: ['Breakfast', 'Dinner'],
      optionals: [
        {
          title: 'Island Tour of Capri',
          price: '60.00 EUR',
          priceNum: 60,
          desc:
            'A private guided cruise along the beautiful southern coast to see spectacular cliffs, the famous Faraglioni Rocks and the White Grotto sea cave, before ascending to Capri town. Weather dependent — may be replaced by a minibus tour to Anacapri with a visit to Villa San Michele or the Anacapri chairlift.',
        },
      ],
    },
    {
      n: 5,
      places: ['Pompeii', 'Alberobello'],
      weather: { icon: 'sun', t: '29°' },
      blurb: 'A city frozen in time, then on to the trulli country of Puglia.',
      events: [
        {
          title: 'Explore Pompeii with a Local Expert',
          icon: 'walk',
          place: 'Pompeii Archaeological Park',
          detail:
            'Start your day in Pompeii, buried in AD 79 by the historic eruption of Mount Vesuvius. Walk with your Local Expert through the cobbled streets to see a city frozen in time.',
        },
        {
          title: 'Journey on to Alberobello',
          icon: 'bus',
          place: 'Alberobello, Italy',
          detail:
            'Then venture on across southern Italy to Alberobello, famed for its conical-roofed trulli.',
        },
      ],
      meals: ['Breakfast', 'Dinner'],
      optionals: [],
    },
    {
      n: 6,
      places: ['Alberobello'],
      weather: { icon: 'cloud', t: '28°' },
      blurb: 'Explore the unique trulli of Alberobello, a UNESCO World Heritage Site.',
      events: [
        {
          title: 'Explore the trulli with a Local Expert',
          icon: 'walk',
          place: 'Trulli of Alberobello',
          detail:
            'Join a Local Expert to explore the unique trulli of Alberobello — circular limestone dwellings with domed interiors and distinctive conical roofs, ingeniously built without mortar.',
        },
        {
          title: 'Farm-to-Table dinner',
          icon: 'fork',
          place: 'Alberobello, Italy',
          detail:
            'In the evening, enjoy a Farm-to-Table dinner showcasing traditional Apulian dishes made with seasonal produce.',
        },
      ],
      meals: ['Breakfast', 'Dinner'],
      optionals: [
        {
          title: 'The White Town of Ostuni & Olive Mill',
          price: '42.00 EUR',
          priceNum: 42,
          desc:
            'Experience Ostuni, reminiscent of a North African Arab Medina — stark white-washed buildings, narrow cobbled streets and arched stairways perched high above the sea. Afterwards, visit a mill to taste the renowned olive oil produced from the ancient groves of Puglia.',
        },
      ],
    },
    {
      n: 7,
      places: ['Alberobello'],
      photoKey: 'polignano',
      weather: { icon: 'sun', t: '30°' },
      blurb: 'A day at leisure — unwind, or discover cliffside Polignano a Mare.',
      events: [
        {
          title: 'Day at leisure',
          icon: 'bed',
          place: 'Alberobello, Italy',
          detail:
            'Today is yours to enjoy at leisure, or unwind and make the most of the exceptional amenities at your remarkable hotel.',
        },
      ],
      meals: ['Breakfast'],
      optionals: [
        {
          title: 'Visit Polignano a Mare',
          price: '42.00 EUR',
          priceNum: 42,
          desc:
            "Visit the picture-perfect 'Pearl of the Adriatic', built upon cliffs with breathtaking views of the turquoise sea below — also the hometown of Domenico Modugno, who co-wrote Volare. Stroll the historic center, where Arab, Byzantine, Spanish and Norman traces still coexist.",
        },
        {
          title: 'Masseria Dinner',
          price: '77.00 EUR',
          priceNum: 77,
          desc:
            "Off to the countryside to a typical ancient fortified Puglian 'Masseria' farmhouse for an incredible, authentic Puglian-style dinner in a beautiful setting, served with great wines from this region.",
        },
      ],
    },
    {
      n: 8,
      places: ['Matera'],
      weather: { icon: 'cloud', t: '29°' },
      blurb: 'Explore the ancient cave dwellings of Matera, a UNESCO World Heritage Site.',
      events: [
        {
          title: 'The Sassi of Matera with a Local Expert',
          icon: 'walk',
          place: 'Sassi di Matera',
          detail:
            "An in-depth exploration of the Sassi — a labyrinth of cave dwellings, churches, staircases and arches hewn out of solid rock. You may recognize Matera as the biblical backdrop for the film 'The Passion of the Christ.'",
        },
        {
          title: 'MAKE TRAVEL MATTER® Experience, Grottole',
          icon: 'pin',
          place: 'Grottole, Italy',
          detail:
            "Continue to the small village of Grottole and meet Andrea, a local striving to revive the area's traditional way of living. Explore the historic old town and enjoy an aperitif with local snacks, helping preserve the culture.",
        },
      ],
      meals: ['Breakfast', 'Dinner'],
      optionals: [],
    },
    {
      n: 9,
      places: ['Sicily', 'Taormina'],
      photoKey: 'taormina-theatre',
      weather: { icon: 'sun', t: '29°' },
      blurb: 'Cross the Strait of Messina to Sicily and the beautiful Taormina Riviera.',
      events: [
        {
          title: 'Ferry to Sicily across the Strait of Messina',
          icon: 'boat',
          place: 'Strait of Messina',
          detail:
            'Travel along the Violet Coast to the toe of Italy and board your ferry to Sicily. By legend this strait was home to Scylla and Charybdis — together posing an inescapable threat to passing seafarers.',
        },
        {
          title: 'Greek Theater of Taormina',
          icon: 'pin',
          place: 'Teatro Antico di Taormina',
          detail:
            'Join a Local Expert to visit the Greek Theater of Taormina, graced with the most spectacular of backdrops.',
        },
        {
          title: 'Stroll Corso Umberto & Dine-Around',
          icon: 'fork',
          place: 'Corso Umberto, Taormina',
          detail:
            'Stroll the elegant Corso Umberto to Piazza IX Aprile and admire panoramic views of sky and azure sea. Later, take your pick of specially selected restaurants for your Dine-Around evening.',
        },
      ],
      meals: ['Breakfast', 'Dinner'],
      optionals: [],
    },
    {
      n: 10,
      places: ['Taormina'],
      photoKey: 'isola-bella',
      weather: { icon: 'sun', t: '30°' },
      blurb: 'At leisure on the Riviera — relax on the beach, or drive up to Mount Etna.',
      events: [
        {
          title: 'Day at leisure on the Riviera',
          icon: 'bed',
          place: 'Taormina, Italy',
          detail:
            "The day is at leisure to relax at your resort's private beach, or perhaps explore the medieval quarter.",
        },
      ],
      meals: ['Breakfast'],
      optionals: [
        {
          title: 'Mt. Etna',
          price: '65.00 EUR',
          priceNum: 65,
          desc:
            "With a Local Expert, drive up Europe's largest active volcano. Ascend through fertile foothills, small villages, ancient craters and lava flows to amazing lunar landscapes, with astonishing panoramic views over the eastern Sicilian coast and Ionian Sea. (Trainers or boots advised.)",
        },
        {
          title: 'Dinner in the Clouds',
          price: '93.00 EUR',
          priceNum: 93,
          desc:
            'One of the most incredible rides of your life takes you high above the sea to a terraced authentic local restaurant for an educational meal of delicious regional specialties with accompanying local wines.',
        },
      ],
    },
    {
      n: 11,
      places: ['Sicily'],
      weather: { icon: 'sun', t: '31°' },
      blurb: "A free day on the 'dawn coast of Europe' — or venture to ancient Syracuse.",
      events: [
        {
          title: 'Free day at leisure',
          icon: 'bed',
          place: 'Taormina, Italy',
          detail:
            "Early risers may experience what D.H. Lawrence christened the 'dawn coast of Europe'. The day is free to explore at your leisure.",
        },
      ],
      meals: ['Breakfast'],
      optionals: [
        {
          title: 'The Power of Syracuse',
          price: '70.00 EUR',
          priceNum: 70,
          desc:
            "With a Local Expert, visit Syracuse — once more powerful than Athens and one of the most influential cities of Magna Grecia. Move on to Ortigia, the beautiful medieval island with one of Sicily's most symbolic churches, blending paganism, baroque influence and whitewashed charm.",
        },
      ],
    },
    {
      n: 12,
      places: ['Agrigento', 'Palermo'],
      weather: { icon: 'sun', t: '32°' },
      blurb: 'Explore the Valley of the Temples, then continue to the Sicilian capital, Palermo.',
      events: [
        {
          title: 'Valley of the Temples with a Local Expert',
          icon: 'walk',
          place: 'Valley of the Temples, Agrigento',
          detail:
            'Explore the Valley of the Temples with a Local Expert — see the massive Temple of Concord and the clifftop Temple of Juno, overlooking the sea.',
        },
        {
          title: 'Continue to Palermo',
          icon: 'bus',
          place: 'Palermo, Italy',
          detail: 'In the afternoon, continue on to the Sicilian capital of Palermo.',
        },
      ],
      meals: ['Breakfast'],
      optionals: [
        {
          title: 'Dinner in Palermo',
          price: '76.00 EUR',
          priceNum: 76,
          desc:
            "Sicilian dining is one of life's true pleasures — indulge in great food made from the freshest ingredients, accompanied by the island's delicious wines.",
        },
      ],
    },
    {
      n: 13,
      places: ['Palermo'],
      weather: { icon: 'sun', t: '30°' },
      blurb: "A guided walk through the gems of Palermo's old city, ending with a farewell dinner.",
      events: [
        {
          title: 'Guided walk of the old city',
          icon: 'walk',
          place: 'Palazzo dei Normanni, Palermo',
          detail:
            'Join a historian on a guided walk to see the gems of the old city, including the amazing Palatine Chapel in the Palace of the Normans — completely covered in glittering 12th-century mosaics.',
        },
        {
          title: 'Palermo Cathedral',
          icon: 'pin',
          place: 'Palermo Cathedral',
          detail:
            'Continue to the Palermo Cathedral, altered over the years, and observe its unique blend of architectural styles.',
        },
        {
          title: 'Free time, then farewell dinner',
          icon: 'fork',
          place: 'Palermo, Italy',
          detail:
            'In the afternoon, free time to explore or shop. In the evening, join your fellow guests and Travel Director at a local restaurant for a dinner of delicious local cuisine and wine.',
        },
      ],
      meals: ['Breakfast', 'Dinner'],
      optionals: [
        {
          title: 'Hidden Palermo',
          price: '58.00 EUR',
          priceNum: 58,
          desc:
            "Your Local Expert unveils the city's hidden corners and untold stories — a true melting pot of cultures, from ancient churches to magnificent palaces, revealing centuries of history. Conclude with a delightful local treat.",
        },
      ],
    },
    {
      n: 14,
      places: ['Palermo', 'Amsterdam'],
      weather: { icon: 'cloud', t: '21°' },
      blurb:
        'Your Italian journey draws to a close — fly from Palermo to Amsterdam for the next leg of your trip.',
      events: [
        {
          time: '06:00',
          title: 'Departure transfer',
          note: 'Also 08:00',
          icon: 'bus',
          place: 'Palermo Falcone–Borsellino Airport',
          detail:
            'Departure transfers arrive at Palermo Falcone–Borsellino Airport at 06:00 and 08:00. Your Italian journey draws to a close.',
        },
        {
          time: '10:30',
          title: 'Flight to Amsterdam',
          note: 'Departs 10:30, arrives 13:25',
          icon: 'plane',
          place: 'Palermo (PMO) → Amsterdam (AMS)',
          detail:
            'Your flight departs Palermo at 10:30 and arrives in Amsterdam at 13:25. Arrivederci, Italia — and welcome to the Netherlands.',
        },
        {
          time: '13:25',
          title: 'Check in: citizenM Schiphol Airport',
          icon: 'bed',
          place: 'citizenM Schiphol Airport, Amsterdam',
          detail:
            'On arrival, settle in to the citizenM Schiphol Airport hotel — your base for exploring Amsterdam.',
        },
      ],
      meals: ['Breakfast'],
      optionals: [],
    },
    {
      n: 15,
      places: ['Amsterdam'],
      photoKey: 'windmills',
      weather: { icon: 'cloud', t: '22°' },
      blurb:
        'A full day in Amsterdam — countryside by bike, the moving story of Anne Frank, and the canals by night.',
      events: [
        {
          time: '09:30',
          title: 'Cheese, Windmill & Countryside Bike Tour',
          note: '09:30 – 12:30',
          icon: 'walk',
          place: 'Nieuwezijds Voorburgwal 101, 1012 RG Amsterdam',
          detail:
            'A morning cycling out of the city into the Dutch countryside, with stops at a working windmill and a traditional cheese farm. Departs from Nieuwezijds Voorburgwal 101, 1012 RG Amsterdam.',
        },
        {
          time: '19:30',
          title: 'Anne Frank House',
          note: '19:30 – 19:45 entry',
          icon: 'pin',
          place: 'Westermarkt 20, 1016 GV Amsterdam',
          detail:
            'Visit the Anne Frank House on the Prinsengracht, where Anne and her family hid during the Second World War. Your timed entry is at 19:30 — Westermarkt 20, 1016 GV Amsterdam.',
        },
        {
          time: '21:15',
          title: 'Evening Canal Cruise',
          note: '21:15 – 22:15, from Anne Frank House',
          icon: 'boat',
          place: 'Prinsengracht 267, opposite the Anne Frank House',
          detail:
            "An evening cruise through Amsterdam's illuminated canals. The tour starts from the dock opposite the Anne Frank House (Prinsengracht 267) — please arrive 10 minutes before departure and look for the stewards in bright orange. Can't find the boat? Call 020-2252837.",
        },
      ],
      meals: [],
      optionals: [],
    },
    {
      n: 16,
      places: ['Amsterdam', 'Portland'],
      weather: { icon: 'sun', t: '26°' },
      blurb: 'Your trip comes full circle — fly home from Amsterdam to Portland.',
      events: [
        {
          time: '10:25',
          title: 'Flight home to Portland',
          note: 'Departs 10:25, arrives 11:10',
          icon: 'plane',
          place: 'Amsterdam (AMS) → Portland (PDX)',
          detail:
            'Your flight home departs Amsterdam at 10:25 and arrives in Portland at 11:10 local time. Welcome home — until your next adventure.',
        },
      ],
      meals: [],
      optionals: [],
    },
  ],
};

// --- Photography -----------------------------------------------------------
// Curated, locally-bundled stock photo per place (public/photos/<key>.jpg).
const PHOTO_KEYS: Record<string, string> = {
  Rome: 'rome',
  Sorrento: 'sorrento',
  Capri: 'capri',
  Pompeii: 'pompeii',
  Alberobello: 'alberobello',
  Matera: 'matera',
  Taormina: 'taormina',
  Sicily: 'sicily',
  Agrigento: 'agrigento',
  Palermo: 'palermo',
  Amsterdam: 'amsterdam',
  Portland: 'portland',
};

/** Pick the place whose photo represents a day (matches the prototype rule). */
export function photoPlace(d: Day): string {
  const p = d.places;
  if (p.length > 1) return ['Pompeii', 'Agrigento'].includes(p[0]) ? p[0] : p[p.length - 1];
  return p[0];
}

export function photoFor(d: Day): string {
  const key = d.photoKey ?? PHOTO_KEYS[photoPlace(d)] ?? 'rome';
  return `/photos/${key}.jpg`;
}

// --- Geography (for weather + the per-place map links) ---------------------
export const CITY_COORDS: Record<string, { lat: number; lon: number }> = {
  Rome: { lat: 41.9028, lon: 12.4964 },
  Sorrento: { lat: 40.6263, lon: 14.3757 },
  Capri: { lat: 40.5532, lon: 14.2222 },
  Pompeii: { lat: 40.7497, lon: 14.4869 },
  Alberobello: { lat: 40.7855, lon: 17.2374 },
  Matera: { lat: 40.6664, lon: 16.6043 },
  Taormina: { lat: 37.8516, lon: 15.2853 },
  Sicily: { lat: 37.5079, lon: 15.083 },
  Agrigento: { lat: 37.3111, lon: 13.5765 },
  Palermo: { lat: 38.1157, lon: 13.3615 },
  Amsterdam: { lat: 52.3676, lon: 4.9041 },
  Portland: { lat: 45.5152, lon: -122.6784 },
};

// --- Accent rhythm (cycles wheat / sunflower / salmon across days) ---------
export const ACCENTS = [
  'var(--gu-color-wheat)',
  'var(--gu-color-sunflower)',
  'var(--gu-color-salmon)',
];
export const accentFor = (n: number): string => ACCENTS[(n - 1) % ACCENTS.length];

// --- Dates (derived from TRIP.tripStart) -----------------------------------
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const tripStartDate = new Date(TRIP.tripStart + 'T00:00:00');

export function dayDate(n: number): Date {
  const d = new Date(tripStartDate);
  d.setDate(d.getDate() + (n - 1));
  return d;
}

export function dayMeta(n: number): { weekday: string; date: string; iso: string } {
  const d = dayDate(n);
  return {
    weekday: WEEKDAYS[d.getDay()],
    date: `${MONTHS[d.getMonth()]} ${d.getDate()}`,
    iso: d.toISOString().slice(0, 10),
  };
}

export const tripRange = `${MONTHS[tripStartDate.getMonth()]} ${tripStartDate.getDate()}–${dayDate(
  TRIP.totalDays,
).getDate()}`;

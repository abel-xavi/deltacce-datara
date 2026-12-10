// Single source of truth for DATARA '27 events and confirmed milestones.
// Unconfirmed fields are marked 'TBD' per content accuracy guidelines.

export const DATARA_META = {
  name: "DATARA '27",
  tagline: 'BUILD. RISE. REACH BEYOND.',
  period: '14 December 2026 – 23 January 2027',
  mainDayDate: '16 January 2027',
  mainDayIso: '2027-01-16T10:00:00+05:30',
  mainDayEndIso: '2027-01-16T15:30:00+05:30',
  timezone: 'Asia/Kolkata',
  organiser: "DELTA — Data Oriented Thinkers' Association",
  department: 'Department of Computer Science and Engineering (Data Science)',
  college: 'Christ College of Engineering (Autonomous), Irinjalakuda',
};

export const IMPORTANT_DATES = [
  { date: '14 December 2026', title: 'Official Launch', status: 'Upcoming' },
  { date: '15 December 2026', title: 'Technical Pre-events begin', status: 'Upcoming' },
  { date: '09 January 2027', title: 'Internal Hackathon Qualifier', status: 'Upcoming' },
  { date: '14 January 2027', title: 'Curtain Raiser', status: 'Upcoming' },
  { date: '16 January 2027', title: 'DATARA Main Day', status: 'Upcoming' },
  { date: '22–23 January 2027', title: 'HACKnSKY', status: 'Upcoming' },
];

export const FEATURED_EVENTS = [
  {
    id: 'department-day',
    slug: 'department-day',
    route: '/datara/events/department-day',
    title: 'Department Day',
    category: 'Main Event',
    date: '16 January 2027',
    time: '10:00 AM – 1:00 PM',
    venue: 'TBD',
    status: 'Upcoming',
    poster: null,
    registrationUrl: null,
    summary:
      'A celebration of departmental excellence, achievements and future aspirations, bringing together students, faculty and distinguished guests.',
  },
  {
    id: 'women-in-excellence',
    slug: 'women-in-excellence',
    route: '/datara/events/women-in-excellence',
    title: 'Women in Excellence',
    category: 'Award Ceremony',
    date: '16 January 2027',
    time: 'During Department Day (10:00 AM – 1:00 PM)',
    venue: 'TBD',
    status: 'Upcoming',
    poster: null,
    registrationUrl: null,
    summary:
      'Honouring inspiring women for their remarkable achievements, leadership and contributions across diverse professional fields. Five award categories.',
  },
  {
    id: 'proshow',
    slug: 'proshow',
    route: '/datara/events/proshow',
    title: 'Pro Show',
    category: 'Entertainment',
    date: '16 January 2027',
    time: '2:00 PM – 3:00 PM',
    venue: 'TBD',
    status: 'Upcoming',
    poster: null,
    registrationUrl: null,
    summary:
      'An electrifying live musical performance celebrating creativity, entertainment and the vibrant spirit of DATARA ’27.',
  },
  {
    id: 'pre-events',
    slug: 'pre-events',
    route: '/datara/events/pre-events',
    title: 'Technical Pre-events',
    category: 'Technical Pre-events',
    date: '15 December 2026 onwards',
    time: 'TBD',
    venue: 'TBD',
    status: 'Upcoming',
    poster: null,
    registrationUrl: null,
    summary:
      'Technical competitions, collaborative challenges and innovation-driven pre-events leading up to DATARA ’27 Main Day.',
  },
];

export const HACKNSKY_INFO = {
  title: 'HACKnSKY',
  tagline: 'Innovation Beyond Boundaries',
  dates: '22–23 January 2027',
  prizePool: '₹50,000',
  description:
    'A national-level overnight destination hackathon featuring a signature cable-car final phase. HACKnSKY operates as an independent event with its own dedicated portal.',
  externalUrl: null, // Official URL pending confirmation
  urlStatus: 'TBD — Official website link will be updated once confirmed.',
};

export const PRE_EVENTS_LIST = [
  // Individual pre-events will be populated from backend/admin once confirmed.
];

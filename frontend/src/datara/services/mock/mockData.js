// ============================================================================
// MOCK DATA. NOT REAL BACKEND DATA.
//
// Used until Person 2's API/schema is available. Shapes follow the agreed
// contract (events, schedules). The announcements and partners shapes are
// PROPOSALS awaiting Person 2's confirmation.
//
// Rules for this file:
//  - Only facts confirmed by the organisers go here.
//  - Anything unconfirmed is null (the UI shows "TBD").
//  - Never add made-up artists, venues, sponsors, awardees, links or contacts.
//  - `category` values are labels chosen by Person 3 as a placeholder.
// ============================================================================

export const MOCK_EVENTS = [
  {
    id: 'mock-event-technical-pre-events',
    title: 'Technical Pre-events',
    slug: 'pre-events',
    description: 'Technical pre-events start on 15 December 2026. Details to be announced.',
    category: 'Technical',
    poster_url: null,
    start_date: '2026-12-15',
    end_date: null, // open-ended: "15 Dec 2026 onwards"
    start_time: null,
    end_time: null,
    venue: null,
    registration_url: null,
    status: 'published',
    featured: false,
  },
  {
    id: 'mock-event-department-day',
    title: 'Department Day',
    slug: 'department-day',
    description: 'Department Day on the Main Day of DATARA \u201927.',
    category: 'Main Day',
    poster_url: null,
    start_date: '2027-01-16',
    end_date: '2027-01-16',
    start_time: '10:00',
    end_time: '13:00',
    venue: null,
    registration_url: null,
    status: 'published',
    featured: false,
  },
  {
    id: 'mock-event-women-in-excellence',
    title: 'Women in Excellence',
    slug: 'women-in-excellence',
    description: 'Held during Department Day. Five categories, to be announced.',
    category: 'Main Day',
    poster_url: null,
    // Exact slot inside Department Day is not confirmed, so no times are set.
    // It therefore has no "Add to calendar" link and counts as the whole day.
    start_date: '2027-01-16',
    end_date: '2027-01-16',
    start_time: null,
    end_time: null,
    venue: null,
    registration_url: null,
    status: 'published',
    featured: false,
  },
  {
    id: 'mock-event-pro-show',
    title: 'Pro Show',
    slug: 'proshow',
    description: 'Artist to be announced.',
    category: 'Main Day',
    poster_url: null,
    start_date: '2027-01-16',
    end_date: '2027-01-16',
    start_time: '14:00',
    end_time: '15:00',
    venue: null,
    registration_url: null,
    status: 'published',
    featured: false,
  },
  {
    id: 'mock-event-hacknsky',
    title: 'HACKnSKY',
    slug: 'hacknsky',
    description:
      'A hackathon with a 50,000 prize pool, held on its own website. Registration happens there, not on DATARA. Link to be announced.',
    category: 'Hackathon',
    poster_url: null,
    start_date: '2027-01-22',
    end_date: '2027-01-23',
    start_time: null,
    end_time: null,
    venue: null,
    registration_url: null, // external HACKnSKY URL is TBD
    status: 'published',
    featured: false,
  },
];

// Only items with a confirmed time slot belong in the schedule.
export const MOCK_SCHEDULES = [
  {
    id: 'mock-schedule-department-day',
    event_id: 'mock-event-department-day',
    title: 'Department Day',
    description: null,
    start_datetime: '2027-01-16T10:00:00+05:30',
    end_datetime: '2027-01-16T13:00:00+05:30',
    venue: null,
    status: 'published',
    display_order: 1,
  },
  {
    id: 'mock-schedule-pro-show',
    event_id: 'mock-event-pro-show',
    title: 'Pro Show',
    description: 'Artist to be announced.',
    start_datetime: '2027-01-16T14:00:00+05:30',
    end_datetime: '2027-01-16T15:00:00+05:30',
    venue: null,
    status: 'published',
    display_order: 2,
  },
];

// Proposed shape: id, title, body, status, pinned, published_at, link_url.
// Intentionally empty: there are no confirmed announcements yet.
export const MOCK_ANNOUNCEMENTS = [];

// Proposed shape: id, name, logo_url, website_url, status, display_order.
// Intentionally empty: no sponsors are confirmed.
export const MOCK_PARTNERS = [];

// Proposed shape: id, image_url, alt_text, caption, status, display_order.
// Intentionally empty: no approved photographs exist yet, and unlicensed or
// placeholder images must not be shown as official DATARA photos.
export const MOCK_GALLERY = [];

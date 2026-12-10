import { MOCK_ANNOUNCEMENTS, MOCK_EVENTS, MOCK_PARTNERS, MOCK_SCHEDULES } from '../services/mock/mockData';
import { getAnnouncements, getEvents, getPartners, getSchedules } from '../services';
import { selectEvents } from '../selectors/events';
import { selectSchedule } from '../selectors/schedule';

const EVENT_KEYS = [
  'id', 'title', 'slug', 'description', 'category', 'poster_url', 'start_date', 'end_date',
  'start_time', 'end_time', 'venue', 'registration_url', 'status', 'featured',
];
const SCHEDULE_KEYS = [
  'id', 'event_id', 'title', 'description', 'start_datetime', 'end_datetime', 'venue', 'status', 'display_order',
];

const bySlug = (slug) => MOCK_EVENTS.find((e) => e.slug === slug);

describe('mock data matches the agreed shapes', () => {
  test('events have exactly the agreed fields', () => {
    MOCK_EVENTS.forEach((e) => expect(Object.keys(e).sort()).toEqual([...EVENT_KEYS].sort()));
  });

  test('schedules have exactly the agreed fields', () => {
    MOCK_SCHEDULES.forEach((s) => expect(Object.keys(s).sort()).toEqual([...SCHEDULE_KEYS].sort()));
  });

  test('ids and slugs are unique, and every schedule points at a real event', () => {
    const ids = MOCK_EVENTS.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(MOCK_EVENTS.map((e) => e.slug)).size).toBe(MOCK_EVENTS.length);
    MOCK_SCHEDULES.forEach((s) => expect(ids).toContain(s.event_id));
  });
});

describe('mock data contains only confirmed facts', () => {
  test('Department Day: 16 Jan 2027, 10:00 to 13:00', () => {
    expect(bySlug('department-day')).toMatchObject({
      start_date: '2027-01-16', end_date: '2027-01-16', start_time: '10:00', end_time: '13:00',
    });
  });

  test('Pro Show: 16 Jan 2027, 14:00 to 15:00, artist not named', () => {
    const e = bySlug('pro-show');
    expect(e).toMatchObject({ start_date: '2027-01-16', start_time: '14:00', end_time: '15:00' });
    expect(e.description).toBe('Artist to be announced.');
  });

  test('Technical Pre-events start 15 Dec 2026 and have no end', () => {
    expect(bySlug('technical-pre-events')).toMatchObject({ start_date: '2026-12-15', end_date: null });
  });

  test('HACKnSKY: 22 to 23 Jan 2027 with no registration link on DATARA', () => {
    expect(bySlug('hacknsky')).toMatchObject({
      start_date: '2027-01-22', end_date: '2027-01-23', registration_url: null,
    });
  });

  test('nothing unconfirmed is filled in', () => {
    MOCK_EVENTS.forEach((e) => {
      expect(e.venue).toBeNull();
      expect(e.registration_url).toBeNull();
      expect(e.poster_url).toBeNull();
    });
    MOCK_SCHEDULES.forEach((s) => expect(s.venue).toBeNull());
    expect(MOCK_ANNOUNCEMENTS).toEqual([]);
    expect(MOCK_PARTNERS).toEqual([]);
  });

  test('no event is offered in the schedule without a confirmed time', () => {
    const scheduled = new Set(MOCK_SCHEDULES.map((s) => s.event_id));
    MOCK_EVENTS.filter((e) => !e.start_time || !e.end_time).forEach((e) => {
      expect(scheduled.has(e.id)).toBe(false);
    });
  });
});

describe('mock service', () => {
  test('returns promises of copies, so callers cannot change shared data', async () => {
    const first = await getEvents();
    first[0].title = 'CHANGED';
    first.pop();
    const second = await getEvents();
    expect(second[0].title).not.toBe('CHANGED');
    expect(second).toHaveLength(MOCK_EVENTS.length);
  });

  test('every function resolves to an array', async () => {
    for (const fn of [getEvents, getSchedules, getAnnouncements, getPartners]) {
      expect(Array.isArray(await fn())).toBe(true);
    }
  });
});

describe('mock data through the selectors (as the site will use it)', () => {
  test('before Main Day: calendar links only for events with confirmed times', async () => {
    const events = selectEvents(await getEvents(), { now: new Date('2027-01-01T00:00:00Z') });
    const withCal = events.filter((e) => e.calendarUrl).map((e) => e.slug).sort();
    expect(withCal).toEqual(['department-day', 'pro-show']);
  });

  test('before Main Day, in start order', async () => {
    const events = selectEvents(await getEvents(), { now: new Date('2027-01-01T00:00:00Z') });
    // Women in Excellence has a date but no confirmed time, so on 16 Jan it
    // is listed after the events that have confirmed times.
    expect(events.map((e) => e.slug)).toEqual([
      'technical-pre-events', 'department-day', 'pro-show', 'women-in-excellence', 'hacknsky',
    ]);
    // Technical Pre-events have started but have no confirmed end, so their
    // status cannot be known and is shown as TBD (never guessed).
    expect(events.map((e) => e.timingLabel)).toEqual(['TBD', 'Upcoming', 'Upcoming', 'Upcoming', 'Upcoming']);
  });

  test('at 11:00 IST on Main Day, Department Day is live and the Pro Show is not', async () => {
    const events = selectEvents(await getEvents(), { now: new Date('2027-01-16T05:30:00Z') });
    const label = Object.fromEntries(events.map((e) => [e.slug, e.timingLabel]));
    expect(label['department-day']).toBe('Live');
    expect(label['pro-show']).toBe('Upcoming');
  });

  test('schedule shows both Main Day sessions in order under one date', async () => {
    const r = selectSchedule(await getSchedules(), { now: new Date('2027-01-01T00:00:00Z') });
    expect(r.groups).toHaveLength(1);
    expect(r.groups[0].dateLabel).toBe('Saturday, 16 January 2027');
    expect(r.groups[0].items.map((i) => i.title)).toEqual(['Department Day', 'Pro Show']);
  });
});

import { parseISTDateTime, startOfISTDay, startOfNextISTDay, toDate } from './datetime';

export const EVENT_STATUS = Object.freeze({
  UPCOMING: 'upcoming',
  LIVE: 'live',
  COMPLETED: 'completed',
});

export const EVENT_STATUS_LABEL = Object.freeze({
  [EVENT_STATUS.UPCOMING]: 'Upcoming',
  [EVENT_STATUS.LIVE]: 'Live',
  [EVENT_STATUS.COMPLETED]: 'Completed',
});

function present(value) {
  return value !== null && value !== undefined && value !== '';
}

/**
 * Status of a [start, end) range. `end` may be omitted, in which case the
 * range lasts until the end of the IST day that contains `start`.
 * Returns null when start is missing/invalid or end is before start, so the
 * caller can show "TBD" instead of a wrong status.
 */
export function getStatusForRange(start, end, now = new Date()) {
  const startDate = toDate(start);
  const nowDate = toDate(now);
  if (!startDate || !nowDate) return null;

  let endDate;
  if (present(end)) {
    endDate = toDate(end);
    if (!endDate) return null;
  } else {
    endDate = startOfNextISTDay(startDate);
  }
  if (endDate.getTime() < startDate.getTime()) return null;

  if (nowDate.getTime() < startDate.getTime()) return EVENT_STATUS.UPCOMING;
  if (nowDate.getTime() < endDate.getTime()) return EVENT_STATUS.LIVE;
  return EVENT_STATUS.COMPLETED;
}

/**
 * Convert an event's date/time columns into a { start, end } window.
 * - No start_date: null (event is TBD).
 * - start_time missing: starts at 00:00 IST.
 * - end_date missing: same day as start_date.
 * - end_time missing: runs to the end of the end day.
 * Any malformed value returns null rather than guessing.
 */
export function getEventWindow(event) {
  if (!event || !present(event.start_date)) return null;

  const start = parseISTDateTime(event.start_date, present(event.start_time) ? event.start_time : '00:00');
  if (!start) return null;

  const endDay = present(event.end_date) ? event.end_date : event.start_date;
  // Compare calendar days first. Without times, an end day before the start
  // day would otherwise collapse to a zero-length window and slip through.
  const endDayStart = parseISTDateTime(endDay);
  if (!endDayStart || endDayStart.getTime() < startOfISTDay(start).getTime()) return null;

  let end;
  if (present(event.end_time)) {
    end = parseISTDateTime(endDay, event.end_time);
  } else {
    end = startOfNextISTDay(endDayStart);
  }
  if (!end || end.getTime() < start.getTime()) return null;

  return { start, end };
}

/** 'upcoming' | 'live' | 'completed', or null when dates are unconfirmed. */
export function getEventStatus(event, now = new Date()) {
  const window = getEventWindow(event);
  if (!window) return null;
  return getStatusForRange(window.start, window.end, now);
}

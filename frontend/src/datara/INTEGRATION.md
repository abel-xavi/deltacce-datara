# DATARA '27 integration layer

Everything the pages show now comes through one path:

```
services (mock now, API later) -> selectors (visibility and ordering) -> hooks -> integration containers -> Person 1's components
```

Person 1's components never fetch and never filter by status. The pages import
containers from `../integration`.

## Where each page gets its data

| Page | Container | Source |
|---|---|---|
| `DataraHome` | `CountdownContainer`, `EventCardsContainer` | `useCountdown`, `useEvents` |
| `DataraEvents` | `EventCardsContainer` | `useEvents` |
| `DataraSchedule` | `ScheduleContainer` | `useSchedule` |
| `DataraAnnouncements` | `AnnouncementsContainer` | `useAnnouncements` |
| `DataraPartners` | `PartnersContainer` | `usePartners` |
| `DataraGallery` | `GalleryContainer` (includes the lightbox) | `useGallery` |
| `DataraContact` | `ContactFormContainer`, `SponsorshipFormContainer` | `useEnquiryForm` |
| `DepartmentDay`, `ProShow`, `WomenInExcellence` | `EventStatusBadge`, `EventCalendarLinks` | `useEvents` |

Event cards keep Person 1's design content (`data/events.js`) and take only the
status from live data. `data/events.js`, `data/team.js` and `data/forms.js` are
still used by the pages. `data/schedule.js`, `data/announcements.js`,
`data/partners.js` and `data/gallery.js` are no longer imported by anything. The
same content now lives in `services/mock/mockData.js`.

## What each piece guarantees

- **Visibility:** only rows with `status = 'published'` are shown. Draft,
  scheduled, archived, unknown and missing statuses are hidden everywhere.
- **Time zone:** all dates and times are read and shown as Asia/Kolkata.
- **Event status:** Upcoming, Live or Completed from start and end. If an event
  has started but has no confirmed end (for example "15 Dec onwards"), the
  badge says TBD. No end is ever invented.
- **Schedule:** a row whose `start_datetime` is only a date (for example
  `2026-12-14`) shows its time as TBD and sorts after timed items on that day.
- **Countdown:** targets 10:00 IST on 16 Jan 2027 and switches to "live" until
  15:30 IST, then "concluded". Both times are in `config.js`.
- **Calendar:** links appear only when date, start time and end time are all
  set, and the event is not over.
- **Forms:** validation, a hidden honeypot named `website`, a 3 second minimum
  fill time and a 60 second cooldown. With no endpoint, the form status is
  `pending_backend`. A success message appears only when the service returns
  `{ ok: true }`.
- **Lightbox:** Esc closes, Left and Right Arrow navigate (wrapping), Tab stays
  inside, focus returns to the thumbnail, page scroll is locked while open.
- **Links and images:** only http(s) URLs are rendered. Gallery alt text is
  never empty.

## Swapping the mock for the real backend

Create one file that exports the same six functions as
`services/mock/mockService.js` (`getEvents`, `getSchedules`, `getAnnouncements`,
`getPartners`, `getGallery`, `submitEnquiry`) and change the one line in
`services/index.js`. Each getter returns raw rows. `submitEnquiry(kind, values)`
returns `{ ok: true }`, `{ ok: false, reason: 'not_configured' }`, or
`{ ok: false, reason: <anything else> }` for a real failure.

Field names in the mock rows follow the agreed `events` and `schedules` shapes.
The announcements, partners and gallery shapes are proposals until Person 2
confirms them.

## Running the checks

From `frontend/`:

- `npm test -- --watchAll=false` runs every test, including route tests for all
  `/datara/*` pages and a smoke test of the whole app.
- `npx eslint src --ext .js,.jsx --max-warnings 0` lints everything.
- `npm run build` makes the production build.

`package.json` maps `react-router/dom` for Jest, and `src/setupTests.js`
provides `TextEncoder`, because Create React App's Jest 27 cannot load
react-router v7 without them.

# DATARA '27 integration layer (Person 3)

Everything here lives in `src/datara/` next to Person 1's UI. Nothing in
`components/`, `pages/`, `data/`, `routes/` or `styles/` was edited.

Data flows one way:

```
services (mock now, API later) -> selectors (visibility and ordering) -> hooks -> integration containers -> Person 1's components
```

Person 1's components never fetch and never filter by status. Import everything
from `../integration`.

## Swaps for Person 1's pages (not applied, because those files are theirs)

| Page | Today | Replace with |
|---|---|---|
| `DataraHome.jsx` | its own `computeCountdown` plus `<Countdown parts phase />` | `<CountdownContainer />` |
| `DataraSchedule.jsx` | `<ScheduleList groups={INITIAL_SCHEDULE.groups} ... />` | `<ScheduleContainer />` (or `eventId="..."` for one event) |
| `DataraAnnouncements.jsx` | sorts `INITIAL_ANNOUNCEMENTS` itself | `<AnnouncementsContainer />` |
| `DataraPartners.jsx` | `INITIAL_PARTNERS` | `<PartnersContainer />` |
| `DataraGallery.jsx` | `<GalleryGrid images=... onOpen={empty} />` | `<GalleryContainer />` (the lightbox is included) |
| `DataraContact.jsx` | local state and validation, always ends in `pending_backend` | `<ContactFormContainer />` and `<SponsorshipFormContainer />` |
| Event pages and cards | hardcoded `status: 'Upcoming'` strings | `<EventStatusBadge slug="department-day" />` |
| Event pages | no calendar link | `<AddToCalendar event={event} />` where `event` comes from `useEvents()` |

Slugs used in the mock data match your routes: `department-day`,
`women-in-excellence`, `proshow`, `pre-events`, `hacknsky`.

## What each piece guarantees

- **Visibility:** only rows with `status = 'published'` are shown. Draft,
  scheduled, archived, unknown and missing statuses are hidden everywhere.
- **Time zone:** all dates and times are read and shown as Asia/Kolkata.
- **Event status:** Upcoming, Live or Completed from start and end. If an event
  has started but has no confirmed end (for example "15 Dec onwards"), the
  badge says TBD. No end is ever invented.
- **Calendar:** links appear only when date, start time and end time are all
  confirmed, and the event is not over.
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

## Conflicts between `data/*.js` and the confirmed facts (for the organisers to decide)

I did not change these files. They need a decision from a person who knows the
real values.

| Item | In `data/*.js` | Confirmed |
|---|---|---|
| Pro Show time | 2:00 to 3:30 PM (`events.js`, `schedule.js`) | 2:00 to 3:00 PM |
| Main Day end | 15:30 (`DATARA_META.mainDayEndIso`) | `config.js` uses 15:00 (the Pro Show end). Change `MAIN_DAY.end` if different. |
| HACKnSKY link | a hacknsky.in address is set | URL is TBD |
| Official Launch 14 Dec, Internal Hackathon Qualifier 9 Jan, Curtain Raiser 14 Jan, "DISHA '27" | present | not in the confirmed list |
| Coordinator names and phone numbers (`data/team.js`) | present | not in the confirmed list |

Person 1's file says these come from the official brochure. I cannot verify
that from the repository.

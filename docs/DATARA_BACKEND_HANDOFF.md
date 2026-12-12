# DATARA '27 — Backend Integration & Operations Handoff

Prepared on branch `datara-admin` (latest checkpoint prior to handoff doc: `3c66698`).  
Module scope: Backend, PostgreSQL schema/RLS, Edge Functions, Service Layer, and Admin Dashboard for DATARA '27 integrated inside DELTA.

---

## 1. Backend Architecture

DATARA '27 shares the existing DELTA Supabase project and Supabase Auth user pool while remaining isolated from DELTA application tables, Storage buckets, policies, and admin routes:

- **Database Layer (`supabase/migrations/`):**
  - `20261211155930_datara_initial_schema.sql` — 12 `datara_*` tables, 9 `datara_public_*` read views (`security_barrier = true`), role verification helpers, audit/actor/timestamp triggers, last-super-admin concurrency lock trigger, scheduled claim RPCs, restrictive grants, RLS policies, and Storage buckets/policies.
  - `20261212063245_datara_submit_enquiry_rpc.sql` — Atomic transaction-scoped advisory-lock rate-limiting RPC (`public.datara_submit_enquiry`).
  - Reference canonical SQL: `supabase/datara_schema.sql`.
- **Storage Buckets:**
  - `datara-private-staging` (`public = false`, 50 MiB max, JPEG/PNG/WebP/MP4/WebM/PDF only)
  - `datara-public-media` (`public = true`, 50 MiB max, JPEG/PNG/WebP/MP4/WebM/PDF only, anonymous listing disabled)
- **Supabase Edge Functions (`supabase/functions/`):**
  - `submit-datara-enquiry` (`verify_jwt = false`) — Public contact/sponsorship enquiry intake, validation, honeypot filtering, trusted IP extraction, server-side HMAC-SHA256 hashing, and rate-limited RPC call.
  - `manage-datara-media` (`verify_jwt = true`) — Authenticated upload to private staging, file signature verification, staging-to-public promotion, and safe deletion.
- **Frontend Service Modules (`frontend/src/services/`):**
  - `dataraApi.js` — Public read-only API + public enquiry submission + public media URL resolution.
  - `dataraAuth.js` — Admin login, logout, session check, database-backed role verification, and UI permission helper.
  - `dataraAdminApi.js` — Role-scoped CRUD across all 9 content modules, enquiries workflow, read-only audit logs, and super-admin allowlist management.
  - `dataraMediaApi.js` — Upload, promotion, and deletion wrappers calling `manage-datara-media`.
- **Admin UI (`frontend/src/datara/admin/`):**
  - Mounted in `frontend/src/datara/routes/DataraRoutes.jsx` at `/datara/admin/login` and `/datara/admin/*` without altering public navigation (`DataraNavbar.jsx`, `DataraFooter.jsx`) or existing DELTA routes (`/admin`).

All event/schedule timestamps normalize cleanly to `Asia/Kolkata` (IST, `+05:30`).

---

## 2. Database Tables & Public Views

### Base Tables (RLS Enabled on All 12 Tables)

| Table | Purpose | Key Constraints / Features |
|---|---|---|
| `datara_admins` | Administrator allowlist (PK `user_id` FK `auth.users`) | Roles: `super_admin`, `admin`, `editor`; `is_active`; immutable `user_id`; last-active-`super_admin` advisory-lock protection |
| `datara_events` | Flagship Day, pre-events, ceremonies | `slug` regex, statuses `draft\|published\|unpublished\|scheduled\|archived`, `chk_datara_events_no_staging_when_published`, lease columns |
| `datara_schedules` | Session schedule blocks | Nullable `event_id` (`ON DELETE RESTRICT`), `Asia/Kolkata` timestamps, statuses `draft\|published\|unpublished\|archived` |
| `datara_announcements` | Notices & pinned updates | Nullable `event_id`, `is_pinned`, `expires_at`, statuses including `scheduled`, `chk_datara_ann_no_staging_when_published`, lease columns |
| `datara_partners` | Sponsors & partners | `partner_type` (`sponsor\|partner\|institutional\|community\|media`), `logo_*`, HTTP(S) URL checks |
| `datara_gallery` | Photos and videos | Requires `alt_text`, `permission_confirmed`, and either `(media_bucket & media_path)` or `external_media_url` (`chk_datara_gallery_media_source`) |
| `datara_award_categories` | Women in Excellence categories | Unique `slug`, `badge_bucket`/`badge_path` |
| `datara_awardees` | Award recipients | Required `category_id` (`ON DELETE RESTRICT`), `edition_year` default `2027` |
| `datara_artists` | Pro Show performers | Headliner flag, stage `social_links` JSON object check, internal `access_notes` excluded from public view |
| `datara_site_settings` | Public/private JSONB config | Snake-case `setting_key`, `is_public` boolean |
| `datara_enquiries` | Contact & sponsorship inbox | `enquiry_type` (`contact\|sponsorship`), statuses `new\|in_review\|handled\|archived`, `client_ip_hash`, `client_email_hash` |
| `datara_audit_logs` | Append-only DB audit trail | PostgreSQL trigger-populated; preserves historical UUID without FK cascade; redacts enquiry PII & hashes |

### Public Read Views (`WITH (security_barrier = true)`, Owner `postgres`)

Public frontend pages must read ONLY these 9 views (never base tables):

1. `datara_public_events` — Published events, plus due scheduled events (`published_at <= now()`) with non-staging posters.
2. `datara_public_schedules` — Published schedules; excludes rows linked to non-public `event_id`.
3. `datara_public_announcements` — Published / due-scheduled unexpired announcements; excludes rows linked to non-public `event_id`.
4. `datara_public_partners` — Published partners.
5. `datara_public_gallery` — Published items with `permission_confirmed = TRUE`, non-staging media, and public parent event (if linked).
6. `datara_public_award_categories` — Published award categories with non-staging badges.
7. `datara_public_awardees` — Published awardees whose parent `category_id` is published and photo is non-staging.
8. `datara_public_artists` — Published artists with public parent event (if linked) and non-staging assets; omits internal `access_notes`.
9. `datara_public_site_settings` — Settings where `is_public = TRUE` (exposes `setting_key`, `setting_value`, `description`).

---

## 3. RLS & Role Permission Matrix

| Resource / Action | `anon` | Ordinary DELTA User (`authenticated`) | `editor` | `admin` | `super_admin` | `service_role` |
|---|---|---|---|---|---|---|
| `datara_public_*` Views (`SELECT`) | Allowed | Allowed | Allowed | Allowed | Allowed | Revoked |
| Content Tables `SELECT` (8 content tables) | Denied | Denied | Allowed (all rows) | Allowed | Allowed | Column-scoped (media/scheduler cols only) |
| Content Tables `INSERT` / `UPDATE` | Denied | Denied | Draft/Unpublished rows only | All statuses | All statuses | Media/Scheduler cols via column grants |
| Content Tables `DELETE` | Denied | Denied | Denied | Allowed | Allowed | Denied |
| `datara_site_settings` `SELECT` | Denied | Denied | `is_public = TRUE` only | All rows | All rows | Denied |
| `datara_site_settings` `INSERT` / `UPDATE` / `DELETE` | Denied | Denied | Denied | Allowed | Allowed | Denied |
| `datara_enquiries` `SELECT` / `UPDATE` / `DELETE` | Denied | Denied | Denied | Allowed | Allowed | Denied (RPC only) |
| `datara_enquiries` `INSERT` | Denied | Denied | Denied | Denied | Denied | Via `datara_submit_enquiry` RPC only |
| `datara_audit_logs` `SELECT` | Denied | Denied | Denied | Allowed | Allowed | Denied |
| `datara_admins` `SELECT` | Denied | Denied (empty) | Own record only | All rows | All rows | `user_id, role, is_active` only |
| `datara_admins` `INSERT` / `UPDATE` / `DELETE` | Denied | Denied | Denied | Denied | Allowed (last active `super_admin` protected) | Denied |
| `manage-datara-media` (`upload` staging) | `401` | `403` | Allowed (staging on `draft`/`unpublished`) | Allowed | Allowed | Internal execution |
| `manage-datara-media` (`promote` / `delete`) | `401` | `403` | `403` | Allowed | Allowed | Internal execution |

Key database safeguards:
- All `SECURITY DEFINER` helpers execute with `SET search_path = ''`, schema-qualified references, and `postgres` ownership.
- Ordinary DELTA users using the `authenticated` role are explicitly denied by `is_datara_admin()` / `has_datara_role()`.

---

## 4. Public API (`frontend/src/services/dataraApi.js`)

Every read/submission function returns `{ data, error }`.

| Function | Signature / Options | Normalized Return Shape (`data`) |
|---|---|---|
| `getPublicEvents` | `({ category, featuredOnly } = {})` | Array of `{ id, number, slug, route, title, subtitle, category, categoryKey, shortDescription, summary, description, poster, posterAlt, startAt, endAt, date, time, timezone, venue, eligibility, registrationUrl, isFeatured, displayOrder, status, publishStatus, publishedAt }` |
| `getPublicEventBySlug` | `(slug)` | Single normalized event object or `null` when not found |
| `getPublicSchedules` | `({ eventId } = {})` | `{ groups: [{ dateKey, dateLabel, items: [{ id, eventId, title, description, startAt, endAt, startTime, endTime, timeLabel, timezone, venue, speakerOrLead, displayOrder }] }], isEmpty }` (grouped in `Asia/Kolkata`) |
| `getPublicAnnouncements` | `({ category, limit = 50 } = {})` | Array of `{ id, eventId, title, slug, summary, body, category, categoryKey, mediaUrl, mediaAlt, attachmentUrl, externalLink, pinned, publishedAt, expiresAt }` |
| `getPublicPartners` | `({ partnerType } = {})` | Array of `{ id, name, partnerType, tier, category, logoUrl, logoAlt, websiteUrl, description, displayOrder }` |
| `getPublicGallery` | `({ album, mediaType, featuredOnly = false } = {})` | Array of `{ id, eventId, title, caption, alt, mediaType, album, url, thumbnailUrl, mimeType, fileSizeBytes, width, height, durationSeconds, isFeatured, displayOrder }` |
| `getPublicAwards` | `()` | `{ categories: [{ id, name, slug, description, badgeUrl, displayOrder, awardees: [...] }], awardees: [{ id, categoryId, name, designation, organisation, bio, achievementSummary, photoUrl, photoAlt, editionYear, displayOrder }] }` |
| `getPublicArtists` | `({ eventId } = {})` | Array of `{ id, eventId, name, stageName, genreOrRole, bio, photoUrl, photoAlt, bannerUrl, performanceStartAt, performanceEndAt, performanceTime, venue, socialLinks, isHeadliner, displayOrder }` |
| `getPublicSiteSettings` | `()` | Allowlisted object extracted by key (`hacknsky_url`, `delta_url`, `contact_email`, `official_links`, `social_links`, `event_dates`, `venue_info`, `coordinators`, `registration_status`) |
| `resolvePublicMediaUrl` | `(bucket, path, externalUrl = null)` | Safe HTTPS/HTTP URL or Supabase public bucket URL; returns `null` for `datara-private-staging` or invalid URL schemes |
| `submitContactEnquiry` | `({ name, email, subject, message, website, sourcePage })` | `{ accepted: true, message }` or structured validation/rate-limit error (`error.fieldErrors`) |
| `submitSponsorshipEnquiry` | `({ name, organisation, organization_name, email, phone, sponsorshipInterest, message, website, sourcePage })` | `{ accepted: true, message }` or structured validation/rate-limit error (`error.fieldErrors`) |

Also exported constants: `DATARA_TIMEZONE`, `DATARA_PUBLIC_MEDIA_BUCKET`, `DATARA_PRIVATE_STAGING_BUCKET`, `ALLOWED_PUBLIC_SITE_SETTING_KEYS`.

---

## 5. Authentication Workflow (`frontend/src/services/dataraAuth.js`)

1. **`signInDataraAdmin(email, password)`**: Signs in via `supabase.auth.signInWithPassword`, validates user via `getUser()`, queries their `datara_admins` row (`is_active = true`, valid role). If the authenticated user is not an active DATARA admin (e.g., an ordinary DELTA account), calls `signOut()` immediately and returns an authorization error. Returns `{ user, session, role, adminProfile, error }`.
2. **`verifyCurrentDataraAdmin()`**: Checks live session via `supabase.auth.getSession()` + `supabase.auth.getUser()`, queries `datara_admins`, and returns `{ isAuthorized, role, adminProfile, error }` (distinguishing auth vs network/configuration errors cleanly).
3. **`getDataraSession()`**: Retrieves and server-verifies `{ session, user, error }`.
4. **`signOutDataraAdmin()`**: Terminates the active Supabase Auth session cleanly (`{ error }`).
5. **`hasDataraPermission(role, action)`**: UI visibility guard matching `DATARA_ROLES` and `DATARA_PERMISSIONS`. Database RLS remains the authoritative security boundary.

---

## 6. Admin CRUD API (`frontend/src/services/dataraAdminApi.js`)

All functions return `{ data, error }` and reject prohibited system-managed fields (`id`, `created_by`, `updated_by`, `created_at`, `updated_at`, `scheduler_claim_token`, `scheduler_claimed_until`, `client_ip_hash`, `client_email_hash`, `handled_by`). List endpoints support pagination `{ limit = 50, offset = 0 }` (`limit` 1–100).

- **Events:** `listAdminEvents`, `createAdminEvent`, `updateAdminEvent`, `deleteAdminEvent`
- **Schedules:** `listAdminSchedules`, `createAdminSchedule`, `updateAdminSchedule`, `deleteAdminSchedule`
- **Announcements:** `listAdminAnnouncements`, `createAdminAnnouncement`, `updateAdminAnnouncement`, `deleteAdminAnnouncement`
- **Partners:** `listAdminPartners`, `createAdminPartner`, `updateAdminPartner`, `deleteAdminPartner`
- **Gallery:** `listAdminGallery`, `createAdminGalleryItem`, `updateAdminGalleryItem`, `deleteAdminGalleryItem`
- **Award Categories:** `listAdminAwardCategories`, `createAdminAwardCategory`, `updateAdminAwardCategory`, `deleteAdminAwardCategory`
- **Awardees:** `listAdminAwardees`, `createAdminAwardee`, `updateAdminAwardee`, `deleteAdminAwardee`
- **Artists:** `listAdminArtists`, `createAdminArtist`, `updateAdminArtist`, `deleteAdminArtist`
- **Site Settings:** `listAdminSiteSettings`, `createAdminSiteSetting`, `updateAdminSiteSetting`, `deleteAdminSiteSetting`
- **Enquiries:** `listEnquiries`, `getEnquiryById`, `updateEnquiryStatus`, `deleteEnquiry` (IP/email hashes stripped)
- **Audit Logs (Read-Only):** `listAuditLogs`
- **Admin Allowlist (`super_admin` only for mutations):** `listDataraAdmins`, `createDataraAdmin`, `updateDataraAdmin`, `deleteDataraAdmin`

---

## 7. Edge Function Endpoints & Request Formats

### A. `POST /functions/v1/submit-datara-enquiry`
- **Config:** `verify_jwt = false` (`supabase/config.jsonc`)
- **Accepted Content-Type:** `application/json`, max body `16 KiB`
- **Request Fields:**
  - Common: `enquiry_type` (`"contact"` | `"sponsorship"`), `name` (2–120), `email` (valid <= 255), `message` (10–4000), optional `website` (honeypot — non-empty triggers silent `200` without insert), optional `source_page` (allowlisted `/datara`, `/datara/contact`, `/datara/partners`)
  - Contact: optional `subject` (<= 200)
  - Sponsorship: required `organisation` or `organization_name` (2–200), optional `phone` (7–30), optional `sponsorship_interest` (<= 150)
- **Rate Limits & Fingerprinting:** Gateway-extracted client IP + normalized email hashed with keyed HMAC-SHA256 (`DATARA_ENQUIRY_HMAC_SECRET`), enforced atomically in `public.datara_submit_enquiry`: **5 / 15 min per IP** and **3 / 60 min per email**.
- **Responses:** `200` `{ accepted: true, message }`, `400` validation/untrusted IP, `413` body too large, `415` non-JSON, `429` `{ code: "RATE_LIMITED", ... }`, `500` server error.

### B. `POST | DELETE /functions/v1/manage-datara-media`
- **Config:** `verify_jwt = true` (`supabase/config.jsonc`)
- **Authorization:** Requires valid Supabase Auth Bearer JWT referencing an active `datara_admins` account.
- **Supported `entityType` / `slot` combinations:**
  - `event`: `poster`
  - `announcement`: `media`, `attachment`
  - `partner`: `logo`
  - `gallery`: `media`, `thumbnail`
  - `award_category`: `badge`
  - `awardee`: `photo`
  - `artist`: `photo`, `banner`
- **Actions:**
  - **Upload (`POST multipart/form-data`):** fields `action="upload"`, `entityType`, `entityId`, `slot`, `file`. Validates extension, MIME type, actual file signature/magic bytes, and size (`<= 50 MiB`); stores in `datara-private-staging`. Allowed for `editor`, `admin`, `super_admin` (`editor` limited to `draft`/`unpublished` records).
  - **Promote (`POST application/json`):** `{ action: "promote", entityType, entityId, slot }`. Copies staged asset to `datara-public-media`, updates entity DB columns, and removes staged file. `admin` / `super_admin` only (`403` for `editor`).
  - **Delete (`POST` or `DELETE application/json`):** `{ action: "delete", entityType, entityId, slot }`. Clears DB slot and removes stored object; returns `409` (`PUBLISHED_MEDIA_PROTECTED`) if target record is currently `published`. `admin` / `super_admin` only.

---

## 8. Media Upload Workflow (`frontend/src/services/dataraMediaApi.js`)

Exported constants and service functions:
- `DATARA_MEDIA_MAX_BYTES` (`52428800` bytes / 50 MiB)
- `ALLOWED_DATARA_MEDIA_MIME_TYPES` (`image/jpeg`, `image/png`, `image/webp`, `video/mp4`, `video/webm`, `application/pdf`)
- `uploadDataraMedia({ file, entityType, entityId, slot })`
- `promoteStagingMedia({ entityType, entityId, slot })`
- `deleteDataraMedia({ entityType, entityId, slot })`

Workflow:
1. Create/save the content record as `draft` first so it has an `entityId` UUID. (For `gallery`, satisfy `chk_datara_gallery_media_source` on initial creation with an `external_media_url` if no stored file is linked yet.)
2. Upload the file using `uploadDataraMedia({ file, entityType, entityId, slot })` — stored strictly in private `datara-private-staging`.
3. Preview staged assets only inside the authenticated admin UI via short-lived `supabase.storage.from('datara-private-staging').createSignedUrl(...)`.
4. An `admin` or `super_admin` promotes the asset with `promoteStagingMedia({ entityType, entityId, slot })` into `datara-public-media`.
5. Publish the content record (`chk_datara_*_no_staging_when_published` rejects publishing while any slot remains in staging).
6. To clear an attached slot on an unpublished/draft item, call `deleteDataraMedia({ entityType, entityId, slot })` (published records return `409` `PUBLISHED_MEDIA_PROTECTED`).

---

## 9. Required Environment Variable Names

Never commit `.env*` files or expose secret values in frontend code.

- **Frontend (`frontend/.env.local` for local dev):**
  - `REACT_APP_SUPABASE_URL`
  - `REACT_APP_SUPABASE_ANON_KEY`
- **Supabase Edge Functions (`supabase/functions/.env` locally / Supabase secrets on deploy):**
  - `SUPABASE_URL`
  - `SUPABASE_SERVICE_ROLE_KEY` (or `SUPABASE_SECRET_KEY` / `SUPABASE_SECRET_KEYS` / `SUPABASE_INTERNAL_SECRET_KEY`)
  - `DATARA_ENQUIRY_HMAC_SECRET` (minimum 32 characters; server-side HMAC key for IP/email hashes)
  - `DATARA_ALLOWED_ORIGINS` (comma-separated allowed HTTP/HTTPS origins for CORS)
  - `DATARA_PUBLIC_SUPABASE_URL` (public base URL used by `manage-datara-media` when constructing `publicUrl`)
  - `DATARA_TRUST_CF_HEADER` (optional `"true"` only behind an authenticated Cloudflare proxy)

---

## 10. Local Supabase Setup & Admin Bootstrap

1. Start local Supabase containers from repo root:
   ```powershell
   npx.cmd supabase start
   ```
2. Verify status and confirm migrations `20261211155930` and `20261212063245` are applied:
   ```powershell
   npx.cmd supabase status
   npx.cmd supabase migration list --local
   ```
3. Configure local Edge Function env variables in `supabase/functions/.env` (untracked) and frontend URL/anon key in `frontend/.env.local` (untracked).
4. **First Super-Admin Bootstrap (one-time via trusted DB connection):**
   - Create the target user in Supabase Auth (Studio or Admin API) and note their UUID.
   - Insert directly via trusted `postgres` connection (`psql` / Studio SQL Editor):
     ```sql
     INSERT INTO public.datara_admins (user_id, email, full_name, role, is_active)
     VALUES ('<EXISTING_AUTH_USER_UUID>', '<EMAIL>', '<FULL_NAME>', 'super_admin', TRUE);
     ```
5. Start frontend dev server (`cd frontend; npm.cmd start`) and visit `/datara/admin/login`.

---

## 11. Testing Instructions

- **Dashboard UI Jest/RTL Tests:**
  ```powershell
  cd frontend
  $env:CI='true'
  npx.cmd react-scripts test src/datara/admin/__tests__/DataraAdminDashboard.test.jsx --runInBand --watchAll=false --verbose
  ```
- **Database Schema Lint:**
  ```powershell
  npx.cmd supabase db lint --local
  ```
- **Production Frontend Build:**
  ```powershell
  cd frontend
  npm.cmd run build
  ```
- **Windows PowerShell HTTP Probing Note:** On Windows PowerShell 5.1, avoid calling `Invoke-WebRequest` against local Edge Functions without `-UseBasicParsing` (or prefer Node `fetch(..., { signal: AbortSignal.timeout(3000) })`), as `Invoke-WebRequest` without `-UseBasicParsing` can hang waiting for MSHTML parsing.

---

## 12. Known Limitations

1. **CRA 5 / Jest 27 + React Router v7 Subpath Exports:** Stock `react-scripts test` fails on modules importing `react-router-dom@^7.18.1` (such as pre-existing `frontend/src/App.test.js`) with `Cannot find module 'react-router/dom'` unless mapped inside a test setup (handled in `DataraAdminDashboard.test.jsx` via virtual mock without altering `package.json`).
2. **Public Pages Still Wired to Static Placeholders:** As of `3c66698`, public DATARA pages and forms still read from `frontend/src/datara/data/*` and display the pending-backend notice banner. Live wiring to `dataraApi.js` belongs to the frontend integration step (Section 13).
3. **Scheduled Media Auto-Promotion Worker Not Yet Implemented:** `datara_public_events` and `datara_public_announcements` already publish due scheduled rows (`status = 'scheduled'` AND `published_at <= now()`) whose media is already public, and DB lease RPCs (`datara_claim_due_scheduled_events`, `datara_claim_due_scheduled_announcements`) are installed; however, no automated scheduled Edge Function cron job has been created yet to promote private-staging assets automatically at `published_at`.
4. **Local Verification Scope:** All database, Edge Function, auth/role, and UI tests were run against the local Docker Supabase stack and JSDOM/Node harnesses; cloud Supabase project secrets, production CORS origins, and remote Edge Function deployments have not yet been executed.

---

## 13. Abel Bejoy's Integration Checklist (`Integration-(Aibel-Bejoy)`)

Replace static imports (`../data/events`, `../data/schedule`, `../data/announcements`, `../data/partners`, `../data/gallery`, `../data/team`, `../data/forms`) and connect UI states using `frontend/src/services/dataraApi.js`:

1. **Configure Frontend Env:** Populate `REACT_APP_SUPABASE_URL` and `REACT_APP_SUPABASE_ANON_KEY` in local/build environment.
2. **Home, About & Layout Footer:**
   - [DataraHome.jsx](../frontend/src/datara/pages/DataraHome.jsx) — Load featured events via `getPublicEvents({ featuredOnly: true })` and config (`hacknsky_url`, `event_dates`, `registration_status`) via `getPublicSiteSettings()`.
   - [DataraAbout.jsx](../frontend/src/datara/pages/DataraAbout.jsx) — Replace static `../data/events` metadata with live `getPublicSiteSettings()` (`event_dates`, `venue_info`, `hacknsky_url`, `delta_url`).
   - [DataraFooter.jsx](../frontend/src/datara/components/DataraFooter.jsx) — Pull contact/social links/HACKnSKY URL cleanly via `getPublicSiteSettings()` with safe fallbacks.
3. **Events & Detail Pages:**
   - [DataraEvents.jsx](../frontend/src/datara/pages/DataraEvents.jsx), [DepartmentDay.jsx](../frontend/src/datara/pages/DepartmentDay.jsx), [TechnicalPreEvents.jsx](../frontend/src/datara/pages/TechnicalPreEvents.jsx), [DataraRegistration.jsx](../frontend/src/datara/pages/DataraRegistration.jsx) — Connect to `getPublicEvents()` / `getPublicEventBySlug(slug)` and `registration_status` settings.
   - [WomenInExcellence.jsx](../frontend/src/datara/pages/WomenInExcellence.jsx) — Replace static placeholders with `getPublicAwards()`.
   - [ProShow.jsx](../frontend/src/datara/pages/ProShow.jsx) — Replace static placeholders with `getPublicArtists()`.
4. **Schedule, Announcements, Partners & Gallery:**
   - [DataraSchedule.jsx](../frontend/src/datara/pages/DataraSchedule.jsx) — Connect to `getPublicSchedules()` (`data.groups` & `data.isEmpty`).
   - [DataraAnnouncements.jsx](../frontend/src/datara/pages/DataraAnnouncements.jsx) — Connect to `getPublicAnnouncements()`.
   - [DataraPartners.jsx](../frontend/src/datara/pages/DataraPartners.jsx) — Connect to `getPublicPartners()`.
   - [DataraGallery.jsx](../frontend/src/datara/pages/DataraGallery.jsx) — Connect to `getPublicGallery()`.
5. **Enquiry Forms & Contact Page:**
   - [DataraContact.jsx](../frontend/src/datara/pages/DataraContact.jsx), [ContactForm.jsx](../frontend/src/datara/components/ContactForm.jsx), [SponsorshipForm.jsx](../frontend/src/datara/components/SponsorshipForm.jsx) — Wire form submission handlers to `submitContactEnquiry(...)` and `submitSponsorshipEnquiry(...)`, load coordinator contact settings if applicable, display `error.fieldErrors` / `429` rate-limit messages cleanly, preserve the hidden `website` honeypot input, and remove the `"Backend Integration Pending"` banners once wired.
6. **UI & Media Discipline:**
   - Use existing `LoadingState`, `EmptyState`, and `ErrorState` components for async data states.
   - Render media strictly from the normalized URL fields returned by `dataraApi.js` (or `resolvePublicMediaUrl`), never constructing private staging links on public pages.
   - Preserve existing public placeholders where organizers have not yet published final content.

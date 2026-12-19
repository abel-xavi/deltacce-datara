import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Mountain } from 'lucide-react';
import DataraLayout from '../components/DataraLayout';
import { CountdownContainer, EventCardsContainer, RoadmapContainer } from '../integration';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import dataraLogo from '../assets/datara.png';
import useScrollReveal from '../hooks/useScrollReveal';
import { useAnnouncements } from '../hooks/useDataraData';
import {
  HacknSkyJourney,
  HeroMountainScene,
  MainDayGantt,
} from '../components/AscentIllustrations';
import { DATARA_META, HACKNSKY_INFO } from '../data/events';
import { FACULTY_COORDINATORS, STUDENT_COORDINATORS } from '../data/team';

const PILLAR_CARDS = [
  {
    title: 'Build.',
    subtitle: 'Turn ideas into impact.',
    bg: '#E6177C',
    fg: '#FFFFFF',
    icon: (
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
        <path
          d="M6 30 18 6l12 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Rise.',
    subtitle: 'Discover your potential.',
    bg: '#A4E22B',
    fg: '#1B0F2E',
    icon: (
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
        <path
          d="M6 28 18 10l12 18M12 18l6-8 6 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Reach beyond.',
    subtitle: 'Challenge boundaries.',
    bg: '#F26D1F',
    fg: '#1B0F2E',
    icon: (
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
        <path
          d="M8 28 28 8M14 8h14v14"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const STUDENT_COLORS = [
  { bg: '#E6177C', fg: '#FFFFFF' },
  { bg: '#087A93', fg: '#FFFFFF' },
  { bg: '#F26D1F', fg: '#1B0F2E' },
  { bg: '#A4E22B', fg: '#1B0F2E' },
];

function getInitials(name) {
  return String(name || '')
    .replace(/^(Ms\.|Mr\.|Dr\.|Prof\.)\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

function AnnouncementsPreview() {
  const { announcements, status } = useAnnouncements();
  const visible = Array.isArray(announcements) ? announcements.slice(0, 2) : [];

  if (status === 'loading' || status === 'error' || visible.length === 0) {
    return null;
  }

  return (
    <section className="border-b-[3px] border-[#1B0F2E] bg-[#FFF7E6] py-14 sm:py-20 text-[#1B0F2E]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8">
        <div
          data-reveal
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="ascent-eyebrow text-[#F26D1F]">Announcements</p>
            <h2 className="ascent-display mt-2 text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#1B0F2E]">
              Latest notices
            </h2>
          </div>
          <Link
            to="/datara/announcements"
            className="ascent-mono text-xs font-extrabold uppercase tracking-wider text-[#5E1A93] underline decoration-2 underline-offset-4 hover:text-[#E6177C]"
          >
            All Announcements →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {visible.map((item) => (
            <article
              key={item.id}
              data-reveal
              className="rounded-[24px] border-2 border-[#1B0F2E] bg-white p-6 sm:p-8 shadow-[5px_5px_0_#1B0F2E] transition-colors hover:bg-[#FBEBC8]/60 flex flex-col gap-3"
            >
              <div className="flex flex-wrap gap-2">
                {item.pinned && (
                  <span className="ascent-mono rounded-full bg-[#E6177C] px-3 py-0.5 text-[11px] font-medium uppercase tracking-wider text-white">
                    Pinned
                  </span>
                )}
                {item.category && (
                  <span className="ascent-mono rounded-full border border-[#1B0F2E] px-3 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[#1B0F2E]">
                    {item.category}
                  </span>
                )}
              </div>
              <h3 className="ascent-display text-xl sm:text-2xl font-extrabold leading-tight text-[#1B0F2E]">
                {item.title}
              </h3>
              {item.summary && (
                <p className="text-sm sm:text-base text-[#5E5270]">{item.summary}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function DataraHome() {
  const rootRef = useRef(null);
  useScrollReveal(rootRef);

  return (
    <DataraLayout>
      <div ref={rootRef}>
        {/* 1. HERO — "The Ascent": Warm Paper + Sun Halo Passport + Mountain Cable Car */}
        <section className="relative overflow-hidden border-b-[3px] border-[#1B0F2E] bg-[#FFF7E6] text-[#1B0F2E]">
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 pt-12 sm:pt-16 lg:pt-20 pb-10">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              {/* Left: Ascent Display Statement */}
              <div className="lg:col-span-7 space-y-6">
                <p className="ascent-eyebrow text-[#E6177C]">
                  DELTA presents · {DATARA_META.subtitle}
                </p>

                <h1 className="ascent-display text-5xl sm:text-7xl lg:text-8xl font-extrabold uppercase leading-[0.86] tracking-tight">
                  <span className="sr-only">DATARA ’27 — </span>
                  <span className="block text-[#E6177C]">Build.</span>
                  <span className="block text-[#5E1A93]">Rise.</span>
                  <span className="block text-[#087A93] text-[0.78em] leading-[0.95] mt-1">
                    Reach beyond.
                  </span>
                </h1>

                <p className="max-w-xl text-base sm:text-lg font-medium text-[#5E5270]">
                  A celebration of innovation, excellence and extraordinary experiences. Six stops
                  between 14 December and 23 January: one Main Day, one pro show, and a hackathon
                  that ends on a cable car.
                </p>

                <div className="flex flex-wrap gap-4 pt-1">
                  <PrimaryButton to="/datara/events">
                    Explore the events
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </PrimaryButton>
                  <SecondaryButton href="#route">See the route</SecondaryButton>
                </div>
              </div>

              {/* Right: Sun Halo + Tilted Passport Card with Official DATARA '27 Logo */}
              <div className="lg:col-span-5 relative isolate mt-4 lg:mt-0">
                <div className="ascent-sun" aria-hidden="true" />
                <div className="ascent-passport p-5 sm:p-7">
                  <div className="datara-hero-logo-wrap mx-auto">
                    <img
                      src={dataraLogo}
                      alt="DATARA '27: Data Science Department Fest 2027"
                      width={2000}
                      height={2000}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="datara-hero-logo-img"
                    />
                  </div>

                  <dl className="mt-5 grid grid-cols-2 border-t-2 border-[#1B0F2E] pt-4">
                    <div className="pr-3">
                      <dt className="ascent-mono text-[11px] uppercase tracking-[0.14em] text-[#5E5270]">
                        Main Day
                      </dt>
                      <dd className="ascent-display mt-1 text-lg sm:text-2xl font-extrabold uppercase leading-tight text-[#1B0F2E]">
                        16 Jan 2027
                        <small className="block font-sans text-xs font-semibold normal-case text-[#5E5270] mt-1">
                          Christ College of Engineering
                        </small>
                      </dd>
                    </div>
                    <div className="border-l-2 border-[#1B0F2E] pl-4">
                      <dt className="ascent-mono text-[11px] uppercase tracking-[0.14em] text-[#5E5270]">
                        HACKnSKY
                      </dt>
                      <dd className="ascent-display mt-1 text-lg sm:text-2xl font-extrabold uppercase leading-tight text-[#1B0F2E]">
                        22–23 Jan 2027
                        <small className="block font-sans text-xs font-semibold normal-case text-[#5E5270] mt-1">
                          RiverEdge &amp; Sky Storm
                        </small>
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 ascent-mono text-[11px] uppercase tracking-[0.1em] text-[#5E5270]">
                    Department Day · DISHA ’27 · Pro Show · HACKnSKY
                  </p>
                </div>
              </div>
            </div>
          </div>

          <HeroMountainScene />
        </section>

        {/* 2. COUNTDOWN BAND — Dark Ink Band + Live Asia/Kolkata Clock */}
        <section
          id="countdown"
          className="border-b-[3px] border-[#1B0F2E] bg-[#1B0F2E] text-[#FFF7E6]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 space-y-3">
                <p className="ascent-eyebrow text-[#A4E22B]">Countdown · Asia/Kolkata</p>
                <h2 className="ascent-display text-3xl sm:text-4xl font-extrabold leading-tight text-[#FFF7E6]">
                  Counting Down to Main Day
                </h2>
                <p className="text-sm sm:text-base text-[#CFC3E2]">
                  10:00 AM · 16 January 2027 · {DATARA_META.college}
                </p>
                <div className="pt-1">
                  <a
                    href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=DATARA%20%E2%80%9927%20%E2%80%94%20Main%20Day&dates=20270116T043000Z/20270116T100000Z&location=Christ%20College%20of%20Engineering%20(Autonomous)%2C%20Irinjalakuda&details=Department%20Day%20%26%20DISHA%20%E2%80%9927%20(10%20AM%E2%80%931%20PM)%20and%20Pro%20Show%20(2%E2%80%933.30%20PM)."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ascent-mono inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.1em] text-[#A4E22B] underline underline-offset-4 hover:text-[#FFE600]"
                  >
                    + Add to calendar
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <CountdownContainer />
              </div>
            </div>
          </div>
        </section>

        {/* 3. FESTIVAL ROADMAP — Sticky Left + Scroll-Following Cable-Car Rail */}
        <section
          id="route"
          className="border-b-[3px] border-[#1B0F2E] bg-[#FFF7E6] py-16 sm:py-24 text-[#1B0F2E]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div data-reveal className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
                <p className="ascent-eyebrow text-[#E6177C]">Festival roadmap</p>
                <h2 className="ascent-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.92] tracking-tight">
                  From launch to summit
                </h2>
                <p className="text-base sm:text-lg text-[#5E5270]">
                  Six stops between 14 December 2026 and 23 January 2027. Scroll to ride the cable
                  car along the route.
                </p>
                <div>
                  <Link
                    to="/datara/schedule"
                    className="ascent-mono inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#5E1A93] underline decoration-2 underline-offset-4 hover:text-[#E6177C]"
                  >
                    Full Schedule →
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <RoadmapContainer />
              </div>
            </div>
          </div>
        </section>

        {/* 4. FEATURED EVENTS & MAIN DAY HOUR-BY-HOUR — Warm Paper-2 Band */}
        <section
          id="events"
          aria-labelledby="datara-featured-events-heading"
          className="border-b-[3px] border-[#1B0F2E] bg-[#FBEBC8] py-16 sm:py-24 text-[#1B0F2E]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
            <div
              data-reveal
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
            >
              <div>
                <p className="ascent-eyebrow text-[#5E1A93]">Highlights of DATARA ’27</p>
                <h2
                  id="datara-featured-events-heading"
                  className="ascent-display mt-3 text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-[#1B0F2E]"
                >
                  featured events
                </h2>
              </div>
              <SecondaryButton to="/datara/events">View All Events</SecondaryButton>
            </div>

            <div data-testid="datara-featured-events-grid" className="datara-events-grid">
              <EventCardsContainer
                featuredOnly
                renderAfterCards={(events) => <MainDayGantt events={events} />}
              />
            </div>
          </div>
        </section>

        {/* 5. DEDICATED HACKnSKY SECTION — Lime Rounded Card + Two-Destination Cable Car */}
        <section
          id="hacknsky"
          className="border-b-[3px] border-[#1B0F2E] bg-[#FFF7E6] py-16 sm:py-24 text-[#1B0F2E]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div
              data-reveal
              className="rounded-[36px] border-[3px] border-[#1B0F2E] bg-[#A4E22B] p-6 sm:p-12 lg:p-14 shadow-[8px_8px_0_#1B0F2E]"
            >
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7 space-y-5">
                  <p className="ascent-eyebrow text-[#1B0F2E]">
                    <Mountain className="h-4 w-4" aria-hidden="true" />
                    Flagship · {HACKNSKY_INFO.dates}
                  </p>
                  <h2 className="ascent-display text-5xl sm:text-7xl lg:text-8xl font-extrabold leading-[0.84] tracking-tight text-[#1B0F2E]">
                    HACK<em className="not-italic text-[#5E1A93]">n</em>SKY
                  </h2>
                  <p className="text-xl sm:text-2xl font-bold text-[#1B0F2E]">
                    {HACKNSKY_INFO.tagline}
                  </p>
                  <p className="max-w-xl text-base sm:text-lg text-[#1B0F2E]/90">
                    A national-level overnight destination hackathon. Teams of two build through the
                    night at a forest resort, then the top ten ride a cable car to present their work
                    at the summit.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    <div className="rounded-2xl bg-[#1B0F2E] p-4 text-[#FFF7E6]">
                      <b className="ascent-display block text-xl sm:text-2xl font-extrabold text-[#FFE600]">
                        ₹50,000
                      </b>
                      <span className="ascent-mono mt-1 block text-[10px] uppercase tracking-wider text-[#D8CCEA]">
                        Prize pool
                      </span>
                    </div>
                    <div className="rounded-2xl bg-[#1B0F2E] p-4 text-[#FFF7E6]">
                      <b className="ascent-display block text-xl sm:text-2xl font-extrabold text-[#FFE600]">
                        20
                      </b>
                      <span className="ascent-mono mt-1 block text-[10px] uppercase tracking-wider text-[#D8CCEA]">
                        Teams
                      </span>
                    </div>
                    <div className="rounded-2xl bg-[#1B0F2E] p-4 text-[#FFF7E6]">
                      <b className="ascent-display block text-xl sm:text-2xl font-extrabold text-[#FFE600]">
                        2
                      </b>
                      <span className="ascent-mono mt-1 block text-[10px] uppercase tracking-wider text-[#D8CCEA]">
                        Destinations
                      </span>
                    </div>
                    <div className="rounded-2xl bg-[#1B0F2E] p-4 text-[#FFF7E6]">
                      <b className="ascent-display block text-xl sm:text-2xl font-extrabold text-[#FFE600]">
                        10
                      </b>
                      <span className="ascent-mono mt-1 block text-[10px] uppercase tracking-wider text-[#D8CCEA]">
                        Finalists
                      </span>
                    </div>
                  </div>

                  <p className="ascent-mono text-xs uppercase tracking-[0.06em] text-[#1B0F2E]">
                    <b className="mr-2 rounded bg-[#1B0F2E] px-2 py-0.5 font-medium text-[#A4E22B]">
                      Registration
                    </b>
                    Opens 16 Dec · closes 2 Jan (Christ College, Luma) and 10 Jan (other colleges,
                    Unstop)
                  </p>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <PrimaryButton
                      href={HACKNSKY_INFO.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit hacknsky.in
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </PrimaryButton>
                    <SecondaryButton to="/datara/events">All DATARA Events</SecondaryButton>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <HacknSkyJourney />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. LATEST ANNOUNCEMENTS — Live Backend Notices */}
        <AnnouncementsPreview />

        {/* 7. ABOUT DATARA & 3 PILLARS — Violet Band */}
        <section
          id="about"
          className="border-b-[3px] border-[#1B0F2E] bg-[#5E1A93] py-16 sm:py-24 text-white"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
            <div data-reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6 space-y-3">
                <p className="ascent-eyebrow text-[#FFE600]">
                  The people. The purpose. The vision.
                </p>
                <h2 className="ascent-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.92] tracking-tight text-white">
                  Build. Rise. Reach beyond.
                </h2>
              </div>
              <p className="lg:col-span-6 text-base sm:text-lg text-[#E9DDF7]">
                DATARA ’27 is the flagship department festival organised by DELTA. It brings together
                technology, recognition, creativity and celebration, through technical competitions,
                distinguished award ceremonies, live entertainment and an extraordinary destination
                hackathon.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              {PILLAR_CARDS.map((pillar) => (
                <div
                  key={pillar.title}
                  data-reveal
                  style={{ backgroundColor: pillar.bg, color: pillar.fg }}
                  className="flex min-h-[200px] flex-col justify-between rounded-[28px] border-2 border-[#1B0F2E] p-7 shadow-[5px_5px_0_#1B0F2E] transition-transform hover:-translate-y-1.5"
                >
                  {pillar.icon}
                  <div>
                    <b className="ascent-display block text-3xl sm:text-4xl font-extrabold uppercase leading-none">
                      {pillar.title}
                    </b>
                    <span className="ascent-mono mt-2 block text-xs uppercase tracking-[0.12em]">
                      {pillar.subtitle}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div
                data-reveal
                className="rounded-[28px] border-2 border-white/35 p-7 space-y-3"
              >
                <h3 className="ascent-mono text-xs uppercase tracking-[0.12em] text-[#FFE600]">
                  Data Oriented Thinkers’ Association (DELTA)
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#EFE6FA]">
                  The student association of the {DATARA_META.department}, dedicated to fostering
                  innovation, technical excellence, creativity and collaboration through meaningful
                  learning experiences and student-led initiatives.
                </p>
              </div>
              <div
                data-reveal
                className="rounded-[28px] border-2 border-white/35 p-7 space-y-3"
              >
                <h3 className="ascent-mono text-xs uppercase tracking-[0.12em] text-[#FFE600]">
                  Christ College of Engineering (Autonomous), Irinjalakuda
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#EFE6FA]">
                  Committed to academic excellence, innovation and holistic development. Through
                  experiential learning, technical initiatives and student-led programmes, the
                  institution empowers future engineers to create meaningful impact.
                </p>
              </div>
            </div>

            <div>
              <PrimaryButton to="/datara/about">
                Read Full Story &amp; Vision
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PrimaryButton>
            </div>
          </div>
        </section>

        {/* 8. ORGANISING TEAM — Faculty & Student Coordinators */}
        <section
          id="team"
          className="border-b-[3px] border-[#1B0F2E] bg-[#FFF7E6] py-16 sm:py-24 text-[#1B0F2E]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
            <div
              data-reveal
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
            >
              <div>
                <p className="ascent-eyebrow text-[#087A93]">Organising team</p>
                <h2 className="ascent-display mt-3 text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight">
                  Talk to a human
                </h2>
              </div>
              <p className="max-w-sm text-sm sm:text-base text-[#5E5270]">
                Faculty and student coordinators leading DATARA ’27. Tap a number to call.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="ascent-mono text-xs uppercase tracking-[0.14em] text-[#5E5270]">
                Faculty coordinators
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                {FACULTY_COORDINATORS.map((person) => (
                  <a
                    key={person.name}
                    href={`tel:${person.phone.replace(/\s+/g, '')}`}
                    data-reveal
                    className="group flex items-center gap-4 rounded-[24px] border-2 border-[#1B0F2E] bg-[#FBEBC8] p-5 no-underline transition-transform hover:-translate-y-1 hover:bg-[#5E1A93] hover:text-white"
                  >
                    <span
                      aria-hidden="true"
                      className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#5E1A93] text-lg font-extrabold text-white group-hover:bg-white/20"
                    >
                      {getInitials(person.name)}
                    </span>
                    <div>
                      <b className="block text-base sm:text-lg font-extrabold">{person.name}</b>
                      <span className="block text-xs text-[#5E5270] group-hover:text-white/85">
                        {person.role}
                      </span>
                      <span className="ascent-mono mt-1 block text-xs font-medium">
                        {person.phone}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="ascent-mono text-xs uppercase tracking-[0.14em] text-[#5E5270]">
                Student coordinators
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {STUDENT_COORDINATORS.map((person, idx) => {
                  const palette = STUDENT_COLORS[idx % STUDENT_COLORS.length];
                  return (
                    <a
                      key={person.name}
                      href={`tel:${person.phone.replace(/\s+/g, '')}`}
                      data-reveal
                      className="flex flex-col gap-3 rounded-[24px] border-2 border-[#1B0F2E] bg-[#FBEBC8] p-5 no-underline transition-transform hover:-translate-y-1"
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: palette.bg, color: palette.fg }}
                        className="grid h-14 w-14 place-items-center rounded-full text-lg font-extrabold"
                      >
                        {getInitials(person.name)}
                      </span>
                      <div>
                        <b className="block text-base font-extrabold text-[#1B0F2E]">
                          {person.name}
                        </b>
                        <span className="block text-xs text-[#5E5270]">{person.role}</span>
                        <span className="ascent-mono mt-1.5 block text-xs font-medium text-[#1B0F2E]">
                          {person.phone}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 9. PARTNERSHIPS — Magenta Band with Concentric Rings */}
        <section
          id="partner"
          className="relative isolate overflow-hidden bg-[#E6177C] py-16 sm:py-24 text-white"
        >
          <div className="ascent-partner-rings" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
            <p data-reveal className="ascent-eyebrow text-[#FFE600]">
              Partnerships &amp; sponsorships
            </p>
            <h2
              data-reveal
              className="ascent-display text-5xl sm:text-7xl lg:text-8xl font-extrabold uppercase leading-[0.86] tracking-tight"
            >
              Let’s build <span className="text-[#FFE600]">together.</span>
            </h2>
            <p data-reveal className="max-w-xl text-base sm:text-xl text-white/95">
              Join us in empowering young innovators, celebrating excellence and creating
              extraordinary experiences.
            </p>
            <p
              data-reveal
              className="ascent-mono text-xs sm:text-sm uppercase tracking-[0.12em] text-[#FFE600]"
            >
              Sponsorships · Strategic collaborations · Institutional partnerships
            </p>
            <div data-reveal className="flex flex-wrap gap-4 pt-2">
              <PrimaryButton to="/datara/partners">
                Partner With Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton to="/datara/contact">Contact Team</SecondaryButton>
            </div>
          </div>
        </section>
      </div>
    </DataraLayout>
  );
}

import React, { useMemo, useRef, useState } from 'react';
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
import { buildRoadmapItems } from '../utils/roadmap';

const PILLAR_CARDS = [
  {
    title: 'Build.',
    subtitle: 'Turn ideas into impact.',
    bg: '#C20F66',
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
  { bg: '#C20F66', fg: '#FFFFFF' },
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

function LiveStatusStrip({ events }) {
  const { nowItem, nextItem, hackEvent } = useMemo(() => {
    const items = buildRoadmapItems(events, new Date(), 10);
    const live = items.filter((item) => item.status === 'Live');
    const upcoming = items.find((item) => item.status === 'Upcoming') || null;
    const hack = (Array.isArray(events) ? events : []).find((e) => e.slug === 'hacknsky') || null;
    return {
      nowItem: live.length > 0 ? live[live.length - 1] : null,
      nextItem: upcoming,
      hackEvent: hack,
    };
  }, [events]);

  return (
    <section
      aria-label="Festival status strip"
      className="ascent-on-dark relative z-[4] bg-[#1B0F2E] text-[#FFF7E6]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15">
          {/* Happening now */}
          <div className="py-5 md:pr-6">
            <p className="ascent-eyebrow text-[12px] text-[#A4E22B]">Happening now</p>
            <b className="ascent-display mt-2 flex items-center gap-2 text-lg sm:text-xl font-extrabold leading-tight">
              {nowItem ? (
                <>
                  <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#A4E22B] animate-pulse" aria-hidden="true" />
                  <span>{nowItem.title}</span>
                </>
              ) : (
                <span>Between stops</span>
              )}
            </b>
            <p className="mt-1 text-sm text-[#CFC3E2]">
              {nowItem
                ? [nowItem.date, nowItem.venue].filter(Boolean).join(' · ')
                : 'Follow the festival roadmap below for upcoming milestones.'}
            </p>
          </div>

          {/* Up next */}
          <div className="py-5 md:px-6">
            <p className="ascent-eyebrow text-[12px] text-[#A4E22B]">Up next</p>
            <b className="ascent-display mt-2 block text-lg sm:text-xl font-extrabold leading-tight">
              {nextItem ? nextItem.title : 'Season milestones'}
            </b>
            <p className="mt-1 text-sm text-[#CFC3E2]">
              {nextItem
                ? [nextItem.date, nextItem.timeLabel].filter(Boolean).join(' · ')
                : 'Check announcements for upcoming programme updates.'}
            </p>
          </div>

          {/* Flagship Hackathon */}
          <div className="py-5 md:pl-6">
            <p className="ascent-eyebrow text-[12px] text-[#A4E22B]">HACKnSKY Flagship</p>
            <b className="ascent-display mt-2 block text-lg sm:text-xl font-extrabold leading-tight">
              {HACKNSKY_INFO.dates}
            </b>
            <p className="mt-1 text-sm text-[#CFC3E2]">
              {HACKNSKY_INFO.prizePool} · {HACKNSKY_INFO.venue}.{' '}
              <Link
                to={hackEvent ? '/datara/hacknsky' : '/datara/events'}
                className="font-semibold text-[#FFE600] underline underline-offset-4 hover:text-white"
              >
                Explore details
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function AnnouncementsPreview() {
  const { announcements, status } = useAnnouncements();
  const visible = Array.isArray(announcements) ? announcements.slice(0, 2) : [];

  if (status === 'loading' || status === 'error' || visible.length === 0) {
    return null;
  }

  return (
    <section
      id="notices"
      aria-labelledby="notices-title"
      className="bg-[#FFF7E6] py-16 sm:py-24 text-[#1B0F2E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div
          data-reveal
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="ascent-eyebrow text-[#B84A00]">Announcements</p>
            <h2 id="notices-title" className="ascent-h2 mt-3 text-[#1B0F2E]">
              Latest notices
            </h2>
          </div>
          <Link
            to="/datara/announcements"
            className="ascent-mono text-xs font-medium uppercase tracking-[0.1em] text-[#5E1A93] underline decoration-2 underline-offset-4 hover:text-[#C20F66]"
          >
            All Announcements →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {visible.map((item) => (
            <article
              key={item.id}
              data-reveal
              className="rounded-[24px] border-2 border-[#1B0F2E] bg-white p-6 sm:p-7 transition-colors duration-200 hover:bg-[#FBEBC8] flex flex-col gap-3"
            >
              <div className="flex flex-wrap gap-2">
                {item.pinned && (
                  <span className="ascent-mono rounded-full bg-[#C20F66] px-3 py-0.5 text-[11.5px] font-medium uppercase tracking-[0.1em] text-white">
                    Pinned
                  </span>
                )}
                {item.category && (
                  <span className="ascent-mono rounded-full border-[1.5px] border-[#1B0F2E] px-3 py-0.5 text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#1B0F2E]">
                    {item.category}
                  </span>
                )}
              </div>
              <h3 className="ascent-display text-xl sm:text-2xl font-extrabold leading-tight tracking-[-0.015em] text-[#1B0F2E]">
                {item.title}
              </h3>
              {item.summary && (
                <p className="text-[15.5px] leading-relaxed text-[#54486A]">{item.summary}</p>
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
  const [liveEvents, setLiveEvents] = useState([]);
  useScrollReveal(rootRef);

  return (
    <DataraLayout>
      <div ref={rootRef}>
        {/* 1. HERO — "The Ascent, v2": Warm Paper + Tilted Countdown Card + Mountain Cable Car */}
        <section
          id="top"
          aria-labelledby="hero-title"
          className="relative overflow-hidden bg-[#FFF7E6] pt-8 sm:pt-12 lg:pt-14 text-[#1B0F2E]"
        >
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-36 sm:pb-48 lg:pb-60">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left: Display Statement */}
              <div className="lg:col-span-7 space-y-5">
                <p
                  className="ascent-eyebrow ascent-hero-item text-[#C20F66]"
                  style={{ '--d': '0.05s' }}
                >
                  DELTA presents · {DATARA_META.subtitle}
                </p>

                <h1
                  id="hero-title"
                  className="ascent-display--condensed text-[clamp(3.3rem,8vw,7.4rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.02em]"
                >
                  <span className="sr-only">DATARA ’27 — </span>
                  <span
                    className="ascent-hero-item block text-[#E6177C]"
                    style={{ '--d': '0.12s' }}
                  >
                    Build.
                  </span>
                  <span
                    className="ascent-hero-item block text-[#5E1A93]"
                    style={{ '--d': '0.22s' }}
                  >
                    Rise.
                  </span>
                  <span
                    className="ascent-hero-item mt-1 block text-[0.74em] leading-none text-[#087A93]"
                    style={{ '--d': '0.32s' }}
                  >
                    Reach beyond.
                  </span>
                </h1>

                <p
                  className="ascent-hero-item max-w-[54ch] text-base sm:text-lg leading-relaxed text-[#54486A]"
                  style={{ '--d': '0.42s' }}
                >
                  A celebration of innovation, excellence and extraordinary experiences. Six stops
                  between 14 December and 23 January: Main Day, Pro Show, and a hackathon that ends
                  on a cable car.
                </p>

                <div
                  className="ascent-hero-item flex flex-wrap gap-3 pt-1"
                  style={{ '--d': '0.52s' }}
                >
                  <PrimaryButton to="/datara/events" variant="accent">
                    <span>Explore the events</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </PrimaryButton>
                  <SecondaryButton href="#route">See the route</SecondaryButton>
                </div>
              </div>

              {/* Right: Sun Halo + Dark Tilted Countdown Card + Official Logo Plate */}
              <div
                className="ascent-hero-item lg:col-span-5 relative isolate mt-4 lg:mt-0"
                style={{ '--d': '0.36s' }}
              >
                <div className="ascent-sun" aria-hidden="true" />
                <div className="ascent-count-card mx-auto max-w-[540px]">
                  <div className="rounded-2xl bg-[#FFF7E6] px-4 py-3">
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
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                    <p className="ascent-eyebrow text-[12px] text-[#A4E22B]">
                      <span>Counting Down to Main Day</span>
                      <span aria-hidden="true">· IST</span>
                    </p>
                    <a
                      href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=DATARA%20%E2%80%9927%20%E2%80%94%20Main%20Day&dates=20270116T043000Z/20270116T100000Z&location=Christ%20College%20of%20Engineering%20(Autonomous)%2C%20Irinjalakuda&details=DATARA%20%E2%80%9927%20Main%20Day%20at%20Christ%20College%20of%20Engineering."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ascent-mono inline-flex items-center gap-1 text-[11.5px] uppercase tracking-[0.08em] text-[#A4E22B] underline underline-offset-4 hover:text-[#FFE600]"
                    >
                      <span>+ Add to calendar</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>

                  <CountdownContainer />

                  <dl className="mt-4 grid grid-cols-2 border-t border-white/20 pt-3.5">
                    <div className="pr-3">
                      <dt className="ascent-mono text-[11.5px] uppercase tracking-[0.12em] text-[#CFC3E2]">
                        Main Day · 10 AM
                      </dt>
                      <dd className="ascent-display mt-1 text-lg sm:text-xl font-extrabold leading-tight text-[#FFF7E6]">
                        16 Jan 2027
                        <small className="mt-0.5 block font-sans text-xs font-medium text-[#CFC3E2]">
                          Christ College of Engineering
                        </small>
                      </dd>
                    </div>
                    <div className="border-l border-white/20 pl-4">
                      <dt className="ascent-mono text-[11.5px] uppercase tracking-[0.12em] text-[#CFC3E2]">
                        HACKnSKY
                      </dt>
                      <dd className="ascent-display mt-1 text-lg sm:text-xl font-extrabold leading-tight text-[#FFF7E6]">
                        22–23 Jan 2027
                        <small className="mt-0.5 block font-sans text-xs font-medium text-[#CFC3E2]">
                          RiverEdge &amp; Sky Storm
                        </small>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2]">
            <HeroMountainScene />
          </div>
        </section>

        {/* 2. LIVE INFORMATION STRIP */}
        <LiveStatusStrip events={liveEvents} />

        {/* 3. FESTIVAL ROADMAP — Sticky Left + Scroll-Following Cable-Car Rail */}
        <section
          id="route"
          aria-labelledby="route-title"
          className="bg-[#FFF7E6] py-16 sm:py-24 text-[#1B0F2E]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div data-reveal className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
                <p className="ascent-eyebrow text-[#C20F66]">Festival roadmap</p>
                <h2 id="route-title" className="ascent-h2 text-[#1B0F2E]">
                  From launch to summit
                </h2>
                <p className="max-w-[44ch] text-base sm:text-lg text-[#54486A]">
                  Six stops between 14 December 2026 and 23 January 2027. Scroll to ride the cable
                  car along the route.
                </p>
                <p
                  aria-hidden="true"
                  className="ascent-mono flex flex-wrap gap-x-5 gap-y-2 pt-1 text-[12px] uppercase tracking-[0.08em] text-[#54486A]"
                >
                  <span className="inline-flex items-center gap-2">
                    <i className="inline-block h-2.5 w-2.5 rounded-full bg-[#1B0F2E]" />
                    Done
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <i className="inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-[#1B0F2E] bg-[#A4E22B]" />
                    Under way
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <i className="inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-[#1B0F2E]" />
                    Coming up
                  </span>
                </p>
                <div className="pt-2">
                  <Link
                    to="/datara/schedule"
                    className="ascent-mono inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.1em] text-[#5E1A93] underline decoration-2 underline-offset-4 hover:text-[#C20F66]"
                  >
                    View Full Schedule →
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <RoadmapContainer />
              </div>
            </div>
          </div>
        </section>

        {/* 4. FEATURED EVENTS BENTO + MAIN DAY HOUR-BY-HOUR — Warm Paper-2 Band */}
        <section
          id="events"
          aria-labelledby="datara-featured-events-heading"
          className="bg-[#FBEBC8] py-16 sm:py-24 text-[#1B0F2E]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div
              data-reveal
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
            >
              <div>
                <p className="ascent-eyebrow text-[#5E1A93]">Highlights of DATARA ’27</p>
                <h2
                  id="datara-featured-events-heading"
                  className="ascent-h2 mt-3 capitalize text-[#1B0F2E]"
                >
                  featured events
                </h2>
              </div>
              <SecondaryButton to="/datara/events">View All Events</SecondaryButton>
            </div>

            <div
              data-testid="datara-featured-events-grid"
              className="datara-events-grid ascent-bento"
            >
              <EventCardsContainer
                featuredOnly
                onEventsLoaded={setLiveEvents}
                renderAfterCards={(events) => <MainDayGantt events={events} />}
              />
            </div>
          </div>
        </section>

        {/* 5. DEDICATED HACKnSKY SECTION — Lime Card + Journey Illustration */}
        <section
          id="hacknsky"
          aria-labelledby="hack-title"
          className="bg-[#FFF7E6] py-16 sm:py-24 text-[#1B0F2E]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div
              data-reveal
              className="relative overflow-hidden rounded-[36px] bg-[#A4E22B] p-6 sm:p-12 lg:p-14"
            >
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7 space-y-5">
                  <p className="ascent-eyebrow text-[#1B0F2E]">
                    <Mountain className="h-4 w-4" aria-hidden="true" />
                    <span>Flagship · {HACKNSKY_INFO.dates}</span>
                  </p>
                  <h2
                    id="hack-title"
                    className="ascent-display--condensed text-[clamp(3.1rem,6.8vw,6rem)] font-extrabold leading-[0.84] tracking-[-0.04em] text-[#1B0F2E]"
                  >
                    HACK<em className="not-italic text-[#5E1A93]">n</em>SKY
                  </h2>
                  <p className="text-xl sm:text-2xl font-bold text-[#1B0F2E]">
                    {HACKNSKY_INFO.tagline}
                  </p>
                  <p className="max-w-[50ch] text-base sm:text-lg leading-relaxed text-[#1B0F2E]/90">
                    {HACKNSKY_INFO.description}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                    <div className="rounded-2xl bg-[#1B0F2E] px-4 py-3.5 text-[#FFF7E6]">
                      <b className="ascent-display--condensed block text-xl sm:text-2xl font-extrabold text-[#FFE600]">
                        ₹50,000
                      </b>
                      <span className="ascent-mono mt-1 block text-[11px] uppercase tracking-[0.08em] text-[#E3D9F2]">
                        Prize pool
                      </span>
                    </div>
                    <div className="rounded-2xl bg-[#1B0F2E] px-4 py-3.5 text-[#FFF7E6]">
                      <b className="ascent-display--condensed block text-xl sm:text-2xl font-extrabold text-[#FFE600]">
                        20
                      </b>
                      <span className="ascent-mono mt-1 block text-[11px] uppercase tracking-[0.08em] text-[#E3D9F2]">
                        Teams
                      </span>
                    </div>
                    <div className="rounded-2xl bg-[#1B0F2E] px-4 py-3.5 text-[#FFF7E6]">
                      <b className="ascent-display--condensed block text-xl sm:text-2xl font-extrabold text-[#FFE600]">
                        2
                      </b>
                      <span className="ascent-mono mt-1 block text-[11px] uppercase tracking-[0.08em] text-[#E3D9F2]">
                        Destinations
                      </span>
                    </div>
                    <div className="rounded-2xl bg-[#1B0F2E] px-4 py-3.5 text-[#FFF7E6]">
                      <b className="ascent-display--condensed block text-xl sm:text-2xl font-extrabold text-[#FFE600]">
                        10
                      </b>
                      <span className="ascent-mono mt-1 block text-[11px] uppercase tracking-[0.08em] text-[#E3D9F2]">
                        Finalists
                      </span>
                    </div>
                  </div>

                  <div className="rounded-[18px] bg-white/55 p-4 space-y-2">
                    <h3 className="ascent-mono flex flex-wrap items-center gap-2 text-[12px] font-medium uppercase tracking-[0.1em] text-[#1B0F2E]">
                      <span>Registration Portal</span>
                      <span className="rounded-full bg-[#1B0F2E] px-2.5 py-0.5 text-[#A4E22B]">
                        hacknsky.in
                      </span>
                    </h3>
                    <div className="space-y-1.5 text-[15px] text-[#1B0F2E]">
                      <div className="flex flex-wrap justify-between gap-2">
                        <span><b>Venues</b> · RiverEdge Resort &amp; Sky Storm</span>
                        <span className="ascent-mono text-xs uppercase">{HACKNSKY_INFO.dates}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <PrimaryButton
                      href={HACKNSKY_INFO.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="accent"
                    >
                      <span>Visit hacknsky.in</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </PrimaryButton>
                    <SecondaryButton to="/datara/hacknsky">
                      <span>HACKnSKY Page</span>
                    </SecondaryButton>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <HacknSkyJourney />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. LATEST ANNOUNCEMENTS */}
        <AnnouncementsPreview />

        {/* 7. ABOUT DATARA & 3 PILLARS — Violet Band */}
        <section
          id="about"
          aria-labelledby="about-title"
          className="ascent-on-dark bg-[#5E1A93] py-16 sm:py-24 text-white"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div data-reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6 space-y-3">
                <p className="ascent-eyebrow text-[#FFE600]">
                  The people. The purpose. The vision.
                </p>
                <h2 id="about-title" className="ascent-h2 text-white max-w-[14ch]">
                  Build. Rise. Reach beyond.
                </h2>
              </div>
              <p className="lg:col-span-6 max-w-[50ch] text-base sm:text-lg leading-relaxed text-[#EDE3F8]">
                DATARA ’27 is the flagship department festival organised by DELTA. It brings together
                technology, recognition, creativity and celebration, through technical competitions,
                distinguished award ceremonies, live entertainment and an extraordinary destination
                hackathon.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {PILLAR_CARDS.map((pillar) => (
                <div
                  key={pillar.title}
                  data-reveal
                  style={{ backgroundColor: pillar.bg, color: pillar.fg }}
                  className="flex min-h-[200px] sm:min-h-[240px] flex-col justify-between rounded-[24px] p-6 sm:p-7 transition-transform duration-300 hover:-translate-y-1.5"
                >
                  {pillar.icon}
                  <div>
                    <b className="ascent-display block text-3xl sm:text-4xl font-extrabold leading-none">
                      {pillar.title}
                    </b>
                    <span className="ascent-mono mt-2 block text-[12px] font-medium uppercase tracking-[0.1em]">
                      {pillar.subtitle}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div
                data-reveal
                className="rounded-[24px] border-[1.5px] border-white/40 p-6 sm:p-7 space-y-2.5"
              >
                <h3 className="ascent-mono text-[12.5px] font-medium uppercase tracking-[0.1em] text-[#FFE600]">
                  Data Oriented Thinkers’ Association (DELTA)
                </h3>
                <p className="text-[15.5px] leading-relaxed text-[#F1E9FB]">
                  The student association of the {DATARA_META.department}, dedicated to fostering
                  innovation, technical excellence, creativity and collaboration through meaningful
                  learning experiences and student-led initiatives.
                </p>
              </div>
              <div
                data-reveal
                className="rounded-[24px] border-[1.5px] border-white/40 p-6 sm:p-7 space-y-2.5"
              >
                <h3 className="ascent-mono text-[12.5px] font-medium uppercase tracking-[0.1em] text-[#FFE600]">
                  Christ College of Engineering (Autonomous), Irinjalakuda
                </h3>
                <p className="text-[15.5px] leading-relaxed text-[#F1E9FB]">
                  Committed to academic excellence, innovation and holistic development. Through
                  experiential learning, technical initiatives and student-led programmes, the
                  institution empowers future engineers to create meaningful impact.
                </p>
              </div>
            </div>

            <div>
              <PrimaryButton to="/datara/about" variant="light">
                <span>Read Full Story &amp; Vision</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </PrimaryButton>
            </div>
          </div>
        </section>

        {/* 8. ORGANISING TEAM — Faculty & Student Coordinators */}
        <section
          id="team"
          aria-labelledby="team-title"
          className="bg-[#FFF7E6] py-16 sm:py-24 text-[#1B0F2E]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div
              data-reveal
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
            >
              <div>
                <p className="ascent-eyebrow text-[#087A93]">Organising team</p>
                <h2 id="team-title" className="ascent-h2 mt-3 text-[#1B0F2E]">
                  Talk to a human
                </h2>
              </div>
              <div className="space-y-2">
                <p className="max-w-[40ch] text-base text-[#54486A]">
                  Faculty and student coordinators leading DATARA ’27. Tap a number to call.
                </p>
                <Link
                  to="/datara/team"
                  className="ascent-mono inline-block text-xs font-medium uppercase tracking-[0.1em] text-[#5E1A93] underline decoration-2 underline-offset-4 hover:text-[#C20F66]"
                >
                  Full Organising Team →
                </Link>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="ascent-mono text-[12.5px] font-medium uppercase tracking-[0.12em] text-[#54486A]">
                Faculty coordinators
              </h3>
              <div className="grid gap-3 md:grid-cols-2">
                {FACULTY_COORDINATORS.map((person) => (
                  <a
                    key={person.name}
                    href={`tel:${person.phone.replace(/\s+/g, '')}`}
                    data-reveal
                    className="group flex items-center gap-3.5 rounded-[20px] bg-[#FBEBC8] px-5 py-4 text-[#1B0F2E] no-underline transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5E1A93] hover:text-white"
                  >
                    <span
                      aria-hidden="true"
                      className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-[#5E1A93] text-base font-extrabold text-white group-hover:bg-white/20"
                    >
                      {getInitials(person.name)}
                    </span>
                    <div>
                      <b className="block text-[17px] font-extrabold leading-tight">{person.name}</b>
                      <span className="mt-0.5 block text-sm text-[#54486A] group-hover:text-white/85">
                        {person.role}
                      </span>
                      <span className="ascent-mono mt-1 block text-[13px]">
                        {person.phone}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="ascent-mono text-[12.5px] font-medium uppercase tracking-[0.12em] text-[#54486A]">
                Student coordinators
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {STUDENT_COORDINATORS.map((person, idx) => {
                  const palette = STUDENT_COLORS[idx % STUDENT_COLORS.length];
                  return (
                    <a
                      key={person.name}
                      href={`tel:${person.phone.replace(/\s+/g, '')}`}
                      data-reveal
                      className="group flex flex-row sm:flex-col items-center sm:items-start gap-3.5 rounded-[20px] bg-[#FBEBC8] p-5 text-[#1B0F2E] no-underline transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1B0F2E] hover:text-[#FFF7E6]"
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: palette.bg, color: palette.fg }}
                        className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full text-base font-extrabold"
                      >
                        {getInitials(person.name)}
                      </span>
                      <div>
                        <b className="block text-[17px] font-extrabold leading-tight">
                          {person.name}
                        </b>
                        <span className="mt-0.5 block text-sm text-[#54486A] group-hover:text-[#CFC3E2]">
                          {person.role}
                        </span>
                        <span className="ascent-mono mt-1.5 block text-[13px]">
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

        {/* 9. PARTNERSHIPS — Magenta-D Band with Concentric Rings */}
        <section
          id="partner"
          aria-labelledby="partner-title"
          className="ascent-on-dark relative isolate overflow-hidden bg-[#C20F66] py-16 sm:py-24 text-white"
        >
          <div className="ascent-partner-rings" aria-hidden="true" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
            <p data-reveal className="ascent-eyebrow text-[#FFE600]">
              Partnerships &amp; sponsorships
            </p>
            <h2
              id="partner-title"
              data-reveal
              className="ascent-display--condensed text-[clamp(3rem,8.5vw,7.4rem)] font-extrabold leading-[0.86] tracking-[-0.035em]"
            >
              Let’s build <span className="text-[#FFE600]">together.</span>
            </h2>
            <p data-reveal className="max-w-[52ch] text-base sm:text-xl leading-relaxed text-white/95">
              Join us in empowering young innovators, celebrating excellence and creating
              extraordinary experiences.
            </p>
            <p
              data-reveal
              className="ascent-mono text-[12.5px] font-medium uppercase tracking-[0.1em] text-[#FFE600]"
            >
              Sponsorships · Strategic collaborations · Institutional partnerships
            </p>
            <div data-reveal className="flex flex-wrap gap-3 pt-2">
              <PrimaryButton to="/datara/partners" variant="light">
                <span>Partner With Us</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton to="/datara/contact" light>
                Contact Team
              </SecondaryButton>
            </div>
          </div>
        </section>
      </div>
    </DataraLayout>
  );
}

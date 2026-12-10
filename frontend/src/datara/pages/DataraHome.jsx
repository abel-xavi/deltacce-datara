import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ExternalLink, Sparkles, Trophy } from 'lucide-react';
import DataraLayout from '../components/DataraLayout';
import SectionHeading from '../components/SectionHeading';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import Countdown from '../components/Countdown';
import EventCard from '../components/EventCard';
import AnnouncementCard from '../components/AnnouncementCard';
import PartnerCard from '../components/PartnerCard';
import GalleryGrid from '../components/GalleryGrid';
import EmptyState from '../components/EmptyState';
import {
  DATARA_META,
  FEATURED_EVENTS,
  HACKNSKY_INFO,
  IMPORTANT_DATES,
} from '../data/events';
import { INITIAL_ANNOUNCEMENTS } from '../data/announcements';
import { INITIAL_PARTNERS } from '../data/partners';
import { INITIAL_GALLERY_IMAGES } from '../data/gallery';

function computeCountdown(targetIso, endIso) {
  const now = Date.now();
  const start = new Date(targetIso).getTime();
  const end = new Date(endIso).getTime();

  if (now >= start && now <= end) {
    return { phase: 'during', parts: { days: 0, hours: 0, minutes: 0, seconds: 0 } };
  }
  if (now > end) {
    return { phase: 'after', parts: { days: 0, hours: 0, minutes: 0, seconds: 0 } };
  }

  const diff = Math.max(0, start - now);
  return {
    phase: 'before',
    parts: {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    },
  };
}

export default function DataraHome() {
  const [countdown, setCountdown] = useState(() =>
    computeCountdown(DATARA_META.mainDayIso, DATARA_META.mainDayEndIso)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(computeCountdown(DATARA_META.mainDayIso, DATARA_META.mainDayEndIso));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <DataraLayout>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-[#48116D] text-[#FAF8F5]">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#D81B81]/30 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#00C5C2]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C7F23B]/40 bg-[#C7F23B]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C7F23B]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {DATARA_META.period}
            </span>

            <h1 className="mt-6 datara-heading text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#FAF8F5]">
              {DATARA_META.name}
            </h1>

            <p className="mt-4 datara-heading text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#FFBC38]">
              {DATARA_META.tagline}
            </p>

            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#EAE5F0]/90">
              A celebration of ideas, innovation, and the Data Science community — organised by{' '}
              {DATARA_META.organiser}, {DATARA_META.department}, {DATARA_META.college}.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PrimaryButton
                to="/datara/events"
                className="!bg-[#C7F23B] !text-[#171717] hover:!bg-[#FFBC38]"
              >
                Explore Events
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PrimaryButton>
              <Link
                to="/datara/schedule"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F5]/35 px-6 py-3 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-white/10"
              >
                View Schedule
              </Link>
            </div>
          </div>

          {/* Asymmetric Hero Info Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-7 backdrop-blur-sm">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#64C7ED]">
                Main Day
              </div>
              <div className="mt-2 datara-heading text-3xl font-bold text-[#FAF8F5]">
                {DATARA_META.mainDayDate}
              </div>
              <p className="mt-2 text-sm text-[#EAE5F0]/80">
                Department Day · Women in Excellence · Pro Show
              </p>
              <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-between text-xs text-[#EAE5F0]/75">
                <span>Timezone: {DATARA_META.timezone}</span>
                <span>Irinjalakuda, Kerala</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Countdown Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 -mt-8 relative z-10">
        <div className="rounded-3xl border border-[#48116D]/15 bg-[#FAF8F5] p-6 sm:p-8 shadow-md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D81B81]">
                Countdown to Main Day
              </span>
              <h2 className="mt-1 datara-heading text-2xl font-bold text-[#171717]">
                {DATARA_META.mainDayDate} ({DATARA_META.timezone})
              </h2>
            </div>
            <Countdown parts={countdown.parts} phase={countdown.phase} />
          </div>
        </div>
      </section>

      {/* 3. About Preview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About DATARA '27"
              title="Where Data Science meets creativity and community."
              subtitle={`${DATARA_META.name} is the flagship department festival organised by ${DATARA_META.organiser} at ${DATARA_META.college}.`}
            />
            <div className="mt-6">
              <SecondaryButton to="/datara/about">Read More About DATARA</SecondaryButton>
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#EAE5F0] p-5">
              <div className="datara-heading text-2xl font-bold text-[#48116D]">4+</div>
              <div className="mt-1 text-xs font-semibold text-[#171717]/75">Flagship Experiences</div>
            </div>
            <div className="rounded-2xl bg-[#FFBC38]/25 p-5">
              <div className="datara-heading text-2xl font-bold text-[#171717]">5</div>
              <div className="mt-1 text-xs font-semibold text-[#171717]/75">Women in Excellence Awards</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Events */}
      <section className="bg-[#EAE5F0]/55 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Flagship Experiences"
              title="Featured Events"
              subtitle="Explore the core highlights of DATARA '27."
            />
            <SecondaryButton to="/datara/events">All Events</SecondaryButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_EVENTS.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. HACKnSKY Promotional Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="rounded-3xl bg-[#171717] text-[#FAF8F5] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <span className="inline-block rounded-full bg-[#00C5C2]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#00C5C2]">
              Separate Event & Website
            </span>
            <h2 className="mt-4 datara-heading text-3xl sm:text-4xl font-bold text-[#FAF8F5]">
              {HACKNSKY_INFO.title}
            </h2>
            <p className="mt-2 text-sm font-semibold text-[#C7F23B]">
              {HACKNSKY_INFO.tagline} · {HACKNSKY_INFO.dates}
            </p>
            <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#EAE5F0]/80 leading-relaxed">
              {HACKNSKY_INFO.description}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between gap-5">
            <div className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-left lg:text-right w-full lg:w-auto">
              <div className="flex items-center lg:justify-end gap-2 text-xs font-bold uppercase tracking-wider text-[#FFBC38]">
                <Trophy className="h-4 w-4" aria-hidden="true" />
                Prize Pool
              </div>
              <div className="mt-1 datara-heading text-3xl font-bold text-[#FAF8F5]">
                {HACKNSKY_INFO.prizePool}
              </div>
            </div>

            {HACKNSKY_INFO.externalUrl ? (
              <PrimaryButton
                href={HACKNSKY_INFO.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="!bg-[#00C5C2] !text-[#171717]"
              >
                Visit HACKnSKY Website
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </PrimaryButton>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-[#EAE5F0]/80">
                Official HACKnSKY URL: TBD
              </span>
            )}
          </div>
        </div>
      </section>

      {/* 6. Important Dates Timeline */}
      <section className="bg-white py-20 border-y border-[#48116D]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Key Milestones"
            title="Important Dates"
            subtitle="Confirmed dates across the DATARA '27 event period."
          />

          <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {IMPORTANT_DATES.map((item, idx) => (
              <li
                key={item.date}
                className="rounded-2xl border border-[#48116D]/15 bg-[#FAF8F5] p-5 flex items-start gap-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#48116D] text-xs font-bold text-[#C7F23B]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D81B81]">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.date}
                  </div>
                  <div className="mt-1 datara-heading text-base font-bold text-[#171717]">
                    {item.title}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Announcements Preview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <SectionHeading eyebrow="Updates" title="Latest Announcements" />
          <SecondaryButton to="/datara/announcements">All Announcements</SecondaryButton>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {INITIAL_ANNOUNCEMENTS.map((item) => (
            <AnnouncementCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* 8. Partners Preview */}
      <section className="bg-[#EAE5F0]/45 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <SectionHeading eyebrow="Collaborations" title="Partners & Sponsors" />
            <SecondaryButton to="/datara/partners">View Partners</SecondaryButton>
          </div>
          {INITIAL_PARTNERS.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {INITIAL_PARTNERS.map((p) => (
                <PartnerCard key={p.id} partner={p} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Partners to be Announced"
              description="Approved sponsors and institutional partners will be showcased here once confirmed."
            />
          )}
        </div>
      </section>

      {/* 9. Gallery Preview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <SectionHeading eyebrow="Moments" title="Gallery" />
          <SecondaryButton to="/datara/gallery">Full Gallery</SecondaryButton>
        </div>
        <GalleryGrid images={INITIAL_GALLERY_IMAGES} />
      </section>

      {/* 10. Contact CTA */}
      <section className="bg-[#48116D] text-[#FAF8F5] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="datara-heading text-3xl font-bold">Have questions or want to partner?</h2>
            <p className="mt-2 text-sm text-[#EAE5F0]/85">
              Reach out to the DATARA '27 organising team for enquiries or sponsorships.
            </p>
          </div>
          <PrimaryButton
            to="/datara/contact"
            className="!bg-[#C7F23B] !text-[#171717] hover:!bg-[#FFBC38]"
          >
            Contact Us
          </PrimaryButton>
        </div>
      </section>
    </DataraLayout>
  );
}

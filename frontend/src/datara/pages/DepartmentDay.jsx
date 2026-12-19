import React from 'react';
import { Award, ArrowRight, Calendar, Clock, MapPin } from 'lucide-react';
import DataraLayout from '../components/DataraLayout';
import DataraPageHeader from '../components/DataraPageHeader';
import EventHeroBanner from '../components/EventHeroBanner';
import PrimaryButton from '../components/PrimaryButton';
import { EventCalendarLinks, EventStatusBadge, PublishedEventGate } from '../integration';
import EmptyState from '../components/EmptyState';
import { FEATURED_EVENTS } from '../data/events';

export default function DepartmentDay() {
  const event = FEATURED_EVENTS.find((e) => e.id === 'department-day');

  return (
    <PublishedEventGate slug="department-day">
      {(liveEvent) => (
        <DataraLayout>
          <DataraPageHeader
            variant="violet"
            eyebrow="Main Event · 16 January 2027"
            title={liveEvent.title || 'Department Day'}
            subtitle={liveEvent.description || event?.summary}
          >
            <div className="flex flex-wrap items-center gap-3">
              <EventStatusBadge slug="department-day" />
              <span className="ascent-mono rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#FFE600]">
                16 January 2027 · 10:00 AM – 1:00 PM (IST)
              </span>
            </div>
          </DataraPageHeader>

          <section className="mx-auto max-w-5xl px-4 sm:px-6 py-14 sm:py-16 space-y-10">
            <EventHeroBanner
              event={liveEvent}
              title={liveEvent.title || 'Department Day'}
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="rounded-[24px] border-2 border-[#1B0F2E] bg-white p-6 shadow-[4px_4px_0_#1B0F2E]">
                <div className="ascent-mono flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#5E1A93]">
                  <Calendar className="h-4 w-4 text-[#E6177C]" aria-hidden="true" />
                  Date
                </div>
                <div className="ascent-display mt-2 text-xl font-extrabold text-[#1B0F2E]">
                  16 January 2027
                </div>
              </div>
              <div className="rounded-[24px] border-2 border-[#1B0F2E] bg-white p-6 shadow-[4px_4px_0_#1B0F2E]">
                <div className="ascent-mono flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#5E1A93]">
                  <Clock className="h-4 w-4 text-[#E6177C]" aria-hidden="true" />
                  Time
                </div>
                <div className="ascent-display mt-2 text-xl font-extrabold text-[#1B0F2E]">
                  10:00 AM – 1:00 PM (IST)
                </div>
              </div>
              <div className="rounded-[24px] border-2 border-[#1B0F2E] bg-white p-6 shadow-[4px_4px_0_#1B0F2E]">
                <div className="ascent-mono flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#5E1A93]">
                  <MapPin className="h-4 w-4 text-[#E6177C]" aria-hidden="true" />
                  Venue
                </div>
                <div className="ascent-display mt-2 text-xl font-extrabold text-[#1B0F2E]">
                  Christ College of Engineering
                </div>
              </div>
            </div>

            {/* Related DISHA '27 Highlight */}
            <div className="rounded-[28px] border-2 border-[#1B0F2E] bg-[#E6177C] p-6 sm:p-8 text-white shadow-[6px_6px_0_#1B0F2E] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <p className="ascent-eyebrow text-[#FFE600]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  During Department Day
                </p>
                <h2 className="ascent-display text-2xl sm:text-3xl font-extrabold uppercase">
                  DISHA ’27 — Women in Excellence
                </h2>
                <p className="max-w-2xl text-sm sm:text-base text-white/90">
                  Award ceremony held during Department Day (10 AM – 1 PM), honouring inspiring women
                  across five award categories.
                </p>
              </div>
              <PrimaryButton to="/datara/events/women-in-excellence" className="shrink-0">
                Explore DISHA ’27
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </PrimaryButton>
            </div>

            <EventCalendarLinks slug="department-day" />

            <EmptyState
              title="Programme, Speakers & Guests: To Be Announced"
              description="The detailed Department Day agenda and guest list will be published here once confirmed by the organisers."
            />
          </section>
        </DataraLayout>
      )}
    </PublishedEventGate>
  );
}

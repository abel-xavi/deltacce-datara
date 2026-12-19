import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import DataraLayout from '../components/DataraLayout';
import DataraPageHeader from '../components/DataraPageHeader';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import { EventCardsContainer } from '../integration';

export default function DataraEvents() {
  return (
    <DataraLayout>
      <DataraPageHeader
        variant="paper"
        eyebrow="Highlights of DATARA ’27"
        title="DATARA '27 Events"
        subtitle="Explore all published DATARA '27 flagship programmes, competitions, and events — from technical pre-events to Main Day and HACKnSKY."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-16 space-y-12">
        <div data-testid="datara-events-grid" className="datara-events-grid">
          <EventCardsContainer />
        </div>

        {/* Ascent Schedule & HACKnSKY Callout */}
        <div className="rounded-[28px] border-2 border-[#1B0F2E] bg-[#A4E22B] p-6 sm:p-10 shadow-[6px_6px_0_#1B0F2E] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="ascent-eyebrow text-[#5E1A93]">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              14 Dec 2026 – 23 Jan 2027
            </p>
            <h2 className="ascent-display text-2xl sm:text-3xl font-extrabold uppercase text-[#1B0F2E]">
              See the Full Ascent &amp; Main Day Timeline
            </h2>
            <p className="max-w-2xl text-sm sm:text-base text-[#1B0F2E]/85">
              View the six-stop festival roadmap, the Main Day hour-by-hour schedule, and the
              two-destination HACKnSKY route.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <PrimaryButton to="/datara/schedule">
              View Schedule
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </PrimaryButton>
            <SecondaryButton to="/datara/events/hacknsky">HACKnSKY</SecondaryButton>
          </div>
        </div>
      </section>
    </DataraLayout>
  );
}

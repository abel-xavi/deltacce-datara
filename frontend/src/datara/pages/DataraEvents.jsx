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
        tone="paper-2"
        eyebrow="Highlights of DATARA ’27"
        title="DATARA '27 Events"
        subtitle="Explore all published DATARA '27 flagship programmes, registration links, competitions, and events — from Technical Pre-Events to Main Day and HACKnSKY."
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-12">
        <div data-testid="datara-events-grid" className="datara-events-grid ascent-bento">
          <EventCardsContainer />
        </div>

        {/* Ascent Schedule & HACKnSKY Callout */}
        <div className="rounded-[32px] bg-[#A4E22B] p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="ascent-eyebrow text-[#1B0F2E]">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>14 Dec 2026 – 23 Jan 2027</span>
            </p>
            <h2 className="ascent-display text-2xl sm:text-3xl font-extrabold text-[#1B0F2E]">
              See the Full Ascent &amp; Registration Portals
            </h2>
            <p className="max-w-2xl text-[15.5px] text-[#1B0F2E]/85">
              View the six-stop festival roadmap, the Main Day hour-by-hour schedule, and the
              two-destination HACKnSKY route.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <PrimaryButton to="/datara/schedule" variant="accent">
              <span>View Schedule</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </PrimaryButton>
            <SecondaryButton to="/datara/hacknsky">HACKnSKY</SecondaryButton>
          </div>
        </div>
      </section>
    </DataraLayout>
  );
}

import React from 'react';
import DataraLayout from '../components/DataraLayout';
import DataraPageHeader from '../components/DataraPageHeader';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import { ScheduleContainer } from '../integration';
import { MainDayGantt } from '../components/AscentIllustrations';
import { useEvents } from '../hooks/useDataraData';

export default function DataraSchedule() {
  const { events } = useEvents();

  return (
    <DataraLayout>
      <DataraPageHeader
        tone="violet"
        eyebrow="Timeline (Asia/Kolkata)"
        title="Event Schedule"
        subtitle="Chronological schedule of confirmed DATARA '27 milestones and sessions."
      />

      <section className="bg-[#FFF7E6] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-12">
          <MainDayGantt events={events} />

          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="ascent-eyebrow text-[#087A93]">Confirmed Sessions</p>
                <h2 className="ascent-h2 mt-2 text-[#1B0F2E]">
                  Session-by-Session Schedule
                </h2>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <SecondaryButton to="/datara#route">Festival Roadmap</SecondaryButton>
                <PrimaryButton to="/datara/events" variant="accent">Explore Events</PrimaryButton>
              </div>
            </div>
            <ScheduleContainer />
          </div>
        </div>
      </section>
    </DataraLayout>
  );
}

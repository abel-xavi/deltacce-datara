import React from 'react';
import DataraLayout from '../components/DataraLayout';
import DataraPageHeader from '../components/DataraPageHeader';
import { ScheduleContainer } from '../integration';
import { MainDayGantt } from '../components/AscentIllustrations';
import { useEvents } from '../hooks/useDataraData';

export default function DataraSchedule() {
  const { events } = useEvents();

  return (
    <DataraLayout>
      <DataraPageHeader
        variant="violet"
        eyebrow="Timeline (Asia/Kolkata)"
        title="Event Schedule"
        subtitle="Chronological schedule of confirmed DATARA '27 milestones and sessions."
      />

      <section className="border-b-[3px] border-[#1B0F2E] bg-[#FFF7E6] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-12">
          <MainDayGantt events={events} />

          <div className="space-y-4">
            <p className="ascent-eyebrow text-[#087A93]">Confirmed Sessions</p>
            <h2 className="ascent-display text-2xl sm:text-3xl font-extrabold uppercase text-[#1B0F2E]">
              Session-by-Session Schedule
            </h2>
            <ScheduleContainer />
          </div>
        </div>
      </section>
    </DataraLayout>
  );
}

import React from 'react';
import DataraLayout from '../components/DataraLayout';
import SectionHeading from '../components/SectionHeading';
import ScheduleList from '../components/ScheduleList';
import { INITIAL_SCHEDULE } from '../data/schedule';

export default function DataraSchedule() {
  return (
    <DataraLayout>
      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-16 space-y-10">
        <SectionHeading
          eyebrow="Timeline (Asia/Kolkata)"
          title="Event Schedule"
          subtitle="Chronological schedule of confirmed DATARA '27 sessions."
        />
        <ScheduleList groups={INITIAL_SCHEDULE.groups} isEmpty={INITIAL_SCHEDULE.isEmpty} />
      </section>
    </DataraLayout>
  );
}

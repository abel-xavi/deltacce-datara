import React from 'react';
import DataraLayout from '../components/DataraLayout';
import DataraPageHeader from '../components/DataraPageHeader';
import { AnnouncementsContainer } from '../integration';

export default function DataraAnnouncements() {
  return (
    <DataraLayout>
      <DataraPageHeader
        variant="orange"
        eyebrow="Notices"
        title="Announcements"
        subtitle="Official updates and notices from the DATARA '27 organising team."
      />

      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-14 sm:py-16">
        <AnnouncementsContainer />
      </section>
    </DataraLayout>
  );
}

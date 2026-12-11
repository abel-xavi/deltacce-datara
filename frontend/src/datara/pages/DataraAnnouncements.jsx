import React from 'react';
import DataraLayout from '../components/DataraLayout';
import SectionHeading from '../components/SectionHeading';
import AnnouncementCard from '../components/AnnouncementCard';
import EmptyState from '../components/EmptyState';
import { INITIAL_ANNOUNCEMENTS } from '../data/announcements';

export default function DataraAnnouncements() {
  const sorted = [...INITIAL_ANNOUNCEMENTS].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return (b.publishedAt || '').localeCompare(a.publishedAt || '');
  });

  return (
    <DataraLayout>
      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-16 space-y-10">
        <SectionHeading
          eyebrow="Notices"
          title="Announcements"
          subtitle="Official updates and notices from the DATARA '27 organising team."
        />

        {sorted.length === 0 ? (
          <EmptyState
            title="No Announcements Yet"
            description="Official announcements and schedule updates will appear here."
          />
        ) : (
          <div className="space-y-4">
            {sorted.map((item) => (
              <AnnouncementCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </DataraLayout>
  );
}

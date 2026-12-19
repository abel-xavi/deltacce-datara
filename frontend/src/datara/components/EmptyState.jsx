import React from 'react';
import { CalendarClock } from 'lucide-react';

/**
 * Reusable Ascent v2 empty state for unconfirmed or not-yet-published sections.
 */
export default function EmptyState({
  title = 'Coming Soon',
  description = 'Details will be published here once confirmed by the organisers.',
  icon: Icon = CalendarClock,
  action = null,
}) {
  return (
    <div className="datara-status-card rounded-[24px] border-2 border-dashed border-[#1B0F2E]/20 bg-[#FBEBC8]/65 px-6 py-12 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#1B0F2E]/10 text-[#5E1A93]">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="ascent-display text-lg sm:text-xl font-extrabold text-[#1B0F2E]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-[15px] text-[#54486A]">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

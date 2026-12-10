import React from 'react';

const STATUS_STYLES = {
  Upcoming: 'bg-[#EAE5F0] text-[#48116D] border-[#48116D]/20',
  Live: 'bg-[#C7F23B] text-[#171717] border-[#171717]/15',
  Completed: 'bg-[#171717]/10 text-[#171717]/75 border-[#171717]/15',
  TBD: 'bg-[#FFBC38]/25 text-[#171717] border-[#FFBC38]/50',
  Pinned: 'bg-[#D81B81] text-[#FAF8F5] border-[#D81B81]',
};

/**
 * Status badge supporting Upcoming, Live, Completed, TBD, and Pinned states.
 */
export default function StatusBadge({ status = 'Upcoming', className = '' }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Upcoming;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${style} ${className}`}
    >
      {status === 'Live' && (
        <span className="h-2 w-2 rounded-full bg-[#D81B81] animate-pulse" aria-hidden="true" />
      )}
      {status}
    </span>
  );
}

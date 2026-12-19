import React from 'react';

const STATUS_STYLES = {
  Upcoming: 'bg-[#FFF7E6] text-[#1B0F2E] border-[#1B0F2E]',
  Live: 'bg-[#A4E22B] text-[#1B0F2E] border-[#1B0F2E]',
  'Under way': 'bg-[#A4E22B] text-[#1B0F2E] border-[#1B0F2E]',
  Completed: 'bg-[#1B0F2E] text-[#FFF7E6] border-[#1B0F2E]',
  Done: 'bg-[#1B0F2E] text-[#FFF7E6] border-[#1B0F2E]',
  TBD: 'bg-[#F26D1F] text-[#1B0F2E] border-[#F26D1F]',
  'To Be Announced': 'bg-[#F26D1F] text-[#1B0F2E] border-[#F26D1F]',
  Pinned: 'bg-[#C20F66] text-white border-[#C20F66]',
  'Main Day': 'bg-[#C20F66] text-white border-[#C20F66]',
  Flagship: 'bg-[#6F7A0C] text-white border-[#6F7A0C]',
};

/**
 * Ascent v2 pill status tag.
 */
export default function StatusBadge({ status = 'Upcoming', className = '' }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Upcoming;
  return (
    <span
      className={`ascent-mono inline-flex items-center gap-1.5 rounded-full border-[1.5px] px-3 py-1 text-[11.5px] font-medium uppercase tracking-[0.1em] ${style} ${className}`}
    >
      {(status === 'Live' || status === 'Under way') && (
        <span className="h-2 w-2 rounded-full bg-[#1B0F2E] animate-pulse" aria-hidden="true" />
      )}
      {status}
    </span>
  );
}

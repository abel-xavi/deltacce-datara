import React from 'react';

/**
 * Countdown display component.
 * Props contract: { parts: { days, hours, minutes, seconds }, phase: 'before' | 'during' | 'after' }
 */
export default function Countdown({
  parts = { days: 0, hours: 0, minutes: 0, seconds: 0 },
  phase = 'before',
}) {
  if (phase === 'during') {
    return (
      <div
        role="status"
        className="inline-flex items-center gap-3 rounded-2xl border border-[#C7F23B]/60 bg-[#48116D] px-6 py-4 text-[#FAF8F5] shadow-md"
      >
        <span className="h-3 w-3 rounded-full bg-[#C7F23B] animate-pulse" aria-hidden="true" />
        <span className="datara-heading text-lg font-bold tracking-wide">
          DATARA ’27 Main Day is Live Now!
        </span>
      </div>
    );
  }

  if (phase === 'after') {
    return (
      <div
        role="status"
        className="inline-flex items-center gap-3 rounded-2xl border border-[#48116D]/20 bg-[#EAE5F0] px-6 py-4 text-[#171717]"
      >
        <span className="datara-heading text-base font-semibold">
          DATARA ’27 Main Day has concluded. Thank you for being part of it.
        </span>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: parts.days },
    { label: 'Hours', value: parts.hours },
    { label: 'Minutes', value: parts.minutes },
    { label: 'Seconds', value: parts.seconds },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4" aria-label="Countdown to Main Day">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="rounded-2xl border border-[#48116D]/15 bg-white px-4 py-4 text-center shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
        >
          <div className="datara-heading text-3xl sm:text-4xl font-bold text-[#48116D] tabular-nums">
            {String(unit.value ?? 0).padStart(2, '0')}
          </div>
          <div className="mt-1 text-xs font-semibold uppercase tracking-widest text-[#171717]/60">
            {unit.label}
          </div>
        </div>
      ))}
    </div>
  );
}

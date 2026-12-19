import React from 'react';

/**
 * Ascent v2 dark clock Countdown component.
 * Props contract: { parts: { days, hours, minutes, seconds }, phase: 'before' | 'during' | 'after' }
 */
export default function Countdown({
  parts = { days: 0, hours: 0, minutes: 0, seconds: 0 },
  phase = 'before',
}) {
  if (phase === 'during') {
    return (
      <div role="status" className="mt-3 rounded-2xl bg-[#2C1D47] px-4 py-4">
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 shrink-0 rounded-full bg-[#A4E22B] animate-pulse" aria-hidden="true" />
          <span className="ascent-display text-lg sm:text-xl font-extrabold leading-tight text-[#FFE600]">
            DATARA ’27 Main Day is Live Now!
          </span>
        </div>
      </div>
    );
  }

  if (phase === 'after') {
    return (
      <div role="status" className="mt-3 rounded-2xl bg-[#2C1D47] px-4 py-4">
        <span className="ascent-display block text-base sm:text-lg font-extrabold leading-tight text-[#FFE600]">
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
    <div
      className="mt-3 grid grid-cols-4 gap-2"
      aria-label="Countdown to Main Day"
      role="timer"
    >
      {units.map((unit, idx) => (
        <div
          key={unit.label}
          className="rounded-[14px] bg-[#2C1D47] px-1.5 py-3 text-center"
        >
          <b
            className={`ascent-display block text-[1.75rem] min-[420px]:text-[2.1rem] sm:text-[2.6rem] font-extrabold leading-none tabular-nums tracking-[-0.03em] ${
              idx === 0 ? 'text-[#FFE600]' : 'text-[#FFF7E6]'
            }`}
          >
            {String(unit.value ?? 0).padStart(2, '0')}
          </b>
          <span className="ascent-mono mt-1.5 block text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.11em] text-[#A4E22B]">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}

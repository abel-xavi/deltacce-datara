import React from 'react';

const VARIANTS = {
  violet: {
    section: 'bg-[#5E1A93] text-white',
    eyebrow: 'text-[#FFE600]',
    title: 'text-white',
    subtitle: 'text-[#E9DDF7]',
  },
  paper: {
    section: 'bg-[#FBEBC8] text-[#1B0F2E]',
    eyebrow: 'text-[#E6177C]',
    title: 'text-[#1B0F2E]',
    subtitle: 'text-[#5E5270]',
  },
  magenta: {
    section: 'bg-[#E6177C] text-white',
    eyebrow: 'text-[#FFE600]',
    title: 'text-white',
    subtitle: 'text-white/90',
  },
  teal: {
    section: 'bg-[#087A93] text-white',
    eyebrow: 'text-[#FFE600]',
    title: 'text-white',
    subtitle: 'text-white/90',
  },
  orange: {
    section: 'bg-[#F26D1F] text-[#1B0F2E]',
    eyebrow: 'text-[#1B0F2E]',
    title: 'text-[#1B0F2E]',
    subtitle: 'text-[#1B0F2E]/85',
  },
  lime: {
    section: 'bg-[#A4E22B] text-[#1B0F2E]',
    eyebrow: 'text-[#5E1A93]',
    title: 'text-[#1B0F2E]',
    subtitle: 'text-[#1B0F2E]/85',
  },
};

/**
 * Shared Ascent + Brochure page header for all DATARA '27 subpages.
 * Renders a single accessible <h1> with consistent eyebrow, typography, and border.
 */
export default function DataraPageHeader({
  eyebrow,
  title,
  subtitle,
  variant = 'violet',
  children,
}) {
  const theme = VARIANTS[variant] || VARIANTS.violet;

  return (
    <section className={`relative overflow-hidden border-b-[3px] border-[#1B0F2E] ${theme.section}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 space-y-4">
        {eyebrow && <p className={`ascent-eyebrow ${theme.eyebrow}`}>{eyebrow}</p>}
        <h1
          className={`ascent-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.94] tracking-tight ${theme.title}`}
        >
          {title}
        </h1>
        {subtitle && (
          <p className={`max-w-3xl text-base sm:text-lg leading-relaxed ${theme.subtitle}`}>
            {subtitle}
          </p>
        )}
        {children && <div className="pt-2">{children}</div>}
      </div>
    </section>
  );
}

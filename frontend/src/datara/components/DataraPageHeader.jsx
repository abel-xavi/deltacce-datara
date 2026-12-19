import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SectionHeading from './SectionHeading';

/**
 * Shared Ascent v2 page header for DATARA '27 subpages.
 * Renders warm paper / paper-2 band, optional back link, diamond eyebrow,
 * single editorial <h1>, lede summary, optional metadata pills, and subtle
 * decorative Ascent mountain ridge silhouette along the lower edge.
 */
export default function DataraPageHeader({
  eyebrow,
  title,
  subtitle,
  backTo,
  backLabel = 'Back to Events',
  eyebrowColor = '#C20F66',
  tone,
  variant,
  ariaLabel,
  badges = null,
  aside = null,
  children = null,
}) {
  const resolvedTone = tone || variant || 'paper-2';
  const TONE_MAP = {
    violet: { cls: 'bg-[#5E1A93] text-white', dark: true, eyebrow: '#FFE600' },
    dark: { cls: 'bg-[#1B0F2E] text-[#FFF7E6]', dark: true, eyebrow: '#A4E22B' },
    magenta: { cls: 'bg-[#C20F66] text-white', dark: true, eyebrow: '#FFE600' },
    teal: { cls: 'bg-[#087A93] text-white', dark: true, eyebrow: '#FFE600' },
    orange: { cls: 'bg-[#F26D1F] text-[#1B0F2E]', dark: false, eyebrow: '#1B0F2E' },
    lime: { cls: 'bg-[#A4E22B] text-[#1B0F2E]', dark: false, eyebrow: '#5E1A93' },
    paper: { cls: 'bg-[#FFF7E6] text-[#1B0F2E]', dark: false, eyebrow: eyebrowColor },
    'paper-2': { cls: 'bg-[#FBEBC8] text-[#1B0F2E]', dark: false, eyebrow: eyebrowColor },
  };
  const activeTone = TONE_MAP[resolvedTone] || TONE_MAP['paper-2'];
  const bgClass = activeTone.cls;
  const isDark = activeTone.dark;

  return (
    <section
      aria-label={ariaLabel}
      className={`relative overflow-hidden border-b border-[#1B0F2E]/15 py-12 sm:py-16 lg:py-20 ${bgClass}`}
    >
      {/* Subtle decorative summit silhouette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-24 opacity-20"
      >
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-full block">
          <polygon
            fill={isDark ? '#FFF7E6' : '#6E3410'}
            points="0,120 0,88 180,44 360,82 540,28 740,76 960,22 1150,68 1310,36 1440,78 1440,120"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        {backTo && (
          <div>
            <Link
              to={backTo}
              className={`ascent-mono inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.1em] transition-colors ${
                isDark
                  ? 'text-[#FFE600] hover:text-white'
                  : 'text-[#5E1A93] hover:text-[#C20F66]'
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{backLabel}</span>
            </Link>
          </div>
        )}

        <div className={aside ? 'grid gap-8 lg:grid-cols-12 lg:items-center' : ''}>
          <div className={aside ? 'lg:col-span-7 space-y-4' : 'space-y-4'}>
            {badges && <div className="flex flex-wrap items-center gap-2.5">{badges}</div>}
            <SectionHeading
              as="h1"
              eyebrow={eyebrow}
              title={title}
              subtitle={subtitle}
              dark={isDark}
              eyebrowColor={activeTone.eyebrow}
            />
            {children && <div className="pt-1">{children}</div>}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

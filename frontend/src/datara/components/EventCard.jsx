import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Clock, MapPin } from 'lucide-react';
import StatusBadge from './StatusBadge';

const TILE_PALETTES = {
  'department-day': {
    bg: '#5E1A93',
    topbar: '#4A1278',
    text: '#FFFFFF',
    muted: 'rgba(255,255,255,0.88)',
    pillBg: 'rgba(255,255,255,0.18)',
    pillFg: '#FFFFFF',
    ghost: 'rgba(255,255,255,0.11)',
    bodyBg: '#FFFFFF',
  },
  'women-in-excellence': {
    bg: '#C20F66',
    topbar: '#9E0B52',
    text: '#FFFFFF',
    muted: 'rgba(255,255,255,0.9)',
    pillBg: 'rgba(255,255,255,0.2)',
    pillFg: '#FFFFFF',
    ghost: 'rgba(255,255,255,0.14)',
    bodyBg: '#FFFFFF',
  },
  proshow: {
    bg: '#F26D1F',
    topbar: '#1B0F2E',
    text: '#1B0F2E',
    muted: '#2C1D47',
    pillBg: '#1B0F2E',
    pillFg: '#FFF7E6',
    ghost: 'rgba(27,15,46,0.13)',
    bodyBg: '#FFFDF7',
  },
  'pre-events': {
    bg: '#087A93',
    topbar: '#065F73',
    text: '#FFFFFF',
    muted: 'rgba(255,255,255,0.9)',
    pillBg: 'rgba(255,255,255,0.18)',
    pillFg: '#FFFFFF',
    ghost: 'rgba(255,255,255,0.12)',
    bodyBg: '#FFFFFF',
  },
  hacknsky: {
    bg: '#A4E22B',
    topbar: '#1B0F2E',
    text: '#1B0F2E',
    muted: '#1B0F2E',
    pillBg: '#1B0F2E',
    pillFg: '#A4E22B',
    ghost: 'rgba(27,15,46,0.12)',
    bodyBg: '#FFF7E6',
  },
};

const FALLBACK_CYCLE = [
  TILE_PALETTES['department-day'],
  TILE_PALETTES['women-in-excellence'],
  TILE_PALETTES.proshow,
  TILE_PALETTES['pre-events'],
];

/**
 * Ascent v2 Bento-styled EventCard for DATARA '27.
 * Preserves all test IDs and poster-overlay contracts while incorporating
 * the colour-coded Ascent tile palette, ghost index numerals, and editorial polish.
 */
export default function EventCard({ event, index = 0 }) {
  if (!event) return null;

  const palette =
    TILE_PALETTES[event.slug] || FALLBACK_CYCLE[index % FALLBACK_CYCLE.length];
  const isDarkHeroText = Boolean(event.poster) || palette.text === '#FFFFFF';

  return (
    <article
      data-testid="datara-event-card"
      className="datara-card group flex flex-col overflow-hidden bg-white"
    >
      {/* 1. Date / Status Header */}
      <div
        data-testid="datara-event-card-topbar"
        style={{ backgroundColor: palette.topbar }}
        className="flex min-h-[60px] shrink-0 items-center justify-between gap-2 border-b border-[#1B0F2E]/15 px-5 py-2.5 text-white"
      >
        <span className="ascent-mono text-xs font-medium uppercase leading-snug tracking-[0.14em] text-[#FFE600] break-words">
          {event.number ? `${event.number} / ` : ''}
          {event.date || 'TBD'}
        </span>
        <StatusBadge status={event.status || 'Upcoming'} className="shrink-0" />
      </div>

      {/* 2. Ascent Tile Hero (with blurred poster background when provided, or colour-coded bento hero) */}
      <div
        data-testid="datara-event-card-hero"
        style={!event.poster ? { backgroundColor: palette.bg } : undefined}
        className={`relative flex min-h-[212px] shrink-0 flex-col overflow-hidden px-5 py-5 sm:px-6 sm:py-6 ${
          event.poster ? 'bg-[#3D105E]' : 'datara-bg-violet'
        }`}
      >
        {event.poster && (
          <>
            <img
              data-testid="datara-event-card-hero-poster"
              src={event.poster}
              alt={event.posterAlt || `${event.title} poster`}
              className="pointer-events-none absolute inset-0 h-full w-full scale-[1.02] object-cover object-center blur-[0.75px] transition-transform duration-300 group-hover:scale-105"
            />
            <div
              data-testid="datara-event-card-hero-overlay"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#3D105E]/40 bg-gradient-to-b from-[#3D105E]/35 via-[#2D0A47]/42 to-[#14091E]/50"
            />
          </>
        )}

        {!event.poster && event.number && (
          <span
            aria-hidden="true"
            style={{ color: palette.ghost }}
            className="ascent-tile-ghost"
          >
            {event.number}
          </span>
        )}

        <div
          data-testid="datara-event-card-hero-content"
          style={isDarkHeroText ? undefined : { color: palette.text }}
          className={`relative z-10 flex flex-1 flex-col ${isDarkHeroText ? 'text-white' : ''}`}
        >
          <div className="mb-3 min-h-[28px]">
            {event.category && (
              <span
                style={
                  event.poster
                    ? { backgroundColor: 'rgba(194, 15, 102, 0.92)', color: '#FFFFFF' }
                    : { backgroundColor: palette.pillBg, color: palette.pillFg }
                }
                className="ascent-mono inline-block rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.1em]"
              >
                {event.category}
              </span>
            )}
          </div>
          <h3
            className={`ascent-display text-2xl sm:text-[1.9rem] font-extrabold leading-[1.02] break-words ${
              isDarkHeroText ? 'text-white drop-shadow-[0_2px_6px_rgba(20,9,30,0.6)]' : ''
            }`}
          >
            {event.title}
          </h3>
          {event.subtitle && (
            <p
              style={isDarkHeroText ? undefined : { color: palette.muted }}
              className={`mt-auto pt-3 text-sm font-bold leading-snug break-words ${
                isDarkHeroText ? 'text-white/95 drop-shadow-[0_1px_4px_rgba(20,9,30,0.65)]' : ''
              }`}
            >
              {event.subtitle}
            </p>
          )}
        </div>
      </div>

      {/* 3. Description & Metadata Section */}
      <div
        data-testid="datara-event-card-body"
        style={{ backgroundColor: palette.bodyBg }}
        className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6"
      >
        <div>
          {event.summary && (
            <p className="text-[15px] leading-relaxed text-[#54486A] whitespace-pre-line break-words">
              {event.summary}
            </p>
          )}
        </div>

        <dl className="space-y-2 border-t border-[#1B0F2E]/12 pt-3.5 ascent-mono text-[12px] uppercase tracking-[0.04em] text-[#54486A]">
          <div className="flex items-start gap-2">
            <Calendar className="mt-0.5 h-3.5 w-3.5 text-[#C20F66] shrink-0" aria-hidden="true" />
            <dt className="sr-only">Date</dt>
            <dd className="leading-snug break-words text-[#1B0F2E] font-medium">
              {event.date || 'TBD'}
            </dd>
          </div>
          {event.time && (
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-3.5 w-3.5 text-[#C20F66] shrink-0" aria-hidden="true" />
              <dt className="sr-only">Time</dt>
              <dd className="leading-snug break-words">{event.time}</dd>
            </div>
          )}
          {event.venue && (
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 text-[#C20F66] shrink-0" aria-hidden="true" />
              <dt className="sr-only">Venue</dt>
              <dd className="leading-snug break-words">{event.venue}</dd>
            </div>
          )}
        </dl>
      </div>

      {/* 4. View Details Footer */}
      <div
        data-testid="datara-event-card-footer"
        style={{ backgroundColor: palette.bodyBg }}
        className="mt-auto flex min-h-[54px] shrink-0 items-center justify-between border-t border-[#1B0F2E]/10 px-5 py-3.5 sm:px-6"
      >
        <Link
          to={event.route || `/datara/events/${event.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C20F66] hover:text-[#1B0F2E] transition-colors"
        >
          <span>View Details</span>
          <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Clock, MapPin } from 'lucide-react';
import StatusBadge from './StatusBadge';

/**
 * Brochure-styled Flagship EventCard for DATARA '27.
 * Inspired by the numbered magenta/violet event blocks on Page 2 of the brochure.
 */
export default function EventCard({ event }) {
  if (!event) return null;

  return (
    <article className="datara-card group flex flex-col justify-between overflow-hidden bg-white">
      <div>
        {/* Brochure-style numbered header bar */}
        <div className="flex items-center justify-between gap-2 border-b-2 border-[#14091E] bg-[#5B1E84] px-5 py-3 text-white">
          <span className="datara-mono-label text-xs font-extrabold uppercase tracking-[0.16em] text-[#F5E11B]">
            {event.number ? `${event.number} / ` : ''}
            {event.date || 'TBD'}
          </span>
          <StatusBadge status={event.status || 'Upcoming'} />
        </div>

        {/* Visual poster or brochure-style typographic banner */}
        {event.poster ? (
          <div className="border-b-2 border-[#14091E] bg-[#14091E] aspect-[16/9] overflow-hidden">
            <img
              src={event.poster}
              alt={`${event.title} poster`}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        ) : (
          <div className="border-b-2 border-[#14091E] datara-bg-violet px-5 py-7 flex flex-col justify-end min-h-[140px]">
            {event.category && (
              <span className="datara-mono-label inline-block self-start bg-[#E61C7A] border border-[#14091E] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white mb-2">
                {event.category}
              </span>
            )}
            <h3 className="datara-display text-2xl font-extrabold text-[#F5E11B] leading-tight">
              {event.title}
            </h3>
            {event.subtitle && (
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-white/90">
                {event.subtitle}
              </p>
            )}
          </div>
        )}

        <div className="p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-[#14091E]/85">
            {event.summary}
          </p>

          <dl className="mt-4 space-y-2 text-xs font-semibold text-[#574864]">
            <div className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-[#E61C7A] shrink-0" aria-hidden="true" />
              <dt className="sr-only">Date</dt>
              <dd>{event.date || 'TBD'}</dd>
            </div>
            {event.time && (
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-[#E61C7A] shrink-0" aria-hidden="true" />
                <dt className="sr-only">Time</dt>
                <dd>{event.time}</dd>
              </div>
            )}
            {event.venue && (
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#E61C7A] shrink-0" aria-hidden="true" />
                <dt className="sr-only">Venue</dt>
                <dd>{event.venue}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 pt-3 border-t-2 border-[#14091E]/10 flex items-center justify-between">
        <Link
          to={event.route || `/datara/events/${event.slug}`}
          className="datara-mono-label inline-flex items-center gap-1.5 text-sm font-extrabold uppercase tracking-wider text-[#5B1E84] hover:text-[#E61C7A] transition-colors"
        >
          View Details
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

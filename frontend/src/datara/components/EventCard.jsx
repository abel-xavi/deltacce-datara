import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Clock, MapPin } from 'lucide-react';
import StatusBadge from './StatusBadge';

/**
 * Reusable EventCard for DATARA '27.
 */
export default function EventCard({ event }) {
  if (!event) return null;

  return (
    <article className="group flex flex-col justify-between rounded-3xl border border-[#48116D]/15 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D81B81]/40 hover:shadow-md">
      <div>
        {event.poster ? (
          <div className="mb-5 overflow-hidden rounded-2xl bg-[#EAE5F0] aspect-[16/9]">
            <img
              src={event.poster}
              alt={`${event.title} poster`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ) : (
          <div className="mb-5 flex aspect-[16/9] items-center justify-center rounded-2xl bg-gradient-to-br from-[#48116D] via-[#48116D]/90 to-[#D81B81]/80 p-4 text-center">
            <span className="datara-heading text-lg font-bold tracking-wide text-[#FAF8F5]">
              {event.title}
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          {event.category && (
            <span className="text-xs font-bold uppercase tracking-wider text-[#D81B81]">
              {event.category}
            </span>
          )}
          <StatusBadge status={event.status || 'Upcoming'} />
        </div>

        <h3 className="datara-heading text-xl font-bold text-[#171717] group-hover:text-[#48116D] transition-colors">
          {event.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#171717]/75">
          {event.summary}
        </p>

        <dl className="mt-4 space-y-1.5 text-xs text-[#171717]/70">
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-[#48116D]" aria-hidden="true" />
            <dt className="sr-only">Date</dt>
            <dd>{event.date || 'TBD'}</dd>
          </div>
          {event.time && (
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-[#48116D]" aria-hidden="true" />
              <dt className="sr-only">Time</dt>
              <dd>{event.time}</dd>
            </div>
          )}
          {event.venue && (
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#48116D]" aria-hidden="true" />
              <dt className="sr-only">Venue</dt>
              <dd>{event.venue}</dd>
            </div>
          )}
        </dl>
      </div>

      <div className="mt-6 pt-4 border-t border-[#171717]/10 flex items-center justify-between">
        <Link
          to={event.route || `/datara/events/${event.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#48116D] hover:text-[#D81B81] transition-colors"
        >
          View Details
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Clock, Code2, MapPin } from 'lucide-react';
import DataraLayout from '../components/DataraLayout';
import DataraPageHeader from '../components/DataraPageHeader';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import EventHeroBanner from '../components/EventHeroBanner';
import LoadingState from '../components/LoadingState';
import { useTechnicalPreEvents } from '../hooks/useDataraData';
import { PublishedEventGate } from '../integration';

function CompetitionCard({ competition }) {
  const scheduleParts = [competition.dateDisplay, competition.timeDisplay].filter(Boolean);

  return (
    <article className="datara-card group w-full sm:w-[calc((100%_-_1.5rem)/2)] lg:w-[calc((100%_-_3rem)/3)] flex flex-col justify-between overflow-hidden bg-white">
      <div>
        {competition.posterUrl ? (
          <div className="border-b border-[#1B0F2E]/15 bg-[#1B0F2E] aspect-[16/9] overflow-hidden">
            <img
              src={competition.posterUrl}
              alt={competition.posterAlt || `${competition.title} poster`}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        ) : (
          <div className="bg-[#087A93] px-6 py-7 flex flex-col justify-end min-h-[148px]">
            {competition.competitionType && (
              <span className="ascent-mono inline-block self-start rounded-full bg-white/18 px-3 py-0.5 text-[11px] font-medium uppercase tracking-[0.1em] text-white mb-2.5">
                {competition.competitionType}
              </span>
            )}
            <h2 className="ascent-display text-2xl font-extrabold text-white leading-tight break-words">
              {competition.title}
            </h2>
          </div>
        )}

        <div className="p-6 space-y-3">
          {competition.posterUrl && (
            <div className="space-y-1.5">
              {competition.competitionType && (
                <span className="ascent-mono inline-block rounded-full bg-[#C20F66] px-3 py-0.5 text-[11px] font-medium uppercase tracking-[0.1em] text-white">
                  {competition.competitionType}
                </span>
              )}
              <h2 className="ascent-display text-xl font-extrabold text-[#1B0F2E] leading-tight break-words">
                {competition.title}
              </h2>
            </div>
          )}

          {competition.shortDescription && (
            <p className="text-[15px] leading-relaxed text-[#54486A] break-words">
              {competition.shortDescription}
            </p>
          )}

          {(scheduleParts.length > 0 || competition.venue) && (
            <dl className="pt-2 border-t border-[#1B0F2E]/10 space-y-1.5 ascent-mono text-xs text-[#54486A]">
              {competition.dateDisplay && (
                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-[#C20F66] shrink-0" aria-hidden="true" />
                  <dt className="sr-only">Date</dt>
                  <dd className="break-words">{competition.dateDisplay}</dd>
                </div>
              )}
              {competition.timeDisplay && (
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#C20F66] shrink-0" aria-hidden="true" />
                  <dt className="sr-only">Time</dt>
                  <dd className="break-words">{competition.timeDisplay}</dd>
                </div>
              )}
              {competition.venue && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#C20F66] shrink-0" aria-hidden="true" />
                  <dt className="sr-only">Venue</dt>
                  <dd className="break-words">{competition.venue}</dd>
                </div>
              )}
            </dl>
          )}
        </div>
      </div>

      <div className="px-6 pb-5 pt-3 border-t border-[#1B0F2E]/10 flex items-center justify-between">
        <Link
          to={competition.route}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C20F66] hover:text-[#1B0F2E] transition-colors"
        >
          <span>View Details</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function TechnicalPreEventsContent({ liveEvent }) {
  const { competitions, status, error, reload } = useTechnicalPreEvents({
    parentEventId: liveEvent.id,
  });

  return (
    <DataraLayout>
      <DataraPageHeader
        tone="teal"
        backTo="/datara/events"
        backLabel="Back to Events"
        eyebrow="15 December 2026 onwards"
        title="Technical Pre-events"
        subtitle={
          liveEvent.description ||
          "Technical competitions, collaborative challenges and innovation-driven pre-events leading up to DATARA '27 Main Day."
        }
      />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16 space-y-10">
        <EventHeroBanner
          event={liveEvent}
          title={liveEvent.title || 'Technical Pre-Events'}
        />

        <div className="space-y-6">
          {status === 'loading' ? (
            <LoadingState message="Loading technical competitions..." />
          ) : status === 'error' ? (
            <ErrorState
              title="Unable to load technical competitions"
              message={
                error?.message ||
                'Unable to load published technical competitions right now. Please try again.'
              }
              onRetry={reload}
            />
          ) : competitions.length === 0 ? (
            <EmptyState
              icon={Code2}
              title="Technical competitions will be announced soon."
              description="Competition details, rules, schedules, and registration links will be published here once confirmed."
            />
          ) : (
            <div
              data-testid="technical-pre-events-grid"
              className="flex flex-wrap items-stretch justify-center gap-6"
            >
              {competitions.map((competition) => (
                <CompetitionCard key={competition.id || competition.slug} competition={competition} />
              ))}
            </div>
          )}
        </div>
      </section>
    </DataraLayout>
  );
}

export default function TechnicalPreEvents() {
  return (
    <PublishedEventGate slug="pre-events">
      {(liveEvent) => <TechnicalPreEventsContent liveEvent={liveEvent} />}
    </PublishedEventGate>
  );
}

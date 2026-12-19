import React from 'react';
import { Award, Calendar, Clock, MapPin, User } from 'lucide-react';
import DataraLayout from '../components/DataraLayout';
import DataraPageHeader from '../components/DataraPageHeader';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import EventHeroBanner from '../components/EventHeroBanner';
import LoadingState from '../components/LoadingState';
import SectionHeading from '../components/SectionHeading';
import { useAwards } from '../hooks/useDataraData';
import { EventStatusBadge, PublishedEventGate } from '../integration';

function WomenInExcellenceContent({ liveEvent }) {
  const { categories, status, error, reload } = useAwards();
  const categoryCount = status === 'ready' && categories.length > 0 ? categories.length : 5;

  return (
    <DataraLayout>
      <DataraPageHeader
        ariaLabel="Hero"
        tone="paper-2"
        backTo="/datara/events"
        backLabel="Back to Events"
        eyebrow="A Flagship Event of DATARA ’27"
        eyebrowColor="#C20F66"
        title={
          <>
            DISHA ’27
            <span className="mt-1.5 block text-2xl sm:text-3xl font-extrabold text-[#5E1A93]">
              Women in Excellence
            </span>
          </>
        }
        subtitle="Celebrating Excellence. Honouring Leadership. Inspiring Generations."
        badges={
          <>
            <EventStatusBadge slug="women-in-excellence" />
            <span className="ascent-mono rounded-full bg-[#C20F66] px-3 py-1 text-xs font-medium uppercase tracking-wider text-white">
              16 January 2027 · 10:00 AM onwards
            </span>
          </>
        }
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14 sm:py-16 space-y-12">
        {/* Editorial Hero Media / Event Poster Slot */}
        <EventHeroBanner
          event={liveEvent}
          title={liveEvent.title || 'DISHA ’27 — Women in Excellence'}
        />

        {/* Editorial About */}
        <section aria-label="About the Event" className="space-y-4">
          <SectionHeading
            as="h2"
            eyebrow="About the Event"
            eyebrowColor="#C20F66"
            title="Recognising Excellence. Inspiring Change."
          />
          <div className="datara-card bg-white p-6 sm:p-7 space-y-3.5 text-[15.5px] leading-relaxed text-[#54486A]">
            <p>
              DISHA ’27 is a distinguished award initiative under DATARA ’27, dedicated to
              recognising exceptional women whose achievements, leadership and contributions have
              created a meaningful impact on society.
            </p>
            <p>
              Celebrating excellence across diverse professional fields, DISHA ’27 honours
              individuals who inspire progress, challenge boundaries and pave the way for future
              generations.
            </p>
          </div>
        </section>

        {/* Award Categories & Awardees */}
        <section aria-label="Award Categories" className="space-y-6">
          <SectionHeading
            as="h2"
            eyebrow="Categories"
            eyebrowColor="#5E1A93"
            title="Award Categories"
          />

          {status === 'loading' ? (
            <LoadingState message="Loading award categories..." />
          ) : status === 'error' ? (
            <ErrorState
              title="Unable to load award categories"
              message={
                error?.message || 'Unable to load published award categories. Please try again.'
              }
              onRetry={reload}
            />
          ) : categories.length === 0 ? (
            <EmptyState
              icon={Award}
              title="Award categories will be announced soon."
              description="Official DISHA ’27 award categories will be published here once confirmed by the organisers."
            />
          ) : (
            <div
              data-testid="award-categories-grid"
              className="flex flex-wrap items-stretch justify-center gap-5"
            >
              {categories.map((category, index) => {
                const awardees = Array.isArray(category.awardees) ? category.awardees : [];

                return (
                  <article
                    key={category.id || category.slug || category.name}
                    className="datara-card relative overflow-hidden w-full sm:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_2.5rem)/3)] bg-white p-6 flex flex-col"
                  >
                    <span
                      aria-hidden="true"
                      className="ascent-display--condensed pointer-events-none absolute -top-3 right-3 text-6xl font-extrabold text-[#C20F66]/10 select-none"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      {category.badgeUrl ? (
                        <div className="mb-4 flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl bg-[#FBEBC8] p-1.5">
                          <img
                            src={category.badgeUrl}
                            alt={category.badgeAlt || `${category.name} badge`}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FBEBC8] text-[#C20F66]">
                          <Award className="h-5 w-5" aria-hidden="true" />
                        </div>
                      )}

                      <p className="ascent-mono text-xs font-medium uppercase tracking-[0.1em] text-[#C20F66] mb-1">
                        {String(index + 1).padStart(2, '0')} / AWARD CATEGORY
                      </p>
                      <h3 className="ascent-display text-lg font-extrabold text-[#1B0F2E] break-words">
                        {category.name}
                      </h3>
                      {category.description && (
                        <p className="mt-2 text-sm text-[#54486A] break-words">
                          {category.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 border-t border-[#1B0F2E]/12 pt-4">
                      {awardees.length === 0 ? (
                        <p className="text-xs font-medium text-[#54486A]">
                          Awardees will be announced soon.
                        </p>
                      ) : (
                        <ul className="space-y-4" aria-label={`${category.name} awardees`}>
                          {awardees.map((awardee) => {
                            const roleOrg = [awardee.designation, awardee.organisation]
                              .filter(Boolean)
                              .join(' · ');

                            return (
                              <li
                                key={awardee.id || awardee.name}
                                className="rounded-2xl bg-[#FFF7E6] p-4 space-y-3"
                              >
                                {awardee.photoUrl ? (
                                  <div
                                    data-testid="awardee-portrait-frame"
                                    className="mx-auto flex aspect-[3/4] w-full max-w-[220px] items-center justify-center overflow-hidden rounded-xl bg-[#FBEBC8]"
                                  >
                                    <img
                                      src={awardee.photoUrl}
                                      alt={awardee.photoAlt || `${awardee.name} portrait`}
                                      className="h-full w-full object-contain"
                                    />
                                  </div>
                                ) : (
                                  <div
                                    aria-hidden="true"
                                    data-testid="awardee-fallback-avatar"
                                    className="mx-auto flex aspect-[3/4] w-full max-w-[220px] items-center justify-center rounded-xl bg-[#FBEBC8] text-[#5E1A93]"
                                  >
                                    <User className="h-12 w-12" />
                                  </div>
                                )}

                                <div className="min-w-0 space-y-1">
                                  <h4 className="ascent-display text-base font-extrabold text-[#1B0F2E] break-words">
                                    {awardee.name}
                                  </h4>
                                  {roleOrg && (
                                    <p className="text-xs font-semibold text-[#5E1A93] break-words">
                                      {roleOrg}
                                    </p>
                                  )}
                                  {awardee.achievementSummary && (
                                    <p className="text-xs leading-relaxed text-[#1B0F2E]/85 break-words">
                                      {awardee.achievementSummary}
                                    </p>
                                  )}
                                  {awardee.bio && (
                                    <p className="text-xs leading-relaxed text-[#54486A] break-words">
                                      {awardee.bio}
                                    </p>
                                  )}
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Event Details */}
        <section aria-label="Event Details" className="space-y-6">
          <SectionHeading
            as="h2"
            eyebrow="Overview"
            eyebrowColor="#C20F66"
            title="Event Details"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="datara-card bg-white p-5">
              <div className="ascent-mono flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#5E1A93]">
                <Calendar className="h-3.5 w-3.5 text-[#C20F66]" aria-hidden="true" />
                <span>Date</span>
              </div>
              <div className="ascent-display mt-1.5 font-extrabold text-[#1B0F2E]">16 January 2027</div>
            </div>
            <div className="datara-card bg-white p-5">
              <div className="ascent-mono flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#5E1A93]">
                <Clock className="h-3.5 w-3.5 text-[#C20F66]" aria-hidden="true" />
                <span>Time</span>
              </div>
              <div className="ascent-display mt-1.5 font-extrabold text-[#1B0F2E]">10:00 AM onwards</div>
            </div>
            <div className="datara-card bg-white p-5">
              <div className="ascent-mono flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#5E1A93]">
                <MapPin className="h-3.5 w-3.5 text-[#C20F66]" aria-hidden="true" />
                <span>Venue</span>
              </div>
              <div className="ascent-display mt-1.5 font-extrabold text-[#1B0F2E]">
                Christ College of Engineering (Autonomous), Irinjalakuda
              </div>
            </div>
            <div className="datara-card bg-white p-5">
              <div className="ascent-mono text-xs font-medium uppercase tracking-wider text-[#5E1A93]">
                Event
              </div>
              <div className="ascent-display mt-1.5 font-extrabold text-[#1B0F2E]">
                Department Day &amp; Award Ceremony
              </div>
            </div>
            <div className="datara-card bg-white p-5">
              <div className="ascent-mono text-xs font-medium uppercase tracking-wider text-[#5E1A93]">
                Award Categories
              </div>
              <div className="ascent-display mt-1.5 font-extrabold text-[#1B0F2E]">{categoryCount}</div>
            </div>
            <div className="datara-card bg-white p-5">
              <div className="ascent-mono text-xs font-medium uppercase tracking-wider text-[#5E1A93]">
                Flagship
              </div>
              <div className="ascent-display mt-1.5 font-extrabold text-[#1B0F2E]">DATARA ’27</div>
            </div>
          </div>
        </section>

        {/* Organised By */}
        <section aria-label="Organised By" className="rounded-[24px] bg-[#5E1A93] p-6 sm:p-8 text-white">
          <p className="ascent-eyebrow text-[#FFE600]">Host</p>
          <p className="ascent-display mt-2 text-xl font-extrabold text-white">
            DELTA — Data Oriented Thinkers&apos; Association
          </p>
          <p className="mt-1.5 text-sm text-[#EDE3F8]">
            Department of Computer Science and Engineering (Data Science), Christ College of
            Engineering (Autonomous), Irinjalakuda.
          </p>
        </section>
      </div>
    </DataraLayout>
  );
}

export default function WomenInExcellence() {
  return (
    <PublishedEventGate slug="women-in-excellence">
      {(liveEvent) => <WomenInExcellenceContent liveEvent={liveEvent} />}
    </PublishedEventGate>
  );
}

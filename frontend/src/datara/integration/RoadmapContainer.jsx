import React, { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, RefreshCw } from 'lucide-react';
import { useEvents } from '../hooks/useDataraData';
import { buildRoadmapItems, ROADMAP_MAX_ITEMS } from '../utils/roadmap';
import { CabinSvg } from '../components/AscentIllustrations';

const LOADING_PLACEHOLDERS = [0, 1, 2];
const STOP_COLORS = ['#E6177C', '#5E1A93', '#087A93', '#F26D1F', '#C20F66', '#6F7A0C'];

function getDayParts(shortDate, fullDate) {
  const raw = String(shortDate || '').trim();
  const yearMatch = String(fullDate || '').match(/\b\d{4}\b/);
  const dayMatch = raw.match(/^\d+(?:\s*[-–,]\s*\d+)?/);
  return {
    dayNum: dayMatch ? dayMatch[0].replace(/\s+/g, '') : raw || 'TBA',
    shortDate: raw,
    yearLabel: yearMatch ? yearMatch[0] : '',
    isRange: /[-–,]/.test(raw),
  };
}

/**
 * Dynamic Festival Roadmap list for DATARA '27 ("The Ascent, v2").
 * Combines live `useEvents()` data with the scroll-following cable-car rail
 * and elevated live-stop treatment.
 */
export default function RoadmapContainer({ maxItems = ROADMAP_MAX_ITEMS }) {
  const { events, status, reload } = useEvents();
  const stopsRef = useRef(null);
  const markerRef = useRef(null);
  const fillRef = useRef(null);

  const items = useMemo(
    () => buildRoadmapItems(events, new Date(), maxItems),
    [events, maxItems]
  );

  useEffect(() => {
    const stopsEl = stopsRef.current;
    const markerEl = markerRef.current;
    const fillEl = fillRef.current;
    if (!stopsEl || !markerEl || !fillEl || items.length === 0) return undefined;

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    let rp = 0;
    let rt = 0;
    let rafId = null;

    const computeTarget = () => {
      const rect = stopsEl.getBoundingClientRect();
      const h = Math.max(rect.height - 28, 1);
      rt = clamp((window.innerHeight * 0.55 - rect.top - 14) / h, 0, 1);
    };

    const applyPosition = (progress) => {
      const h = Math.max(stopsEl.getBoundingClientRect().height - 28, 1);
      markerEl.style.top = `${14 + progress * h}px`;
      fillEl.style.height = `${progress * h}px`;
    };

    computeTarget();

    if (reduceMotion) {
      applyPosition(rt);
      const onScrollReduce = () => {
        computeTarget();
        applyPosition(rt);
      };
      window.addEventListener('scroll', onScrollReduce, { passive: true });
      return () => window.removeEventListener('scroll', onScrollReduce);
    }

    const frame = () => {
      rp += (rt - rp) * 0.12;
      applyPosition(rp);
      rafId = window.requestAnimationFrame(frame);
    };
    rafId = window.requestAnimationFrame(frame);

    window.addEventListener('scroll', computeTarget, { passive: true });
    window.addEventListener('resize', computeTarget);

    return () => {
      window.removeEventListener('scroll', computeTarget);
      window.removeEventListener('resize', computeTarget);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [items.length]);

  if (status === 'loading') {
    return (
      <div
        className="space-y-4"
        role="status"
        aria-busy="true"
        aria-label="Loading festival roadmap"
      >
        <span className="sr-only">Loading festival roadmap...</span>
        {LOADING_PLACEHOLDERS.map((slot) => (
          <div
            key={slot}
            className="flex items-center gap-4 rounded-2xl bg-[#FBEBC8]/70 px-5 py-5 animate-pulse"
          >
            <div className="h-10 w-16 rounded-xl bg-[#1B0F2E]/15" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-48 rounded bg-[#1B0F2E]/15" />
              <div className="h-3 w-32 rounded bg-[#1B0F2E]/10" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div role="region" aria-label="Festival Roadmap">
        <div
          role="status"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-[#1B0F2E] px-5 py-4 text-[#FFF7E6]"
        >
          <p className="ascent-mono text-xs sm:text-sm font-medium uppercase tracking-wide">
            Unable to load festival dates right now.
          </p>
          {typeof reload === 'function' && (
            <button
              type="button"
              onClick={reload}
              className="ascent-mono inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FFE600] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#1B0F2E] transition-transform hover:-translate-y-0.5"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Retry
            </button>
          )}
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div role="region" aria-label="Festival Roadmap">
        <div className="flex items-center gap-3 rounded-2xl bg-[#FBEBC8] px-5 py-4 text-[#1B0F2E]">
          <Calendar className="h-4 w-4 shrink-0 text-[#C20F66]" aria-hidden="true" />
          <p className="ascent-mono text-xs sm:text-sm font-medium uppercase tracking-wide">
            Schedule will be announced soon
          </p>
        </div>
      </div>
    );
  }

  return (
    <div role="region" aria-label="Festival Roadmap">
      <div ref={stopsRef} className="relative pl-12 sm:pl-[70px]">
        {/* Vertical dashed rail + scroll-fill solid rail + moving cable-car marker */}
        <div
          aria-hidden="true"
          className="ascent-rail absolute left-[19px] top-3.5 bottom-3.5 w-1 rounded"
        />
        <div
          ref={fillRef}
          aria-hidden="true"
          className="absolute left-[19px] top-3.5 w-1 rounded bg-[#1B0F2E]"
          style={{ height: 0 }}
        />
        <div
          ref={markerRef}
          aria-hidden="true"
          className="absolute left-0 top-3.5 z-10 grid h-[42px] w-[42px] -translate-y-1/2 place-items-center rounded-full border-[3px] border-[#1B0F2E] bg-[#FFE600]"
        >
          <CabinSvg className="h-6 w-5" />
        </div>

        <ol className="divide-y divide-[#1B0F2E]/15">
          {items.map((item, idx) => {
            const stopColor = STOP_COLORS[idx % STOP_COLORS.length];
            const { dayNum, shortDate, yearLabel, isRange } = getDayParts(item.shortDate, item.date);
            const isLive = item.status === 'Live';
            const isDone = item.status === 'Completed';
            const statusLabel = isDone ? 'Done' : isLive ? 'Under way' : 'Upcoming';

            const inner = (
              <div className="grid grid-cols-1 sm:grid-cols-[minmax(108px,132px)_minmax(0,1fr)] gap-3 sm:gap-6 items-start">
                <div style={{ color: stopColor }} className="leading-[0.86]">
                  <b
                    aria-hidden="true"
                    className={`ascent-display--condensed block font-extrabold tracking-[-0.03em] ${
                      isRange
                        ? 'text-[2rem] sm:text-[2.4rem] whitespace-nowrap'
                        : 'text-[2.8rem] sm:text-[4rem]'
                    }`}
                  >
                    {dayNum}
                  </b>
                  <div className="ascent-mono mt-2 flex flex-wrap items-center gap-1 text-[12px] font-medium uppercase tracking-[0.14em] text-[#1B0F2E]">
                    <span>{shortDate}</span>
                    {yearLabel && <span className="opacity-70">{yearLabel}</span>}
                  </div>
                </div>

                <div
                  className={
                    isLive
                      ? 'rounded-[18px] bg-white p-4 sm:p-5 shadow-[0_14px_30px_-22px_rgba(27,15,46,0.5)]'
                      : ''
                  }
                >
                  <div className="mb-2 flex flex-wrap gap-2">
                    <span
                      className={`ascent-mono inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#1B0F2E] px-2.5 py-0.5 text-[11.5px] font-medium uppercase tracking-[0.1em] ${
                        isDone
                          ? 'bg-[#1B0F2E] text-[#FFF7E6]'
                          : isLive
                            ? 'bg-[#A4E22B] text-[#1B0F2E]'
                            : 'bg-transparent text-[#1B0F2E]'
                      }`}
                    >
                      <span
                        className={`h-[7px] w-[7px] rounded-full bg-current ${isLive ? 'animate-pulse' : ''}`}
                        aria-hidden="true"
                      />
                      {statusLabel}
                    </span>
                    {item.timeLabel && (
                      <span className="ascent-mono rounded-full border-[1.5px] border-[#1B0F2E]/30 px-2.5 py-0.5 text-[11.5px] uppercase tracking-[0.08em] text-[#54486A]">
                        {item.timeLabel}
                      </span>
                    )}
                  </div>

                  <h3 className="ascent-display text-xl sm:text-2xl font-extrabold leading-tight tracking-[-0.015em] text-[#1B0F2E]">
                    {item.title}
                  </h3>

                  {item.description && (
                    <p className="mt-1.5 max-w-[54ch] text-[15px] leading-relaxed text-[#54486A]">
                      {item.description}
                    </p>
                  )}

                  {item.venue && (
                    <p className="ascent-mono mt-2.5 text-[12px] uppercase tracking-[0.06em] text-[#54486A]">
                      {item.venue}
                    </p>
                  )}
                </div>
              </div>
            );

            return (
              <li
                key={item.id || item.title}
                className="relative py-6 first:pt-0 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[37px] sm:-left-[59px] top-8 first:top-3 z-[5] h-5 w-5 rounded-full border-4 border-[#FFF7E6]"
                  style={{
                    backgroundColor: stopColor,
                    boxShadow: `0 0 0 2px ${stopColor}`,
                  }}
                />
                {item.route ? (
                  <Link
                    to={item.route}
                    className="block rounded-2xl transition-opacity hover:opacity-90 focus-visible:outline-2"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div>{inner}</div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

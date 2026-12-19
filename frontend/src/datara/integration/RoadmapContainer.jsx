import React, { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, RefreshCw } from 'lucide-react';
import { useEvents } from '../hooks/useDataraData';
import { buildRoadmapItems, ROADMAP_MAX_ITEMS } from '../utils/roadmap';
import { CabinSvg } from '../components/AscentIllustrations';

const LOADING_PLACEHOLDERS = [0, 1, 2];
const STOP_COLORS = ['#E6177C', '#5E1A93', '#087A93', '#F26D1F', '#E6177C', '#8E9A12'];

/**
 * Dynamic Festival Roadmap list for the DATARA home page.
 * Combines live `useEvents()` data with the Ascent scroll-following cable-car rail.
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
        className="space-y-3"
        role="status"
        aria-busy="true"
        aria-label="Loading festival roadmap"
      >
        <span className="sr-only">Loading festival roadmap...</span>
        {LOADING_PLACEHOLDERS.map((slot) => (
          <div
            key={slot}
            className="flex flex-col sm:flex-row sm:items-center border-2 border-[#1B0F2E] bg-[#5B1E84] text-white shadow-[4px_4px_0_#1B0F2E] animate-pulse"
          >
            <div className="sm:w-32 shrink-0 border-b-2 sm:border-b-0 sm:border-r-2 border-[#1B0F2E] bg-[#E6177C] px-4 py-3">
              <div className="mx-auto h-3 w-16 rounded bg-white/30" />
            </div>
            <div className="flex flex-1 items-center justify-between gap-3 px-4 py-3">
              <div className="h-3.5 w-44 rounded bg-white/30" />
              <div className="hidden md:block h-3 w-28 rounded bg-[#FFE600]/40" />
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
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border-2 border-[#1B0F2E] bg-[#5B1E84] px-5 py-4 text-white shadow-[4px_4px_0_#1B0F2E]"
        >
          <p className="datara-mono-label text-xs sm:text-sm font-bold uppercase tracking-wide text-white/95">
            Unable to load festival dates right now.
          </p>
          {typeof reload === 'function' && (
            <button
              type="button"
              onClick={reload}
              className="datara-mono-label inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-[#1B0F2E] bg-[#FFE600] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#1B0F2E] shadow-[3px_3px_0_#1B0F2E] transition-transform hover:-translate-y-0.5"
            >
              <RefreshCw className="h-3 w-3" aria-hidden="true" />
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
        <div className="flex items-center gap-3 rounded-2xl border-2 border-[#1B0F2E] bg-[#5B1E84] px-5 py-4 text-white shadow-[4px_4px_0_#1B0F2E]">
          <Calendar className="h-4 w-4 shrink-0 text-[#FFE600]" aria-hidden="true" />
          <p className="datara-mono-label text-xs sm:text-sm font-bold uppercase tracking-wide text-white/95">
            Schedule will be announced soon
          </p>
        </div>
      </div>
    );
  }

  return (
    <div role="region" aria-label="Festival Roadmap">
      <div ref={stopsRef} className="relative pl-12 sm:pl-16">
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
          className="absolute left-0 top-3.5 z-10 grid h-[42px] w-[42px] -translate-y-1/2 place-items-center rounded-full border-[3px] border-[#1B0F2E] bg-[#FFE600] shadow-[2px_2px_0_#1B0F2E]"
        >
          <CabinSvg className="h-6 w-5" />
        </div>

        <ol className="space-y-4">
          {items.map((item, idx) => {
            const stopColor = STOP_COLORS[idx % STOP_COLORS.length];
            const inner = (
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                <div
                  className="sm:w-32 shrink-0 rounded-xl border-2 border-[#1B0F2E] px-3 py-2 text-center text-white"
                  style={{ backgroundColor: stopColor }}
                >
                  <span className="ascent-mono block text-xs sm:text-sm font-extrabold uppercase tracking-wider">
                    {item.shortDate}
                  </span>
                </div>
                <div className="flex flex-1 min-w-0 flex-wrap items-center justify-between gap-2">
                  <span className="ascent-display min-w-0 break-words text-base sm:text-lg font-extrabold tracking-tight text-[#1B0F2E]">
                    {item.title}
                  </span>
                  {item.timeLabel && (
                    <span className="ascent-mono rounded-full border border-[#1B0F2E] bg-[#FFF7E6] px-2.5 py-0.5 text-[11px] font-medium uppercase text-[#1B0F2E]">
                      {item.timeLabel}
                    </span>
                  )}
                </div>
              </div>
            );

            return (
              <li
                key={item.id || item.title}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[37px] sm:-left-[53px] top-6 z-[5] h-4 w-4 rounded-full border-[3px] border-[#FFF7E6]"
                  style={{
                    backgroundColor: stopColor,
                    boxShadow: `0 0 0 2px ${stopColor}`,
                  }}
                />
                {item.route ? (
                  <Link
                    to={item.route}
                    className="block rounded-2xl border-2 border-[#1B0F2E] bg-white p-4 shadow-[4px_4px_0_#1B0F2E] no-underline transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B0F2E]"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className="rounded-2xl border-2 border-[#1B0F2E] bg-white p-4 shadow-[4px_4px_0_#1B0F2E]">
                    {inner}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

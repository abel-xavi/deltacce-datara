import React, { useEffect, useRef } from 'react';

/**
 * Reusable Ascent cable-car cabin SVG.
 */
export function CabinSvg({ className = 'w-10 h-12' }) {
  return (
    <svg viewBox="0 0 48 58" className={className} aria-hidden="true">
      <path d="M24 0v14" stroke="#1B0F2E" strokeWidth="3" strokeLinecap="round" />
      <rect x="5" y="13" width="38" height="7" rx="3.5" fill="#1B0F2E" />
      <path d="M8 21h32l4 9v20a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6V30z" fill="#E6177C" />
      <rect x="11" y="28" width="11" height="12" rx="2.5" fill="#FFF7E6" />
      <rect x="26" y="28" width="11" height="12" rx="2.5" fill="#FFF7E6" />
      <rect x="4" y="44" width="40" height="3" fill="#1B0F2E" opacity="0.25" />
    </svg>
  );
}

/**
 * Flat vector mountain range and scroll-driven cable car from the DATARA '27 Ascent reference.
 */
export function HeroMountainScene() {
  const sceneRef = useRef(null);
  const gondolaRef = useRef(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const gondola = gondolaRef.current;
    if (!scene || !gondola) return undefined;

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const x1 = 140;
    const y1 = 322;
    const x2 = 1150;
    const y2 = 168;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

    let tmin = 0;
    let hp = reduceMotion ? 0.5 : 0.08;
    let ht = hp;
    let rafId = null;

    const fit = () => {
      const w = scene.clientWidth || 1440;
      const h = scene.clientHeight || 280;
      const sc = Math.max(w / 1440, h / 460);
      const vis = w / sc;
      const left = vis >= 1100 ? (1440 - vis) / 2 : 1440 - vis;
      scene.setAttribute('preserveAspectRatio', vis >= 1100 ? 'xMidYMax slice' : 'xMaxYMax slice');
      tmin = clamp((left + 70 - x1) / (x2 - x1), 0, 0.8);
    };

    const place = (t) => {
      const mapped = tmin + (1 - tmin) * t;
      const x = x1 + (x2 - x1) * mapped;
      const y = y1 + (y2 - y1) * mapped;
      gondola.setAttribute('transform', `translate(${x.toFixed(1)},${(y + 1).toFixed(1)})`);
    };

    const onScroll = () => {
      if (reduceMotion) {
        ht = 0.5;
        return;
      }
      const heroEl = scene.closest('section');
      const heroHeight = heroEl ? heroEl.offsetHeight || 680 : 680;
      ht = clamp(0.08 + (window.scrollY / (heroHeight * 0.9)) * 0.84, 0.08, 0.92);
    };

    fit();
    place(hp);
    onScroll();

    if (!reduceMotion) {
      const frame = () => {
        hp += (ht - hp) * 0.075;
        place(hp);
        rafId = window.requestAnimationFrame(frame);
      };
      rafId = window.requestAnimationFrame(frame);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', fit);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', fit);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative -mt-12 sm:-mt-20 h-44 sm:h-60 lg:h-72 w-full overflow-hidden"
    >
      <svg
        ref={sceneRef}
        viewBox="0 0 1440 460"
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full block"
      >
        <polygon
          fill="#C4EC62"
          points="0,460 0,300 110,250 200,290 330,215 460,285 560,210 700,270 820,190 940,250 1060,205 1190,265 1300,215 1440,285 1440,460"
        />
        <polygon
          fill="#8E9A12"
          points="0,460 0,365 70,330 170,372 300,318 420,372 560,330 700,395 830,335 960,380 1090,330 1210,385 1330,340 1440,380 1440,460"
        />
        <polygon
          fill="#6E3410"
          points="0,460 0,410 120,362 210,392 330,318 430,372 540,350 660,418 780,386 900,396 1010,340 1150,200 1232,262 1290,236 1440,350 1440,460"
        />
        <g fill="#FFF7E6">
          <polygon points="1150,200 1100,264 1130,254 1150,282 1172,252 1204,264" />
          <polygon points="330,318 296,352 320,346 336,366 350,344 372,352" />
          <polygon points="1010,340 984,366 1002,362 1014,376 1026,360 1044,366" />
          <polygon points="1290,236 1268,264 1284,260 1292,274 1302,258 1316,264" />
        </g>
        <g>
          <rect x="116" y="326" width="40" height="36" fill="#1B0F2E" />
          <rect x="108" y="318" width="56" height="12" rx="3" fill="#E6177C" />
          <rect x="1136" y="172" width="28" height="34" fill="#1B0F2E" />
          <rect x="1126" y="162" width="48" height="12" rx="3" fill="#FFE600" />
        </g>
        <line x1="140" y1="322" x2="1150" y2="168" stroke="#1B0F2E" strokeWidth="3.5" />
        <g ref={gondolaRef} transform="translate(600,215)">
          <g className="ascent-sway" transform="translate(-26,0)">
            <path d="M24 0v14" stroke="#1B0F2E" strokeWidth="3" strokeLinecap="round" />
            <rect x="5" y="13" width="38" height="7" rx="3.5" fill="#1B0F2E" />
            <path d="M8 21h32l4 9v20a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6V30z" fill="#E6177C" />
            <rect x="11" y="28" width="11" height="12" rx="2.5" fill="#FFF7E6" />
            <rect x="26" y="28" width="11" height="12" rx="2.5" fill="#FFF7E6" />
            <rect x="4" y="44" width="40" height="3" fill="#1B0F2E" opacity="0.25" />
          </g>
        </g>
        <path d="M1150 162V128" stroke="#1B0F2E" strokeWidth="3" />
        <path d="M1150 128h30l-8 8 8 8h-30z" fill="#E6177C" />
      </svg>
    </div>
  );
}

/**
 * Hour-by-hour Main Day timeline block (16 Jan 2027 · IST).
 * Respects live published status so unpublished events are never leaked.
 */
export function MainDayGantt({ events }) {
  const publishedSlugs = new Set(
    (Array.isArray(events) ? events : []).map((e) => e.slug)
  );
  const showDeptDay = publishedSlugs.has('department-day');
  const showDisha = publishedSlugs.has('women-in-excellence');
  const showProShow = publishedSlugs.has('proshow');

  if (!showDeptDay && !showDisha && !showProShow) {
    return null;
  }

  return (
    <div
      data-reveal
      className="rounded-[24px] bg-[#FFF7E6] p-6 sm:p-10 shadow-[0_18px_40px_-28px_rgba(27,15,46,0.35)] space-y-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="ascent-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#1B0F2E]">
          Main Day, hour by hour
        </h3>
        <span className="ascent-mono text-xs font-medium uppercase tracking-[0.1em] text-[#54486A]">
          16 Jan 2027 · IST
        </span>
      </div>

      <div
        role="img"
        aria-label="Main Day timeline: Department Day and DISHA '27 from 10 AM to 1 PM, Pro Show from 2 PM to 3:30 PM."
        className="relative pb-9"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 bottom-7"
          style={{
            background:
              'repeating-linear-gradient(to right, rgba(27,15,46,0.09) 0 2px, transparent 2px calc(100% / 5.5))',
          }}
        />

        {(showDeptDay || showProShow) && (
          <div className="relative h-14 mb-2.5">
            {showDeptDay && (
              <div
                style={{ left: 0, width: '54.55%' }}
                className="absolute top-0 h-full flex items-center justify-between gap-2 rounded-[14px] bg-[#5E1A93] px-3 sm:px-4 text-white"
              >
                <span className="text-xs sm:text-sm font-bold truncate">
                  Department Day
                </span>
                <span className="hidden sm:inline ascent-mono text-[12px] text-white/90 shrink-0">
                  10:00 – 13:00
                </span>
              </div>
            )}
            {showProShow && (
              <div
                style={{ left: '72.73%', width: '27.27%' }}
                className="absolute top-0 h-full flex items-center justify-between gap-2 rounded-[14px] bg-[#F26D1F] px-2.5 sm:px-4 text-[#1B0F2E]"
              >
                <span className="text-xs sm:text-sm font-bold truncate">
                  Pro Show
                </span>
                <span className="hidden md:inline ascent-mono text-[12px] shrink-0">
                  14:00 – 15:30
                </span>
              </div>
            )}
          </div>
        )}

        {showDisha && (
          <div className="relative h-12 mb-2.5">
            <div
              style={{ left: 0, width: '54.55%' }}
              className="absolute top-0 h-full flex items-center justify-between gap-2 rounded-[14px] bg-[#C20F66] px-3 sm:px-4 text-white"
            >
              <span className="text-xs sm:text-sm font-bold truncate">
                DISHA ’27 · Women in Excellence
              </span>
              <span className="hidden sm:inline ascent-mono text-[12px] text-white/90 shrink-0">
                during Dept. Day
              </span>
            </div>
          </div>
        )}

        <div className="relative h-7 border-t-2 border-[#1B0F2E] ascent-mono text-[12px] text-[#54486A]">
          <span className="absolute left-0 top-2 font-medium">10 AM</span>
          <span className="hidden sm:inline absolute top-2 -translate-x-1/2" style={{ left: '18.18%' }}>11</span>
          <span className="hidden sm:inline absolute top-2 -translate-x-1/2" style={{ left: '36.36%' }}>12</span>
          <span className="absolute top-2 -translate-x-1/2 font-medium" style={{ left: '54.55%' }}>1 PM</span>
          <span className="hidden sm:inline absolute top-2 -translate-x-1/2" style={{ left: '72.73%' }}>2</span>
          <span className="absolute right-0 top-2 font-medium">3:30</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Two-destination HACKnSKY route illustration with curved dashed SVG path & cable car.
 */
export function HacknSkyJourney() {
  return (
    <div
      aria-label="The HACKnSKY route: RiverEdge Resort on Day 1, Sky Storm on Day 2"
      className="relative min-h-[380px] lg:min-h-[430px] flex flex-col justify-between gap-6"
    >
      <svg
        viewBox="0 0 400 480"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M70 410 C 60 300, 330 330, 300 150 S 200 70, 220 60"
          fill="none"
          stroke="#1B0F2E"
          strokeWidth="3"
          strokeDasharray="3 12"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Day 2 · Rise (Top) */}
      <div className="relative z-10 lg:ml-7 rounded-[20px] bg-[#FFF7E6] p-5 text-[#1B0F2E] shadow-[0_18px_36px_-22px_rgba(27,15,46,0.55)]">
        <p className="ascent-eyebrow text-[12px] text-[#5E1A93]">Day 2 · Rise</p>
        <h3 className="ascent-display mt-2 text-lg sm:text-xl font-extrabold leading-tight">
          Sky Storm, Chalakudy
        </h3>
        <p className="mt-1.5 text-[15px] leading-snug text-[#54486A]">
          Finalists ride the cable car, present to the jury, and close with the valedictory and prizes at 4 PM.
        </p>
      </div>

      {/* Cable car cabin along the route */}
      <div className="relative z-10 flex justify-center lg:my-2" aria-hidden="true">
        <div className="ascent-sway">
          <CabinSvg className="w-10 h-12" />
        </div>
      </div>

      {/* Day 1 · Build (Bottom) */}
      <div className="relative z-10 rounded-[20px] bg-[#FFF7E6] p-5 text-[#1B0F2E] shadow-[0_18px_36px_-22px_rgba(27,15,46,0.55)]">
        <p className="ascent-eyebrow text-[12px] text-[#C20F66]">Day 1 · Build</p>
        <h3 className="ascent-display mt-2 text-lg sm:text-xl font-extrabold leading-tight">
          RiverEdge Resort, Athirapilly
        </h3>
        <p className="mt-1.5 text-[15px] leading-snug text-[#54486A]">
          Inauguration at 3 PM, hacking from 4 PM, then mentoring and checkpoint reviews through the night.
        </p>
      </div>
    </div>
  );
}

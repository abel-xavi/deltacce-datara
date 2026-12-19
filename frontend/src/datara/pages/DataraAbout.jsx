import React, { useRef } from 'react';
import DataraLayout from '../components/DataraLayout';
import DataraPageHeader from '../components/DataraPageHeader';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import { HeroMountainScene } from '../components/AscentIllustrations';
import useScrollReveal from '../hooks/useScrollReveal';
import { DATARA_META } from '../data/events';

const PILLARS = [
  {
    title: 'Build.',
    subtitle: 'Turn ideas into impact.',
    bg: '#E6177C',
    fg: '#FFFFFF',
    icon: (
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
        <path d="M6 30 18 6l12 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Rise.',
    subtitle: 'Discover your potential.',
    bg: '#A4E22B',
    fg: '#1B0F2E',
    icon: (
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
        <path d="M6 28 18 10l12 18M12 18l6-8 6 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Reach beyond.',
    subtitle: 'Challenge boundaries.',
    bg: '#F26D1F',
    fg: '#1B0F2E',
    icon: (
      <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
        <path d="M8 28 28 8M14 8h14v14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function DataraAbout() {
  const rootRef = useRef(null);
  useScrollReveal(rootRef);

  return (
    <DataraLayout>
      <div ref={rootRef}>
        <DataraPageHeader
          variant="violet"
          eyebrow="The people. The purpose. The vision."
          title="About Us"
          subtitle={`${DATARA_META.tagline} — ${DATARA_META.period}`}
        />

        {/* Institution, DELTA, DATARA '27 & 3 Pillars */}
        <section className="border-b-[3px] border-[#1B0F2E] bg-[#FFF7E6] py-14 sm:py-20 text-[#1B0F2E]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8">
            <div
              data-reveal
              className="rounded-[28px] border-2 border-[#1B0F2E] bg-[#E6177C] p-7 sm:p-10 text-white shadow-[6px_6px_0_#1B0F2E] space-y-3"
            >
              <p className="ascent-eyebrow text-[#FFE600]">Host Institution</p>
              <h2 className="ascent-display text-2xl sm:text-3xl font-extrabold uppercase text-white">
                Christ College of Engineering (Autonomous), Irinjalakuda
              </h2>
              <p className="max-w-4xl text-sm sm:text-base leading-relaxed text-white/95">
                Committed to academic excellence, innovation and holistic development. Through
                experiential learning, technical initiatives and student-led programmes, the
                institution empowers future engineers to create meaningful impact.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div
                data-reveal
                className="rounded-[28px] border-2 border-[#1B0F2E] bg-white p-7 sm:p-8 shadow-[5px_5px_0_#1B0F2E] space-y-3"
              >
                <p className="ascent-eyebrow text-[#5E1A93]">Organising Association</p>
                <h2 className="ascent-display text-xl sm:text-2xl font-extrabold uppercase text-[#5E1A93]">
                  Data Oriented Thinkers’ Association (DELTA)
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#5E5270]">
                  DELTA is the student association of the {DATARA_META.department}, dedicated to
                  fostering innovation, technical excellence, creativity and collaboration through
                  meaningful learning experiences and student-led initiatives.
                </p>
              </div>

              <div
                data-reveal
                className="rounded-[28px] border-2 border-[#1B0F2E] bg-white p-7 sm:p-8 shadow-[5px_5px_0_#1B0F2E] space-y-3"
              >
                <p className="ascent-eyebrow text-[#E6177C]">The Flagship Fest</p>
                <h2 className="ascent-display text-xl sm:text-2xl font-extrabold uppercase text-[#E6177C]">
                  DATARA ’27
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#5E5270]">
                  The flagship department festival organised by DELTA, bringing together technology,
                  recognition, creativity and celebration. Through technical competitions,
                  distinguished award ceremonies, live entertainment and an extraordinary
                  destination hackathon, DATARA ’27 encourages individuals to build, rise and reach
                  beyond conventional boundaries.
                </p>
              </div>
            </div>

            {/* 3 Ascent Pillars */}
            <div className="grid gap-5 sm:grid-cols-3 pt-2">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  data-reveal
                  style={{ backgroundColor: pillar.bg, color: pillar.fg }}
                  className="flex min-h-[190px] flex-col justify-between rounded-[28px] border-2 border-[#1B0F2E] p-7 shadow-[5px_5px_0_#1B0F2E]"
                >
                  {pillar.icon}
                  <div>
                    <div className="ascent-display text-3xl font-extrabold uppercase leading-none">
                      {pillar.title}
                    </div>
                    <div className="ascent-mono mt-2 text-xs uppercase tracking-[0.12em]">
                      {pillar.subtitle}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mountain Illustration + CTA */}
        <section className="relative overflow-hidden bg-[#FBEBC8] pt-14 text-[#1B0F2E]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 pb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="ascent-eyebrow text-[#087A93]">Organising Committee</p>
              <h2 className="ascent-display text-3xl sm:text-4xl font-extrabold uppercase text-[#1B0F2E]">
                Meet the Organising Team
              </h2>
              <p className="text-sm sm:text-base text-[#5E5270]">
                Connect with the faculty and student coordinators leading DATARA ’27.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <PrimaryButton to="/datara/team">View Team</PrimaryButton>
              <SecondaryButton to="/datara/contact">Contact Us</SecondaryButton>
            </div>
          </div>
          <HeroMountainScene />
        </section>
      </div>
    </DataraLayout>
  );
}

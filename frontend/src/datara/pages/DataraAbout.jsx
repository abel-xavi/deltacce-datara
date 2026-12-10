import React from 'react';
import DataraLayout from '../components/DataraLayout';
import SectionHeading from '../components/SectionHeading';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import { ABOUT_PILLARS, DATARA_META } from '../data/events';

export default function DataraAbout() {
  return (
    <DataraLayout>
      {/* Brochure Page 2 Left Header */}
      <section className="datara-bg-violet border-b-[3px] border-[#14091E] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 sm:py-16 space-y-6">
          <h1 className="datara-display datara-pop-title-yellow text-4xl sm:text-6xl font-extrabold lowercase">
            about us
          </h1>
          <div className="inline-block border-2 border-[#14091E] bg-[#F5E11B] px-4 py-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em] text-[#5B1E84] shadow-[4px_4px_0_#14091E]">
            THE PEOPLE. THE PURPOSE. THE VISION.
          </div>
          <p className="max-w-3xl text-base sm:text-lg text-white/90">
            {DATARA_META.tagline} — {DATARA_META.period}
          </p>
        </div>
      </section>

      {/* Three Brochure Blocks: Institution, DELTA, DATARA '27 */}
      <section className="bg-[#FFFDF7] border-b-[3px] border-[#14091E] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8">
          <div className="datara-card-magenta p-6 sm:p-8 space-y-3">
            <h2 className="datara-display text-xl sm:text-2xl font-extrabold uppercase text-[#F5E11B]">
              Christ College of Engineering (Autonomous), Irinjalakuda
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-white/95">
              Committed to academic excellence, innovation and holistic development. Through
              experiential learning, technical initiatives and student-led programmes, the institution
              empowers future engineers to create meaningful impact.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="datara-card bg-white p-6 sm:p-8 space-y-3">
              <h2 className="datara-display text-xl sm:text-2xl font-extrabold uppercase text-[#5B1E84]">
                Data Oriented Thinkers’ Association (DELTA)
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#14091E]/85">
                DELTA is the student association of the {DATARA_META.department}, dedicated to fostering
                innovation, technical excellence, creativity and collaboration through meaningful
                learning experiences and student-led initiatives.
              </p>
            </div>

            <div className="datara-card bg-white p-6 sm:p-8 space-y-3">
              <h2 className="datara-display text-xl sm:text-2xl font-extrabold uppercase text-[#E61C7A]">
                DATARA ’27
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#14091E]/85">
                The flagship department festival organised by DELTA, bringing together technology,
                recognition, creativity and celebration. Through technical competitions, distinguished
                award ceremonies, live entertainment and an extraordinary destination hackathon, DATARA ’27
                encourages individuals to build, rise and reach beyond conventional boundaries.
              </p>
            </div>
          </div>

          {/* 3 Brochure Pillars */}
          <div className="grid gap-4 sm:grid-cols-3 pt-2">
            {ABOUT_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                style={{ backgroundColor: pillar.bg, color: pillar.text }}
                className="border-2 border-[#14091E] p-6 shadow-[5px_5px_0_#14091E]"
              >
                <div className="datara-display text-2xl sm:text-3xl font-extrabold">
                  {pillar.title}
                </div>
                <div className="datara-mono-label mt-1 text-xs font-extrabold uppercase tracking-wider">
                  {pillar.subtitle}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="datara-bg-yellow py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <SectionHeading
            title="Meet the Organising Team"
            subtitle="Connect with the faculty and student coordinators leading DATARA ’27."
          />
          <div className="flex flex-wrap gap-3 shrink-0">
            <PrimaryButton to="/datara/team">View Team</PrimaryButton>
            <SecondaryButton to="/datara/contact">Contact Us</SecondaryButton>
          </div>
        </div>
      </section>
    </DataraLayout>
  );
}

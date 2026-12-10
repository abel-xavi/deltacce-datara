import React from 'react';
import DataraLayout from '../components/DataraLayout';
import SectionHeading from '../components/SectionHeading';
import PrimaryButton from '../components/PrimaryButton';
import { DATARA_META } from '../data/events';

export default function DataraAbout() {
  return (
    <DataraLayout>
      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-16 space-y-12">
        <SectionHeading
          eyebrow="About"
          title="DATARA '27"
          subtitle={`${DATARA_META.tagline} — ${DATARA_META.period}`}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-[#48116D]/15 bg-white p-7">
            <h2 className="datara-heading text-xl font-bold text-[#48116D]">About DATARA ’27</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#171717]/80">
              DATARA ’27 is the flagship department festival organised by DELTA, bringing together
              technology, recognition, creativity and celebration. Through technical competitions,
              distinguished award ceremonies, live entertainment and an extraordinary destination
              hackathon, DATARA ’27 encourages individuals to build, rise and reach beyond
              conventional boundaries.
            </p>
          </div>

          <div className="rounded-3xl border border-[#48116D]/15 bg-white p-7">
            <h2 className="datara-heading text-xl font-bold text-[#48116D]">About DELTA</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#171717]/80">
              {DATARA_META.organiser} is the student association of the {DATARA_META.department},{' '}
              {DATARA_META.college}, dedicated to fostering innovation, technical excellence,
              creativity and collaboration through meaningful learning experiences and student-led
              initiatives.
            </p>
          </div>
        </div>

        <div className="rounded-3xl bg-[#EAE5F0] p-8">
          <h2 className="datara-heading text-xl font-bold text-[#171717]">Official Organiser</h2>
          <p className="mt-2 text-sm text-[#171717]/80">
            {DATARA_META.organiser}, {DATARA_META.department}, {DATARA_META.college}.
          </p>
          <div className="mt-6">
            <PrimaryButton to="/datara/contact">Contact Organising Team</PrimaryButton>
          </div>
        </div>
      </section>
    </DataraLayout>
  );
}

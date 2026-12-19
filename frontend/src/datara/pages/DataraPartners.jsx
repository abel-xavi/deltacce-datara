import React from 'react';
import { ArrowRight } from 'lucide-react';
import DataraLayout from '../components/DataraLayout';
import DataraPageHeader from '../components/DataraPageHeader';
import PrimaryButton from '../components/PrimaryButton';
import SecondaryButton from '../components/SecondaryButton';
import { PartnersContainer } from '../integration';

export default function DataraPartners() {
  return (
    <DataraLayout>
      <DataraPageHeader
        tone="magenta"
        eyebrow="Collaborations"
        title="Partners & Sponsors"
        subtitle="Approved sponsors, strategic collaborations, and institutional partners."
      />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16 space-y-12">
        <PartnersContainer />
      </section>

      {/* Ascent Magenta Partnership CTA */}
      <section className="ascent-on-dark relative isolate overflow-hidden bg-[#C20F66] py-16 sm:py-24 text-white">
        <div className="ascent-partner-rings" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
          <p className="ascent-eyebrow text-[#FFE600]">Partnerships &amp; Sponsorships</p>
          <h2 className="ascent-display--condensed text-4xl sm:text-6xl font-extrabold leading-[0.88] tracking-[-0.03em]">
            Let’s build <span className="text-[#FFE600]">together.</span>
          </h2>
          <p className="max-w-xl text-base sm:text-lg text-white/95">
            Join us in empowering young innovators, celebrating excellence and creating extraordinary
            experiences.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <PrimaryButton to="/datara/contact" variant="light">
              <span>Submit Sponsorship Enquiry</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </PrimaryButton>
            <SecondaryButton to="/datara/events" light>
              Explore Events
            </SecondaryButton>
          </div>
        </div>
      </section>
    </DataraLayout>
  );
}

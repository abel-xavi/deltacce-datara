import React from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import DataraLayout from '../components/DataraLayout';
import DataraPageHeader from '../components/DataraPageHeader';
import { ContactFormContainer, SponsorshipFormContainer } from '../integration';
import { DATARA_META } from '../data/events';
import { FACULTY_COORDINATORS, STUDENT_COORDINATORS } from '../data/team';

export default function DataraContact() {
  return (
    <DataraLayout>
      <DataraPageHeader
        tone="violet"
        eyebrow="Get in Touch"
        title="Contact & Sponsorships"
        subtitle={`${DATARA_META.organiser} · ${DATARA_META.department} · ${DATARA_META.college}.`}
      />

      <section className="bg-[#FFF7E6] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Location & Official Channels */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="datara-card bg-white p-6 flex items-start gap-4">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#FBEBC8] text-[#C20F66]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="ascent-display text-base font-extrabold text-[#5E1A93]">Official Email</h2>
                <a href="mailto:delta@cce.edu.in" className="mt-1 inline-block text-sm font-semibold text-[#1B0F2E] underline underline-offset-4 hover:text-[#C20F66]">
                  delta@cce.edu.in
                </a>
              </div>
            </div>

            <div className="datara-card bg-white p-6 flex items-start gap-4">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#FBEBC8] text-[#C20F66]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="ascent-display text-base font-extrabold text-[#5E1A93]">Venue &amp; Department</h2>
                <p className="mt-1 text-sm text-[#54486A]">
                  {DATARA_META.department}, {DATARA_META.college}
                </p>
              </div>
            </div>

            <div className="datara-card bg-white p-6 space-y-3">
              <h2 className="ascent-display text-base font-extrabold text-[#5E1A93]">Official Portals</h2>
              <div className="flex flex-wrap gap-2">
                <a
                  href={DATARA_META.hacknskyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ascent-mono inline-flex items-center gap-1.5 rounded-full bg-[#FFE600] px-3.5 py-1 text-xs font-medium uppercase text-[#1B0F2E] hover:bg-[#1B0F2E] hover:text-[#FFE600] transition-colors"
                >
                  hacknsky.in <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={DATARA_META.deltaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ascent-mono inline-flex items-center gap-1.5 rounded-full bg-[#5E1A93] px-3.5 py-1 text-xs font-medium uppercase text-white hover:bg-[#1B0F2E] transition-colors"
                >
                  delta.in <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Coordinator Directory */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="datara-card bg-[#FBEBC8] p-6 sm:p-7 space-y-4">
              <h2 className="ascent-display text-lg font-extrabold text-[#5E1A93]">
                Faculty Coordinators
              </h2>
              <ul className="space-y-2.5 text-sm">
                {FACULTY_COORDINATORS.map((p) => (
                  <li key={p.name} className="flex items-center justify-between gap-2 border-b border-[#1B0F2E]/10 pb-2.5 last:border-b-0 last:pb-0">
                    <span className="font-bold text-[#1B0F2E]">{p.name}</span>
                    <a
                      href={`tel:${p.phone.replace(/\s+/g, '')}`}
                      className="ascent-mono inline-flex items-center gap-1.5 text-xs font-medium text-[#C20F66] hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      {p.phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="datara-card bg-[#FBEBC8] p-6 sm:p-7 space-y-4">
              <h2 className="ascent-display text-lg font-extrabold text-[#5E1A93]">
                Student Coordinators
              </h2>
              <ul className="space-y-2.5 text-sm">
                {STUDENT_COORDINATORS.map((p) => (
                  <li key={p.name} className="flex items-center justify-between gap-2 border-b border-[#1B0F2E]/10 pb-2.5 last:border-b-0 last:pb-0">
                    <span className="font-bold text-[#1B0F2E]">{p.name}</span>
                    <a
                      href={`tel:${p.phone.replace(/\s+/g, '')}`}
                      className="ascent-mono inline-flex items-center gap-1.5 text-xs font-medium text-[#C20F66] hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      {p.phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Forms */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="datara-card bg-white p-7 sm:p-8">
              <p className="ascent-eyebrow text-[#5E1A93] mb-2">Direct Message</p>
              <h2 className="ascent-display text-2xl font-extrabold text-[#1B0F2E] mb-6">
                General Enquiry
              </h2>
              <ContactFormContainer />
            </div>

            <div className="datara-card bg-white p-7 sm:p-8">
              <p className="ascent-eyebrow text-[#C20F66] mb-2">Collaborate</p>
              <h2 className="ascent-display text-2xl font-extrabold text-[#1B0F2E] mb-6">
                Sponsorship &amp; Partnership Enquiry
              </h2>
              <SponsorshipFormContainer />
            </div>
          </div>
        </div>
      </section>
    </DataraLayout>
  );
}

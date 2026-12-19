import React, { useRef } from 'react';
import { Phone, Building2, Users, GraduationCap } from 'lucide-react';
import DataraLayout from '../components/DataraLayout';
import DataraPageHeader from '../components/DataraPageHeader';
import PrimaryButton from '../components/PrimaryButton';
import useScrollReveal from '../hooks/useScrollReveal';
import {
  FACULTY_COORDINATORS,
  ORGANISING_BODY,
  STUDENT_COORDINATORS,
} from '../data/team';

const STUDENT_COLORS = [
  { bg: '#E6177C', fg: '#FFFFFF' },
  { bg: '#087A93', fg: '#FFFFFF' },
  { bg: '#F26D1F', fg: '#1B0F2E' },
  { bg: '#A4E22B', fg: '#1B0F2E' },
];

function getInitials(name) {
  return String(name || '')
    .replace(/^(Ms\.|Mr\.|Dr\.|Prof\.)\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function DataraTeam() {
  const rootRef = useRef(null);
  useScrollReveal(rootRef);

  return (
    <DataraLayout>
      <div ref={rootRef}>
        <DataraPageHeader
          variant="violet"
          eyebrow="Organising Committee"
          title="The Team Behind DATARA ’27"
          subtitle="Organised by DELTA (Data Oriented Thinkers’ Association), Department of Computer Science and Engineering (Data Science), Christ College of Engineering (Autonomous), Irinjalakuda."
        />

        {/* Organising Institution & Association */}
        <section className="border-b-[3px] border-[#1B0F2E] bg-[#FBEBC8] text-[#1B0F2E]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
            <div
              data-reveal
              className="rounded-[28px] border-2 border-[#1B0F2E] bg-white p-6 sm:p-8 shadow-[6px_6px_0_#1B0F2E] flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2">
                <div className="ascent-eyebrow text-[#E6177C]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  Organising Body
                </div>
                <h2 className="ascent-display text-2xl sm:text-3xl font-extrabold text-[#5E1A93]">
                  {ORGANISING_BODY.association}
                </h2>
                <p className="text-sm sm:text-base font-semibold text-[#1B0F2E]">
                  {ORGANISING_BODY.department}
                </p>
                <p className="text-sm text-[#5E5270]">{ORGANISING_BODY.institution}</p>
              </div>
              <PrimaryButton to="/datara/contact">Reach Out to Us</PrimaryButton>
            </div>
          </div>
        </section>

        {/* Faculty & Student Coordinators */}
        <section className="bg-[#FFF7E6] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
            {/* Faculty Coordinators */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1B0F2E] bg-[#5E1A93] text-[#FFE600] shadow-[3px_3px_0_#1B0F2E]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="ascent-display text-2xl sm:text-3xl font-extrabold uppercase text-[#1B0F2E]">
                  Faculty Coordinators
                </h2>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {FACULTY_COORDINATORS.map((member) => (
                  <a
                    key={member.name}
                    href={`tel:${member.phone.replace(/\s+/g, '')}`}
                    data-reveal
                    className="group flex items-center justify-between gap-4 rounded-[24px] border-2 border-[#1B0F2E] bg-[#FBEBC8] p-6 shadow-[5px_5px_0_#1B0F2E] no-underline transition-transform hover:-translate-y-1 hover:bg-[#5E1A93] hover:text-white"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        aria-hidden="true"
                        className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#5E1A93] text-lg font-extrabold text-white group-hover:bg-white/20"
                      >
                        {getInitials(member.name)}
                      </span>
                      <div>
                        <span className="ascent-mono block text-[11px] uppercase tracking-wider text-[#5E5270] group-hover:text-[#FFE600]">
                          {member.role}
                        </span>
                        <h3 className="ascent-display text-xl font-extrabold">
                          {member.name}
                        </h3>
                      </div>
                    </div>
                    <span className="ascent-mono inline-flex items-center gap-1.5 rounded-full border-2 border-[#1B0F2E] bg-white px-3.5 py-1.5 text-xs font-bold text-[#1B0F2E] shrink-0">
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      {member.phone}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Student Coordinators */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#1B0F2E] bg-[#E6177C] text-white shadow-[3px_3px_0_#1B0F2E]">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="ascent-display text-2xl sm:text-3xl font-extrabold uppercase text-[#1B0F2E]">
                  Student Coordinators
                </h2>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {STUDENT_COORDINATORS.map((member, idx) => {
                  const palette = STUDENT_COLORS[idx % STUDENT_COLORS.length];
                  return (
                    <a
                      key={member.name}
                      href={`tel:${member.phone.replace(/\s+/g, '')}`}
                      data-reveal
                      className="flex flex-col justify-between gap-4 rounded-[24px] border-2 border-[#1B0F2E] bg-[#FBEBC8] p-6 shadow-[5px_5px_0_#1B0F2E] no-underline transition-transform hover:-translate-y-1"
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: palette.bg, color: palette.fg }}
                        className="grid h-14 w-14 place-items-center rounded-full text-lg font-extrabold"
                      >
                        {getInitials(member.name)}
                      </span>
                      <div>
                        <span className="ascent-mono block text-[11px] uppercase tracking-wider text-[#5E5270]">
                          {member.role}
                        </span>
                        <h3 className="ascent-display mt-1 text-lg font-extrabold text-[#1B0F2E]">
                          {member.name}
                        </h3>
                        <span className="ascent-mono mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#5E1A93]">
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                          {member.phone}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </DataraLayout>
  );
}

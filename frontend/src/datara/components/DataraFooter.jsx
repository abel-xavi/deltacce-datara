import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import dataraWordmark from '../assets/datara-wordmark.svg';
import { DATARA_META } from '../data/events';
import { FACULTY_COORDINATORS, STUDENT_COORDINATORS } from '../data/team';

/**
 * Independent DATARA '27 Footer.
 * Combines the Ascent dark-ink footer & warm-paper logo plate with verified organising details.
 */
export default function DataraFooter() {
  return (
    <footer className="border-t-[3px] border-[#1B0F2E] bg-[#1B0F2E] text-[#CFC3E2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Organising Identity + Logo Plate */}
          <div className="lg:col-span-5 space-y-4">
            <Link
              to="/datara"
              aria-label="DATARA '27 footer home"
              className="inline-block rounded-2xl border-2 border-[#1B0F2E] bg-[#FFF7E6] px-4 py-2.5 shadow-[4px_4px_0_#A4E22B]"
            >
              <img
                src={dataraWordmark}
                alt=""
                width="1600"
                height="222"
                className="block h-8 sm:h-10 w-auto object-contain"
              />
            </Link>
            <h3 className="ascent-display text-2xl sm:text-3xl font-extrabold uppercase text-[#FFF7E6]">
              BUILD. RISE. <span className="text-[#FFE600]">REACH BEYOND.</span>
            </h3>
            <div className="space-y-1 text-sm text-[#CFC3E2]">
              <p className="font-bold text-[#A4E22B]">Organised by DELTA</p>
              <p>Data Oriented Thinkers’ Association</p>
              <p>{DATARA_META.department}</p>
              <p>{DATARA_META.college}</p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={DATARA_META.hacknskyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ascent-mono inline-flex items-center gap-1.5 rounded-full border-2 border-[#FFE600] bg-[#FFE600] px-3.5 py-1.5 text-xs font-extrabold uppercase text-[#1B0F2E] hover:-translate-y-0.5 transition-transform"
              >
                hacknsky.in
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={DATARA_META.deltaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ascent-mono inline-flex items-center gap-1.5 rounded-full border-2 border-[#FFF7E6] bg-transparent px-3.5 py-1.5 text-xs font-extrabold uppercase text-[#FFF7E6] hover:bg-[#FFF7E6] hover:text-[#1B0F2E] transition-colors"
              >
                delta.in
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h4 className="ascent-mono text-xs font-medium uppercase tracking-[0.14em] text-[#A4E22B] mb-4">
              Explore DATARA
            </h4>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2 text-sm font-semibold text-[#FFF7E6]">
              <li><Link to="/datara" className="hover:text-[#FFE600]">Home</Link></li>
              <li><Link to="/datara/about" className="hover:text-[#FFE600]">About</Link></li>
              <li><Link to="/datara/events" className="hover:text-[#FFE600]">Events</Link></li>
              <li><Link to="/datara/schedule" className="hover:text-[#FFE600]">Schedule</Link></li>
              <li><Link to="/datara/team" className="hover:text-[#FFE600]">Team</Link></li>
              <li><Link to="/datara/announcements" className="hover:text-[#FFE600]">Announcements</Link></li>
              <li><Link to="/datara/partners" className="hover:text-[#FFE600]">Partners</Link></li>
              <li><Link to="/datara/gallery" className="hover:text-[#FFE600]">Gallery</Link></li>
              <li><Link to="/datara/contact" className="hover:text-[#FFE600]">Contact</Link></li>
            </ul>
          </div>

          {/* Verified Brochure Coordinators */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h4 className="ascent-mono text-xs font-medium uppercase tracking-[0.14em] text-[#A4E22B] mb-2.5">
                Faculty Coordinators
              </h4>
              <ul className="space-y-1.5 text-sm text-[#FFF7E6]">
                {FACULTY_COORDINATORS.map((person) => (
                  <li key={person.name}>
                    <span className="font-semibold">{person.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="ascent-mono text-xs font-medium uppercase tracking-[0.14em] text-[#A4E22B] mb-2.5">
                Student Coordinators
              </h4>
              <ul className="space-y-1.5 text-sm text-[#FFF7E6]">
                {STUDENT_COORDINATORS.map((person) => (
                  <li key={person.name}>
                    <span className="font-semibold">{person.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 ascent-mono text-xs text-[#CFC3E2]">
          <p>© 2026–2027 DATARA ’27 · Data Oriented Thinkers’ Association (DELTA)</p>
          <p className="uppercase tracking-wider text-[#FFE600]">
            14 Dec 2026 – 23 Jan 2027
          </p>
        </div>
      </div>
    </footer>
  );
}

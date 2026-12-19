import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import dataraWordmark from '../assets/datara-wordmark.svg';
import { DATARA_META } from '../data/events';

/**
 * Independent DATARA '27 Footer ("The Ascent, v2").
 * Dark #1B0F2E ink editorial grid with warm-paper logo plate, full DATARA
 * routes, verified external links, and official identity metadata.
 */
export default function DataraFooter() {
  return (
    <footer className="bg-[#1B0F2E] text-[#D6CCE6] pt-12 pb-8 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Organising Identity + Warm-paper Logo Plate */}
          <div className="lg:col-span-5 space-y-4">
            <Link
              to="/datara"
              aria-label="DATARA '27 footer home"
              className="inline-block w-[180px] rounded-2xl bg-[#FFF7E6] px-3.5 py-2.5 transition-transform hover:-translate-y-0.5"
            >
              <img
                src={dataraWordmark}
                alt=""
                width="1600"
                height="222"
                className="block h-auto w-full object-contain"
              />
            </Link>
            <p className="ascent-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#FFF7E6]">
              BUILD. RISE. <span className="text-[#FFE600]">REACH BEYOND.</span>
            </p>
            <p className="max-w-[42ch] text-[15px] leading-relaxed text-[#D6CCE6]">
              Organised by DELTA, the Data Oriented Thinkers’ Association,{' '}
              {DATARA_META.department}, {DATARA_META.college}.
            </p>
          </div>

          {/* DATARA Navigation */}
          <nav aria-label="Footer navigation" className="lg:col-span-4">
            <h3 className="ascent-mono mb-3 text-[12.5px] font-medium uppercase tracking-[0.12em] text-[#A4E22B]">
              Explore DATARA
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[15px] font-semibold text-[#FFF7E6]">
              <li><Link to="/datara" className="hover:underline underline-offset-4">Home</Link></li>
              <li><Link to="/datara/schedule" className="hover:underline underline-offset-4">Schedule</Link></li>
              <li><Link to="/datara/about" className="hover:underline underline-offset-4">About</Link></li>
              <li><Link to="/datara/team" className="hover:underline underline-offset-4">Team</Link></li>
              <li><Link to="/datara/events" className="hover:underline underline-offset-4">Events</Link></li>
              <li><Link to="/datara/announcements" className="hover:underline underline-offset-4">Announcements</Link></li>
              <li><Link to="/datara/hacknsky" className="hover:underline underline-offset-4">HACKnSKY</Link></li>
              <li><Link to="/datara/partners" className="hover:underline underline-offset-4">Partners</Link></li>
              <li><Link to="/datara/gallery" className="hover:underline underline-offset-4">Gallery</Link></li>
              <li><Link to="/datara/contact" className="hover:underline underline-offset-4">Contact</Link></li>
            </ul>
          </nav>

          {/* Elsewhere */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="ascent-mono text-[12.5px] font-medium uppercase tracking-[0.12em] text-[#A4E22B]">
              Elsewhere
            </h3>
            <ul className="space-y-2.5 text-[15px] font-semibold text-[#FFF7E6]">
              <li>
                <a
                  href={DATARA_META.hacknskyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                >
                  <span>hacknsky.in</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={DATARA_META.deltaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                >
                  <span>DELTA website</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link to="/datara/contact" className="hover:underline underline-offset-4">
                  Enquiries &amp; Sponsorships
                </Link>
              </li>
              <li>
                <Link to="/" className="text-[#FFE600] hover:underline underline-offset-4">
                  Back to DELTA CCE
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 ascent-mono text-[12.5px] text-[#D6CCE6]">
          <span>© 2026–27 DELTA, Christ College of Engineering</span>
          <span className="text-[#FFE600]">14 Dec 2026 – 23 Jan 2027</span>
        </div>
      </div>
    </footer>
  );
}

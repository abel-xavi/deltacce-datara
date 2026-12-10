import React from 'react';
import { Link } from 'react-router-dom';
import { DATARA_META } from '../data/events';

/**
 * DATARA '27 Footer section.
 * Displays verified organiser, department, navigation, and copyright details.
 */
export default function DataraFooter() {
  return (
    <footer className="border-t border-[#48116D]/15 bg-[#171717] text-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="datara-heading text-2xl font-bold text-[#FAF8F5]">
            {DATARA_META.name}
          </div>
          <p className="mt-1 text-xs font-bold tracking-[0.2em] text-[#C7F23B]">
            {DATARA_META.tagline}
          </p>
          <p className="mt-4 text-sm text-[#EAE5F0]/80 leading-relaxed">
            {DATARA_META.organiser}, {DATARA_META.department}, {DATARA_META.college}.
          </p>
        </div>

        <div>
          <h3 className="datara-heading text-sm font-bold uppercase tracking-wider text-[#FFBC38] mb-4">
            Explore DATARA
          </h3>
          <ul className="grid grid-cols-2 gap-2 text-sm text-[#EAE5F0]/80">
            <li><Link to="/datara" className="hover:text-[#C7F23B]">Home</Link></li>
            <li><Link to="/datara/about" className="hover:text-[#C7F23B]">About</Link></li>
            <li><Link to="/datara/events" className="hover:text-[#C7F23B]">Events</Link></li>
            <li><Link to="/datara/schedule" className="hover:text-[#C7F23B]">Schedule</Link></li>
            <li><Link to="/datara/announcements" className="hover:text-[#C7F23B]">Announcements</Link></li>
            <li><Link to="/datara/partners" className="hover:text-[#C7F23B]">Partners</Link></li>
            <li><Link to="/datara/gallery" className="hover:text-[#C7F23B]">Gallery</Link></li>
            <li><Link to="/datara/contact" className="hover:text-[#C7F23B]">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="datara-heading text-sm font-bold uppercase tracking-wider text-[#FFBC38] mb-4">
            Official Contact
          </h3>
          <p className="text-sm text-[#EAE5F0]/80">
            Email:{' '}
            <a href="mailto:delta@cce.edu.in" className="underline hover:text-[#C7F23B]">
              delta@cce.edu.in
            </a>
          </p>
          <p className="mt-2 text-sm text-[#EAE5F0]/70">
            Event Period: {DATARA_META.period}
          </p>
          <p className="mt-1 text-sm text-[#EAE5F0]/70">
            Main Day: {DATARA_META.mainDayDate} ({DATARA_META.timezone})
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-4 sm:px-6 text-center text-xs text-[#EAE5F0]/60">
        © {new Date().getFullYear()} {DATARA_META.organiser}. All rights reserved.
      </div>
    </footer>
  );
}

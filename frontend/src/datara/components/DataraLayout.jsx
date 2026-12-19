import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DataraNavbar from './DataraNavbar';
import DataraFooter from './DataraFooter';
import '../styles/datara.css';

/**
 * Shared standalone layout wrapper for all DATARA '27 pages ("The Ascent, v2").
 * Enforces native OS cursor, warm-paper canvas, scroll-reveal observer fallback
 * safety, and mobile sticky quick-action dock.
 */
export default function DataraLayout({ children }) {
  const [showDock, setShowDock] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "DATARA '27 — Data Science Department Fest 2027";
    document.body.classList.remove('has-custom-cursor');
    document.documentElement.classList.add('datara-html');

    return () => {
      document.title = previousTitle;
      document.documentElement.classList.remove('datara-html');
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setShowDock(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="datara-root min-h-screen flex flex-col bg-[#FFF7E6] text-[#1B0F2E]">
      <a className="ascent-skip" href="#datara-main">
        Skip to content
      </a>
      <DataraNavbar />
      <main id="datara-main" className="flex-1 pb-20 md:pb-0">
        {children}
      </main>
      <DataraFooter />

      {/* Mobile sticky quick-action dock matching DATARA-27-redesign.html .dock */}
      <nav
        aria-label="Quick actions"
        className={`md:hidden fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-full bg-[#1B0F2E]/95 p-2 backdrop-blur-md shadow-[0_12px_30px_-10px_rgba(27,15,46,0.6)] transition-transform duration-300 ${
          showDock ? 'translate-y-0' : 'translate-y-[140%]'
        }`}
      >
        <Link
          to="/datara/events"
          className="flex min-h-[44px] flex-1 items-center justify-center rounded-full bg-[#A4E22B] px-3 py-2 text-center text-[15px] font-bold text-[#1B0F2E]"
        >
          Events
        </Link>
        <Link
          to="/datara/contact"
          className="flex min-h-[44px] flex-1 items-center justify-center rounded-full border-[1.5px] border-white/40 px-3 py-2 text-center text-[15px] font-bold text-white"
        >
          Contact
        </Link>
      </nav>
    </div>
  );
}

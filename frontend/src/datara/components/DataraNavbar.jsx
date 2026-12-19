import React, { useEffect, useRef, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import dataraWordmark from '../assets/datara-wordmark.svg';

const DATARA_NAV_LINKS = [
  { label: 'Home', to: '/datara', end: true },
  { label: 'About', to: '/datara/about' },
  { label: 'Events', to: '/datara/events' },
  { label: 'Schedule', to: '/datara/schedule' },
  { label: 'Team', to: '/datara/team' },
  { label: 'Contact', to: '/datara/contact' },
];

const MORE_DATARA_LINKS = [
  { label: 'HACKnSKY', to: '/datara/hacknsky' },
  { label: 'Department Day', to: '/datara/events/department-day' },
  { label: "DISHA ’27 Awards", to: '/datara/events/women-in-excellence' },
  { label: 'Pro Show', to: '/datara/events/proshow' },
  { label: 'Technical Pre-Events', to: '/datara/events/pre-events' },
  { label: 'Announcements', to: '/datara/announcements' },
  { label: 'Partners', to: '/datara/partners' },
  { label: 'Gallery', to: '/datara/gallery' },
];

/**
 * Independent DATARA '27 Navigation Bar ("The Ascent, v2").
 * Sticky frosted warm-paper header with pill links, More dropdown for secondary
 * subpages, magenta Partner CTA, and responsive mobile drawer.
 */
export default function DataraNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const moreRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!moreOpen) return undefined;
    const onDocClick = (event) => {
      if (moreRef.current && !moreRef.current.contains(event.target)) {
        setMoreOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [moreOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-[#1B0F2E]/10 bg-[#FFF7E6]/92 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_1px_0_rgba(27,15,46,0.2)]' : ''
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          to="/datara"
          aria-label="DATARA '27 home"
          onClick={() => setMobileOpen(false)}
          className="group flex min-w-0 shrink-0 items-center rounded-md focus-visible:outline-2"
        >
          <img
            src={dataraWordmark}
            alt=""
            width="1600"
            height="222"
            loading="eager"
            decoding="async"
            className="block h-7 sm:h-8 w-auto max-w-[190px] sm:max-w-[235px] object-contain object-left"
          />
        </Link>

        {/* Desktop Primary Pill Navigation + Secondary Tabs + Partner CTA */}
        <div className="hidden lg:flex items-center gap-1.5">
          <nav aria-label="DATARA navigation" className="flex items-center gap-1">
            {DATARA_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `block rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#FBEBC8] text-[#1B0F2E]'
                      : 'text-[#1B0F2E]/85 hover:bg-[#FBEBC8] hover:text-[#1B0F2E]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Secondary tabs popover */}
          <div ref={moreRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-[15px] font-semibold transition-colors ${
                moreOpen
                  ? 'bg-[#FBEBC8] text-[#1B0F2E]'
                  : 'text-[#1B0F2E]/85 hover:bg-[#FBEBC8] hover:text-[#1B0F2E]'
              }`}
            >
              <span>More</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {moreOpen && (
              <div
                role="menu"
                aria-label="Additional festival pages"
                className="absolute right-0 mt-2 w-60 rounded-2xl border border-[#1B0F2E]/15 bg-[#FFF7E6] p-2 shadow-[0_20px_40px_-18px_rgba(27,15,46,0.38)]"
              >
                {MORE_DATARA_LINKS.map((sub) => (
                  <NavLink
                    key={sub.to}
                    to={sub.to}
                    role="menuitem"
                    onClick={() => setMoreOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#FBEBC8] text-[#C20F66]'
                          : 'text-[#1B0F2E] hover:bg-[#FBEBC8]'
                      }`
                    }
                  >
                    {sub.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/datara/partners"
            className="ml-2 inline-flex min-h-[40px] items-center rounded-full bg-[#C20F66] px-4 py-2 text-[14px] font-bold text-white transition-colors hover:bg-[#1B0F2E] hover:text-[#FFF7E6]"
          >
            Partner with us
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="datara-mobile-menu"
          aria-label={mobileOpen ? 'Close DATARA menu' : 'Open DATARA menu'}
          className="inline-flex lg:hidden min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full border-2 border-[#1B0F2E] bg-transparent px-3.5 text-sm font-bold text-[#1B0F2E] transition-colors hover:bg-[#FBEBC8]"
        >
          {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          <span>{mobileOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          id="datara-mobile-menu"
          aria-label="DATARA mobile navigation"
          className="lg:hidden border-b-2 border-[#1B0F2E] bg-[#FFF7E6] px-4 sm:px-6 pb-5 pt-2 shadow-[0_24px_40px_-24px_rgba(27,15,46,0.45)]"
        >
          <div className="space-y-1">
            {DATARA_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block rounded-full px-4 py-3 text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#FBEBC8] text-[#1B0F2E]'
                      : 'text-[#1B0F2E] hover:bg-[#FBEBC8]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="mt-3 border-t border-[#1B0F2E]/15 pt-3">
            <p className="ascent-mono px-4 pb-1.5 text-[11px] uppercase tracking-[0.12em] text-[#54486A]">
              Explore more
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {MORE_DATARA_LINKS.map((sub) => (
                <NavLink
                  key={sub.to}
                  to={sub.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#FBEBC8] text-[#C20F66]'
                        : 'text-[#1B0F2E]/85 hover:bg-[#FBEBC8]'
                    }`
                  }
                >
                  {sub.label}
                </NavLink>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <Link
              to="/datara/partners"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#C20F66] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1B0F2E]"
            >
              Partner with us
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const DATARA_NAV_LINKS = [
  { label: 'Home', to: '/datara', end: true },
  { label: 'About', to: '/datara/about' },
  { label: 'Events', to: '/datara/events' },
  { label: 'Schedule', to: '/datara/schedule' },
  { label: 'Announcements', to: '/datara/announcements' },
  { label: 'Partners', to: '/datara/partners' },
  { label: 'Gallery', to: '/datara/gallery' },
  { label: 'Contact', to: '/datara/contact' },
];

/**
 * DATARA '27 Sub-Navigation Bar.
 * Provides accessible desktop and mobile navigation within /datara/*.
 */
export default function DataraNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[#48116D]/15 bg-[#FAF8F5]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 py-3.5">
        <Link
          to="/datara"
          className="flex items-center gap-2.5 datara-heading text-xl font-bold tracking-tight text-[#48116D]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#48116D] text-xs font-extrabold text-[#C7F23B]">
            D27
          </span>
          <span>DATARA ’27</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="DATARA navigation" className="hidden lg:flex items-center gap-1">
          {DATARA_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#48116D] text-[#FAF8F5]'
                    : 'text-[#171717]/80 hover:bg-[#EAE5F0] hover:text-[#48116D]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="datara-mobile-menu"
          aria-label={mobileOpen ? 'Close DATARA menu' : 'Open DATARA menu'}
          className="inline-flex lg:hidden items-center justify-center rounded-xl border border-[#48116D]/20 p-2 text-[#48116D] hover:bg-[#EAE5F0]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav
          id="datara-mobile-menu"
          aria-label="DATARA mobile navigation"
          className="lg:hidden border-t border-[#48116D]/10 bg-[#FAF8F5] px-4 py-3 space-y-1"
        >
          {DATARA_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#48116D] text-[#FAF8F5]'
                    : 'text-[#171717]/80 hover:bg-[#EAE5F0] hover:text-[#48116D]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}

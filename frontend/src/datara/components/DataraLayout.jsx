import React from 'react';
import DataraNavbar from './DataraNavbar';
import DataraFooter from './DataraFooter';
import '../styles/datara.css';

/**
 * Shared layout wrapper for all DATARA '27 public pages.
 */
export default function DataraLayout({ children }) {
  return (
    <div className="datara-root min-h-screen flex flex-col">
      <DataraNavbar />
      <div className="flex-1">{children}</div>
      <DataraFooter />
    </div>
  );
}

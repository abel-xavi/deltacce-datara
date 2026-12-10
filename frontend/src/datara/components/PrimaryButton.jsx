import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Primary CTA button for DATARA '27.
 * Supports rendering as a React Router Link (`to`), anchor (`href`), or button.
 */
export default function PrimaryButton({
  children,
  to,
  href,
  type = 'button',
  onClick,
  disabled = false,
  className = '',
  ...rest
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-full bg-[#48116D] px-6 py-3 text-sm font-semibold text-[#FAF8F5] shadow-sm transition-all duration-200 hover:bg-[#D81B81] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none';

  if (to) {
    return (
      <Link to={to} className={`${baseClasses} ${className}`} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={`${baseClasses} ${className}`} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

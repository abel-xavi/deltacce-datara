import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Secondary CTA button for DATARA '27.
 */
export default function SecondaryButton({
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
    'inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#48116D] bg-transparent px-6 py-2.5 text-sm font-semibold text-[#48116D] transition-all duration-200 hover:bg-[#48116D] hover:text-[#FAF8F5] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none';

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

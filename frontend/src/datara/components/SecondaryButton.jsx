import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Secondary pill CTA button for DATARA '27 ("The Ascent, v2").
 */
export default function SecondaryButton({
  children,
  to,
  href,
  type = 'button',
  onClick,
  disabled = false,
  light = false,
  className = '',
  ...rest
}) {
  const palette = light
    ? 'border-white bg-transparent text-white hover:bg-white hover:text-[#1B0F2E]'
    : 'border-[#1B0F2E] bg-transparent text-[#1B0F2E] hover:bg-[#1B0F2E] hover:text-[#FFF7E6]';

  const baseClasses = `group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border-2 px-6 py-3 text-[15px] sm:text-base font-bold leading-none transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none ${palette}`;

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

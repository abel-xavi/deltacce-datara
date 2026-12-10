import React from 'react';

/**
 * Editorial section heading with optional eyebrow and subtitle.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl ${alignClass} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-block text-xs font-bold uppercase tracking-[0.2em] mb-2 ${
            dark ? 'text-[#C7F23B]' : 'text-[#D81B81]'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`datara-heading text-3xl sm:text-4xl font-bold tracking-tight ${
          dark ? 'text-[#FAF8F5]' : 'text-[#171717]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base leading-relaxed ${
            dark ? 'text-[#EAE5F0]/85' : 'text-[#171717]/75'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

import React from 'react';

/**
 * Editorial Ascent v2 section heading with diamond eyebrow marker,
 * Bricolage Grotesque display title, and muted/light subtitle.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
  eyebrowColor,
  className = '',
  // Use as="h1" when this heading is the title of the page, so every page
  // has exactly one h1. Other headings on a page keep the default h2.
  as: HeadingTag = 'h2',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left';
  const defaultEyebrowColor = dark ? '#FFE600' : '#C20F66';

  return (
    <div className={`flex w-full min-w-0 max-w-3xl flex-col ${alignClass} ${className}`}>
      {eyebrow && (
        <p
          className="ascent-eyebrow mb-3"
          style={{ color: eyebrowColor || defaultEyebrowColor }}
        >
          <span>{eyebrow}</span>
        </p>
      )}
      <HeadingTag
        className={`ascent-h2 datara-wrap-anywhere ${
          dark ? 'text-white' : 'text-[#1B0F2E]'
        }`}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p
          className={`datara-wrap-anywhere mt-3 text-base sm:text-lg leading-relaxed max-w-[54ch] ${
            dark ? 'text-[#EDE3F8]' : 'text-[#54486A]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

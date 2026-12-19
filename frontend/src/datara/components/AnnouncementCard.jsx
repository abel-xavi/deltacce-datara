import React from 'react';
import { Pin } from 'lucide-react';
import StatusBadge from './StatusBadge';

/**
 * Reusable Ascent v2 AnnouncementCard ("The Ascent, v2" .notice style).
 */
export default function AnnouncementCard({ item }) {
  if (!item) return null;

  return (
    <article
      className={`rounded-[24px] border-2 border-[#1B0F2E] p-6 sm:p-7 transition-colors duration-200 ${
        item.pinned
          ? 'bg-[#FFF7E6] hover:bg-[#FBEBC8]'
          : 'bg-white hover:bg-[#FBEBC8]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          {item.pinned && <StatusBadge status="Pinned" />}
          {item.category && (
            <span className="ascent-mono rounded-full border-[1.5px] border-[#1B0F2E] px-3 py-0.5 text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#1B0F2E]">
              {item.category}
            </span>
          )}
        </div>
        {item.publishedAt && (
          <time
            dateTime={item.publishedAt}
            className="ascent-mono text-[12px] uppercase tracking-[0.08em] text-[#54486A]"
          >
            {item.publishedAt}
          </time>
        )}
      </div>

      <h3 className="ascent-display text-xl sm:text-2xl font-extrabold leading-tight tracking-[-0.015em] text-[#1B0F2E] flex items-center gap-2">
        {item.pinned && <Pin className="h-4 w-4 text-[#C20F66] shrink-0" aria-hidden="true" />}
        <span>{item.title}</span>
      </h3>

      {item.summary && (
        <p className="mt-2.5 text-[15.5px] leading-relaxed text-[#54486A]">{item.summary}</p>
      )}
    </article>
  );
}

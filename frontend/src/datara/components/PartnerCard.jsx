import React from 'react';
import { ExternalLink } from 'lucide-react';

/**
 * Reusable Ascent v2 PartnerCard for approved sponsors and partners.
 */
export default function PartnerCard({ partner }) {
  if (!partner) return null;

  return (
    <div className="datara-card flex flex-col items-center justify-between p-6 sm:p-7 text-center bg-white">
      {partner.logoUrl ? (
        <div className="mb-4 flex h-24 w-full items-center justify-center rounded-2xl bg-[#FFF7E6] p-3">
          <img
            src={partner.logoUrl}
            alt={`${partner.name} logo`}
            className="max-h-full max-w-full object-contain"
          />
        </div>
      ) : (
        <div className="mb-4 flex h-20 w-full items-center justify-center rounded-2xl bg-[#FBEBC8] px-4">
          <span className="ascent-display text-base font-extrabold text-[#5E1A93]">
            {partner.name}
          </span>
        </div>
      )}

      <div>
        <h3 className="ascent-display text-lg font-extrabold text-[#1B0F2E]">{partner.name}</h3>
        {partner.category && (
          <p className="ascent-mono mt-1.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#C20F66]">
            {partner.category}
          </p>
        )}
      </div>

      {partner.websiteUrl && (
        <a
          href={partner.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#1B0F2E] px-4 py-1.5 text-xs font-bold text-[#1B0F2E] hover:bg-[#1B0F2E] hover:text-[#FFF7E6] transition-colors"
        >
          <span>Visit Website</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

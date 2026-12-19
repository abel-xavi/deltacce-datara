import React from 'react';
import { Image as ImageIcon } from 'lucide-react';
import EmptyState from './EmptyState';

/**
 * Responsive Ascent v2 GalleryGrid component.
 * Props contract: { images, onOpen }
 * Includes the preserved lightbox mounting slot for integration.
 */
export default function GalleryGrid({ images = [], onOpen }) {
  if (!images || images.length === 0) {
    return (
      <EmptyState
        icon={ImageIcon}
        title="Gallery Coming Soon"
        description="Approved photographs and media from DATARA '27 will be published here."
      />
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((image, index) => (
          <button
            key={image.id || index}
            type="button"
            onClick={() => onOpen && onOpen(image, index)}
            className="datara-card group relative overflow-hidden bg-[#FBEBC8] aspect-[4/3] text-left focus-visible:ring-2 focus-visible:ring-[#C20F66]"
            aria-label={`Open image: ${image.alt || image.title || `Gallery photo ${index + 1}`}`}
          >
            <img
              src={image.url}
              alt={image.alt || image.title || `DATARA '27 photo ${index + 1}`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B0F2E]/80 via-[#1B0F2E]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-5">
              <span className="ascent-display text-sm sm:text-base font-bold text-[#FFF7E6]">
                {image.title || image.alt}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox mounting slot for integration */}
      <div id="datara-gallery-lightbox-slot" data-lightbox-slot="true" />
    </div>
  );
}

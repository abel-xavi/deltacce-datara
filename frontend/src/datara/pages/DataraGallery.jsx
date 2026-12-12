import React from 'react';
import DataraLayout from '../components/DataraLayout';
import SectionHeading from '../components/SectionHeading';
import GalleryGrid from '../components/GalleryGrid';
import { INITIAL_GALLERY_IMAGES } from '../data/gallery';

export default function DataraGallery() {
  const handleOpen = () => {
    // Lightbox integration hook for Person 3
  };

  return (
    <DataraLayout>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-10">
        <SectionHeading
          eyebrow="Media"
          title="Gallery"
          subtitle="Approved photographs and highlights from DATARA '27."
        />
        <GalleryGrid images={INITIAL_GALLERY_IMAGES} onOpen={handleOpen} />
      </section>
    </DataraLayout>
  );
}

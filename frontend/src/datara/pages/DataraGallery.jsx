import React from 'react';
import DataraLayout from '../components/DataraLayout';
import DataraPageHeader from '../components/DataraPageHeader';
import { GalleryContainer } from '../integration';

export default function DataraGallery() {
  return (
    <DataraLayout>
      <DataraPageHeader
        variant="teal"
        eyebrow="Media"
        title="Gallery"
        subtitle="Approved photographs and highlights from DATARA '27."
      />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16">
        <GalleryContainer />
      </section>
    </DataraLayout>
  );
}

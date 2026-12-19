import React from 'react';
import DataraLayout from '../components/DataraLayout';
import PrimaryButton from '../components/PrimaryButton';

export default function DataraNotFound() {
  return (
    <DataraLayout>
      <section className="mx-auto max-w-3xl px-4 sm:px-6 py-24 text-center">
        <div className="ascent-display text-7xl font-extrabold text-[#5E1A93]">404</div>
        <h1 className="ascent-display mt-4 text-3xl sm:text-4xl font-extrabold uppercase text-[#1B0F2E]">
          DATARA Page Not Found
        </h1>
        <p className="mt-3 text-base text-[#5E5270]">
          The page you are looking for does not exist in DATARA ’27.
        </p>
        <div className="mt-8">
          <PrimaryButton to="/datara">Back to DATARA Home</PrimaryButton>
        </div>
      </section>
    </DataraLayout>
  );
}

import React from 'react';
import DataraLayout from '../components/DataraLayout';
import SectionHeading from '../components/SectionHeading';
import PartnerCard from '../components/PartnerCard';
import EmptyState from '../components/EmptyState';
import PrimaryButton from '../components/PrimaryButton';
import { INITIAL_PARTNERS } from '../data/partners';

export default function DataraPartners() {
  return (
    <DataraLayout>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-10">
        <SectionHeading
          eyebrow="Collaborations"
          title="Partners & Sponsors"
          subtitle="Approved sponsors, strategic collaborations, and institutional partners."
        />

        {INITIAL_PARTNERS.length === 0 ? (
          <EmptyState
            title="Partners to be Announced"
            description="Approved sponsor and partner logos will be displayed here once confirmed."
            action={<PrimaryButton to="/datara/contact">Become a Partner</PrimaryButton>}
          />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {INITIAL_PARTNERS.map((partner) => (
              <PartnerCard key={partner.id} partner={partner} />
            ))}
          </div>
        )}
      </section>
    </DataraLayout>
  );
}

import React, { useState } from 'react';
import { Mail, MapPin } from 'lucide-react';
import DataraLayout from '../components/DataraLayout';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import SponsorshipForm from '../components/SponsorshipForm';
import { DATARA_META } from '../data/events';
import { INITIAL_CONTACT_VALUES, INITIAL_SPONSORSHIP_VALUES } from '../data/forms';

export default function DataraContact() {
  const [contactValues, setContactValues] = useState(INITIAL_CONTACT_VALUES);
  const [contactErrors, setContactErrors] = useState({});
  const [contactStatus, setContactStatus] = useState('idle');

  const [sponsorValues, setSponsorValues] = useState(INITIAL_SPONSORSHIP_VALUES);
  const [sponsorErrors, setSponsorErrors] = useState({});
  const [sponsorStatus, setSponsorStatus] = useState('idle');

  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setContactValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!contactValues.name.trim()) errs.name = 'Name is required.';
    if (!contactValues.email.trim()) errs.email = 'Email is required.';
    if (!contactValues.subject.trim()) errs.subject = 'Subject is required.';
    if (!contactValues.message.trim()) errs.message = 'Message is required.';
    setContactErrors(errs);
    if (Object.keys(errs).length === 0) {
      setContactStatus('success');
    }
  };

  const handleSponsorChange = (e) => {
    const { name, value } = e.target;
    setSponsorValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSponsorSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!sponsorValues.name.trim()) errs.name = 'Contact name is required.';
    if (!sponsorValues.organisation.trim()) errs.organisation = 'Organisation is required.';
    if (!sponsorValues.email.trim()) errs.email = 'Email is required.';
    if (!sponsorValues.message.trim()) errs.message = 'Partnership details are required.';
    setSponsorErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSponsorStatus('success');
    }
  };

  return (
    <DataraLayout>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-14">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Contact & Sponsorships"
          subtitle={`${DATARA_META.organiser}, ${DATARA_META.department}, ${DATARA_META.college}.`}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#48116D]/15 bg-white p-6 flex items-start gap-4">
            <Mail className="h-5 w-5 text-[#D81B81] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="datara-heading text-base font-bold text-[#171717]">Official Email</h2>
              <a href="mailto:delta@cce.edu.in" className="text-sm text-[#48116D] underline">
                delta@cce.edu.in
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#48116D]/15 bg-white p-6 flex items-start gap-4">
            <MapPin className="h-5 w-5 text-[#D81B81] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="datara-heading text-base font-bold text-[#171717]">Department</h2>
              <p className="text-sm text-[#171717]/75">
                {DATARA_META.department}, {DATARA_META.college}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="rounded-3xl border border-[#48116D]/15 bg-white p-7">
            <h2 className="datara-heading text-2xl font-bold text-[#48116D] mb-5">
              General Enquiry
            </h2>
            <ContactForm
              values={contactValues}
              errors={contactErrors}
              status={contactStatus}
              onChange={handleContactChange}
              onSubmit={handleContactSubmit}
            />
          </div>

          <div className="rounded-3xl border border-[#48116D]/15 bg-[#EAE5F0]/55 p-7">
            <h2 className="datara-heading text-2xl font-bold text-[#48116D] mb-5">
              Sponsorship & Partnership
            </h2>
            <SponsorshipForm
              values={sponsorValues}
              errors={sponsorErrors}
              status={sponsorStatus}
              onChange={handleSponsorChange}
              onSubmit={handleSponsorSubmit}
            />
          </div>
        </div>
      </section>
    </DataraLayout>
  );
}

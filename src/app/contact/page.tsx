import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { MapPin, Phone, Mail, MessageSquare } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import ContactForm from '../../components/ContactForm';
import { COMPANY } from '../../data/company';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact VINKARO Modular Integration LLP in Cochin, Kerala for modular construction, steel structural frameworks, and infrastructure project enquiries.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="LET'S DISCUSS YOUR PROJECT"
        subtitle="Connect with VINKARO Modular Integration LLP for project planning, modular solutions, steel frameworks, and infrastructure coordination."
        breadcrumb="Contact"
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-[#EAF6FD]/60 border border-[#65BDF0]/25 p-6 sm:p-7 space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-[#C58A25] shrink-0 mt-1" />
                  <div>
                    <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-[#123B5D]">
                      Official Office Address
                    </h2>
                    <address className="mt-1.5 not-italic text-sm text-[#263746] leading-relaxed">
                      {COMPANY.address.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-[#123B5D]/10">
                  <Phone className="h-5 w-5 text-[#65BDF0] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#123B5D]">
                      Phone
                    </h3>
                    <a
                      href={COMPANY.contact.phoneHref}
                      className="mt-1 inline-block text-sm font-semibold text-[#123B5D] hover:text-[#C58A25] transition-colors"
                    >
                      {COMPANY.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-[#123B5D]/10">
                  <MessageSquare className="h-5 w-5 text-[#25D366] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#123B5D]">
                      WhatsApp Enquiry
                    </h3>
                    <a
                      href={`https://wa.me/${COMPANY.contact.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#20BD5A] transition-colors"
                    >
                      <span>Chat on WhatsApp ({COMPANY.contact.whatsapp})</span>
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-[#123B5D]/10">
                  <Mail className="h-5 w-5 text-[#65BDF0] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#123B5D]">
                      Email
                    </h3>
                    <div className="mt-1 flex flex-col gap-1">
                      <a
                        href={COMPANY.contact.emailHref}
                        className="inline-block text-sm font-semibold text-[#123B5D] hover:text-[#C58A25] transition-colors"
                      >
                        {COMPANY.contact.email}
                      </a>
                      <a
                        href={COMPANY.contact.secondaryEmailHref}
                        className="inline-block text-sm font-medium text-[#263746]/85 hover:text-[#C58A25] transition-colors"
                      >
                        {COMPANY.contact.secondaryEmail}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#123B5D]/12 shadow-sm bg-[#EAF6FD]">
                <iframe
                  title="VINKARO Modular Integration LLP Office Location"
                  src={`https://maps.google.com/maps?q=${COMPANY.address.mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  className="h-72 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense fallback={<div className="h-96 rounded-2xl bg-[#EAF6FD]/40 animate-pulse" />}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

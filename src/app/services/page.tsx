import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import CTASection from '../../components/CTASection';
import ServiceImageSlider from '../../components/ServiceImageSlider';
import { CORE_SERVICES } from '../../data/services';

export const metadata: Metadata = {
  title: 'Modular & Prefabricated Services',
  description:
    'Explore VINKARO modular cottages, tiny houses, drive-in cafés, homestays, eco-resorts, glamping retreats, sanitation blocks, and site office cabins.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="SMARTER SOLUTIONS. BUILT AROUND YOUR VISION."
        subtitle="Explore VINKARO's modular and prefabricated building categories—coordinated from concept and manufacturer sourcing to execution planning."
        breadcrumb="Services"
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {CORE_SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl border border-[#123B5D]/10 bg-white p-6 sm:p-8 lg:p-10 shadow-xs"
              >
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                  <div className="relative overflow-hidden rounded-2xl bg-[#EAF6FD] aspect-[4/3]">
                    {service.images && service.images.length > 1 ? (
                      <ServiceImageSlider images={service.images} alt={service.imageAlt} />
                    ) : (
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    )}
                    <span className="absolute top-4 left-4 rounded-lg bg-white/95 px-3 py-1 text-xs font-extrabold text-[#123B5D] shadow-sm border border-[#C58A25]/30">
                      Service {service.number}
                    </span>
                    {service.isSampleVisual && (
                      <span className="absolute bottom-3 right-3 rounded-md bg-[#123B5D]/80 px-2.5 py-1 text-[10px] font-medium text-white">
                        Illustrative Visual
                      </span>
                    )}
                  </div>
                </div>

                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#123B5D]">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-base text-[#263746] leading-relaxed">
                    {service.fullDescription}
                  </p>

                  <div className="mt-6">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#C58A25] mb-3">
                      Key Service Highlights
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-[#263746]">
                          <CheckCircle2 className="h-4 w-4 text-[#65BDF0] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-[#123B5D] mr-1">
                      Ideal For:
                    </span>
                    {service.idealFor.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-[#EAF6FD] px-3 py-1 text-xs font-medium text-[#123B5D]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8">
                    <Link
                      href={`/contact?category=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#65BDF0] px-6 py-3 text-sm font-bold text-[#123B5D] hover:bg-[#4FAEE6] transition-colors"
                    >
                      <span>Enquire About {service.title}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CTASection />
    </>
  );
}

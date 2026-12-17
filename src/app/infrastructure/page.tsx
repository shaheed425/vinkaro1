import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { Shield, Layers, Grid, Building2, CheckCircle2, ArrowRight, type LucideIcon } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import SectionTitle from '../../components/SectionTitle';
import SteelFrameworkShowcase from '../../components/SteelFrameworkShowcase';
import CTASection from '../../components/CTASection';
import { INFRASTRUCTURE_CAPABILITIES } from '../../data/services';

export const metadata: Metadata = {
  title: 'Infrastructure & Basement Works',
  description:
    'Defence and institutional prefabricated accommodation, basement & foundation construction, customised steel frameworks, and PEB infrastructure integration.',
  alternates: { canonical: '/infrastructure' },
};

const ICONS: Record<string, LucideIcon> = { Shield, Layers, Grid, Building2 };

export default function InfrastructurePage() {
  return (
    <>
      <PageHeader
        eyebrow="Infrastructure & Institutional Solutions"
        title="INTEGRATED INFRASTRUCTURE SOLUTIONS"
        subtitle="VINKARO specialises in the development and delivery of prefabricated and modular accommodation solutions for institutional, commercial, and hospitality establishments—alongside heavy-duty basement, foundation, and structural framework coordination."
        breadcrumb="Infrastructure"
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Core Capabilities"
            title="Foundation, Basement & Structural Integration"
            subtitle="VINKARO coordinates specialised engineering, fabrication, and site execution partners to deliver dependable infrastructure."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {INFRASTRUCTURE_CAPABILITIES.map((cap) => {
              const Icon = ICONS[cap.icon] || Layers;
              return (
                <article
                  key={cap.id}
                  className="overflow-hidden rounded-2xl border border-[#123B5D]/12 bg-white shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="relative aspect-[16/9] bg-[#EAF6FD]">
                    <img
                      src={cap.image}
                      alt={cap.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-[#123B5D] shadow-sm">
                      <Icon className="h-5 w-5 text-[#C58A25]" />
                    </div>
                    {cap.isSampleVisual && (
                      <span className="absolute bottom-3 right-3 rounded-md bg-[#123B5D]/80 px-2.5 py-1 text-[10px] font-medium text-white">
                        Illustrative Visual
                      </span>
                    )}
                  </div>
                  <div className="p-6 sm:p-8">
                    <h2 className="font-heading text-2xl font-bold text-[#123B5D]">
                      {cap.title}
                    </h2>
                    <p className="mt-3 text-sm sm:text-base text-[#263746]/85 leading-relaxed">
                      {cap.description}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {cap.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-sm text-[#263746]">
                          <CheckCircle2 className="h-4 w-4 text-[#65BDF0] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <Link
                        href={`/contact?category=${encodeURIComponent(cap.title)}`}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#123B5D] hover:text-[#C58A25] transition-colors"
                      >
                        <span>Discuss Infrastructure Scope</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <SteelFrameworkShowcase compact />
      <CTASection />
    </>
  );
}

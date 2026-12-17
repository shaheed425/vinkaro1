import type { Metadata } from 'next';
import React from 'react';
import { Truck, RefreshCw, ShieldCheck, Wrench, CheckCircle2, type LucideIcon } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import SteelFrameworkShowcase from '../../components/SteelFrameworkShowcase';
import SectionTitle from '../../components/SectionTitle';
import CTASection from '../../components/CTASection';
import { COMPANY } from '../../data/company';

export const metadata: Metadata = {
  title: 'Customised Steel Structural Framework',
  description:
    'Heavy-duty prefabricated modular steel structural framework in customised sizes designed for durability, dismantling, transport, and multi-site reuse.',
  alternates: { canonical: '/steel-structures' },
};

interface BenefitItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

const LIFECYCLE_BENEFITS: BenefitItem[] = [
  {
    title: 'Strong & Durable Construction',
    description:
      'Engineered as a heavy-duty steel structural framework built for demanding site conditions and extended service life with proper maintenance.',
    icon: ShieldCheck,
  },
  {
    title: 'Dismantling & Reassembly Flexibility',
    description:
      'Designed as a prefabricated modular structure that can be cleanly dismantled and reassembled at another location when project needs evolve.',
    icon: Wrench,
  },
  {
    title: 'Easy Transportation',
    description:
      'Customised modular proportions allow practical road transport and straightforward handling at destination sites.',
    icon: Truck,
  },
  {
    title: 'Reusable Long-Term Investment',
    description:
      'Reusable across multiple locations over many years, turning structural expenditure into a relocatable long-term asset.',
    icon: RefreshCw,
  },
];

export default function SteelStructuresPage() {
  return (
    <>
      <PageHeader
        eyebrow="Heavy-Duty Steel Structural Framework"
        title={COMPANY.steelFramework.headline}
        subtitle={COMPANY.steelFramework.supporting}
        breadcrumb="Steel Structures"
      />

      <SteelFrameworkShowcase />

      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="Lifecycle Advantages"
            title="Built for Relocation & Long-Term Value"
            subtitle="Every structural detail is planned to support durability, transportability, and multi-site reuse."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LIFECYCLE_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#123B5D]/12 bg-white p-6 shadow-xs"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF6FD] text-[#123B5D] mb-4">
                    <Icon className="h-5 w-5 text-[#C58A25]" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#123B5D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#263746]/85 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 rounded-2xl bg-[#EAF6FD]/60 border border-[#65BDF0]/30 p-6 sm:p-8">
            <h3 className="font-heading text-xl font-bold text-[#123B5D] mb-4">
              PEB &amp; Prefabricated Structural Integration
            </h3>
            <p className="text-sm sm:text-base text-[#263746]/85 leading-relaxed mb-5">
              Alongside our featured customised steel framework, VINKARO coordinates Pre-Engineered Building (PEB) structural systems and prefabricated unit integration for commercial, hospitality, and institutional applications.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {[
                'PEB structural systems',
                'Prefabricated unit integration',
                'Structural coordination',
                'Modular building solutions',
              ].map((pt) => (
                <div key={pt} className="flex items-center gap-2 text-sm font-medium text-[#123B5D]">
                  <CheckCircle2 className="h-4 w-4 text-[#C58A25] shrink-0" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline="PLANNING A STEEL STRUCTURE OR PEB PROJECT?"
        description="Share your site location and dimensional requirements with our team to explore a customised modular steel framework or PEB integration."
      />
    </>
  );
}

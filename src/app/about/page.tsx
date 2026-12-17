import type { Metadata } from 'next';
import React from 'react';
import { CheckCircle2, Compass, Handshake, Layers, MapPin, Globe2 } from 'lucide-react';
import PageHeader from '../../components/PageHeader';
import SectionTitle from '../../components/SectionTitle';
import CTASection from '../../components/CTASection';
import { COMPANY } from '../../data/company';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about VINKARO Modular Integration LLP — your Planning & Execution Project Partner for modular construction, steel structures, and infrastructure solutions.',
  alternates: { canonical: '/about' },
};

const PARTNER_PILLARS = [
  'Project concepts and planning',
  'Technical expertise alignment',
  'Specialised manufacturers and suppliers',
  'Construction and structural solutions',
  'Materials and integrated partners',
  'Project coordination and execution planning',
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow={COMPANY.legalName}
        title="YOUR TURNKEY PROJECT PARTNER. ONE POINT. COMPLETE SOLUTION."
        subtitle={`${COMPANY.turnkeyLead} ${COMPANY.tagline}`}
        breadcrumb="About Us"
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <SectionTitle
                eyebrow="Company Introduction"
                title="Who We Are & What We Do"
              />
              <p className="mt-5 text-base sm:text-lg text-[#263746] leading-relaxed">
                {COMPANY.positioning}
              </p>
              <p className="mt-4 text-base text-[#263746]/85 leading-relaxed">
                {COMPANY.roleSummary} {COMPANY.extendedSummary}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PARTNER_PILLARS.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-[#EAF6FD]/60 border border-[#65BDF0]/20 p-3.5"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#C58A25] shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-[#123B5D]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-[#123B5D]/10 shadow-lg">
                <img
                  src="/assets/images/about-planning-studio.jpg"
                  alt="VINKARO modular planning studio with architectural blueprints and steel cross-section samples"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute bottom-4 right-4 rounded-lg bg-[#123B5D]/85 px-3 py-1.5 text-xs font-medium text-white">
                  Planning &amp; Integration Studio
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#123B5D] text-white border-y border-[#C58A25]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E8B85A]">
                <span className="h-0.5 w-6 bg-[#E8B85A] rounded-full" />
                VINKARO
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
                YOUR TURNKEY SINGLE-POINT PROJECT PARTNER
              </h2>
              <p className="text-base sm:text-lg font-medium text-[#EAF6FD] leading-relaxed">
                VINKARO creates intelligent, future-ready and adaptable spaces through innovative design, strategic integration, sustainable solutions and trusted execution.
              </p>
              <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed">
                We develop our own design concepts and customised solutions, bringing them to life through collaboration with qualified manufacturers, certified OEM partners and specialised fabricators. By integrating creative design, manufacturing expertise, technical capabilities and project coordination, VINKARO delivers functional, aesthetic and future-ready modular solutions.
              </p>
              <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed">
                As a Turnkey Single-Point Project Partner, VINKARO provides a coordinated approach from concept and design to manufacturing, integration and project delivery.
              </p>
              <p className="pt-2 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#E8B85A]">
                VINKARO MODULAR INTEGRATION — Built on Trust. Designed for Life.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-white/8 border border-white/15 p-6 sm:p-8 backdrop-blur-xs">
              <h3 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-[#E8B85A]">
                Our Solutions
              </h3>
              <ul className="mt-5 space-y-3">
                {[
                  'Modular Cottages & Farmhouses',
                  'Drive-In Cafés & Modular Cafés',
                  'Eco-Friendly Homestays & Boutique Resorts',
                  'Customised Accommodation Solutions',
                  'Integrated Modular Projects',
                ].map((solution) => (
                  <li
                    key={solution}
                    className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm font-semibold text-white"
                  >
                    <CheckCircle2 className="h-4.5 w-4.5 text-[#E8B85A] shrink-0" />
                    <span>{solution}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#EAF6FD]/45 border-y border-[#65BDF0]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="Our Role"
            title="A Planning & Integration Partner"
            subtitle="We help landowners, hospitality operators, businesses, and project owners move from initial concept to well-planned execution."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl bg-white border border-[#123B5D]/10 p-7 shadow-xs">
              <Compass className="h-8 w-8 text-[#C58A25] mb-4" />
              <h3 className="font-heading text-xl font-bold text-[#123B5D]">
                Concept &amp; Feasibility
              </h3>
              <p className="mt-2.5 text-sm text-[#263746]/85 leading-relaxed">
                Evaluating land conditions, spatial requirements, and modular system suitability before execution begins.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#123B5D]/10 p-7 shadow-xs">
              <Handshake className="h-8 w-8 text-[#C58A25] mb-4" />
              <h3 className="font-heading text-xl font-bold text-[#123B5D]">
                OEM &amp; Certified Partners
              </h3>
              <p className="mt-2.5 text-sm text-[#263746]/85 leading-relaxed">
                Collaborating with qualified and certified manufacturers, OEM partners, and specialised fabricators to deliver customised turnkey solutions from concept to completion.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#123B5D]/10 p-7 shadow-xs">
              <Layers className="h-8 w-8 text-[#C58A25] mb-4" />
              <h3 className="font-heading text-xl font-bold text-[#123B5D]">
                Infrastructure &amp; Modular Integration
              </h3>
              <p className="mt-2.5 text-sm text-[#263746]/85 leading-relaxed">
                Coordinating basement/foundation works with heavy-duty steel frameworks, PEB systems, and modular units.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 rounded-2xl bg-[#123B5D] text-white p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#65BDF0]">
                  Our Commitment
                </span>
                <h2 className="mt-3 font-heading text-3xl font-extrabold text-white">
                  {COMPANY.tagline}
                </h2>
                <p className="mt-4 text-base text-slate-300 leading-relaxed">
                  {COMPANY.commitment}
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-white/15 text-sm text-[#65BDF0] font-semibold">
                {COMPANY.legalName} — Cochin, Kerala
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl bg-[#EAF6FD]/60 border border-[#65BDF0]/25 p-6">
                <div className="flex items-center gap-2.5 text-[#123B5D] font-heading font-bold text-lg">
                  <MapPin className="h-5 w-5 text-[#C58A25]" />
                  <span>{COMPANY.operatingFocus.privateCommercial.title}</span>
                </div>
                <p className="mt-2 text-sm text-[#263746]/85">
                  Serving {COMPANY.operatingFocus.privateCommercial.regions.join(', ')}.
                </p>
              </div>

              <div className="rounded-2xl bg-[#EAF6FD]/60 border border-[#65BDF0]/25 p-6">
                <div className="flex items-center gap-2.5 text-[#123B5D] font-heading font-bold text-lg">
                  <Globe2 className="h-5 w-5 text-[#C58A25]" />
                  <span>{COMPANY.operatingFocus.centralGovernment.title}</span>
                </div>
                <p className="mt-2 text-sm text-[#263746]/85">
                  {COMPANY.operatingFocus.centralGovernment.regions.join(', ')}.
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl bg-[#04240E] p-1.5 ring-1 ring-[#C58A25]/40 shadow-md max-w-[260px] mx-auto lg:mx-0">
                <img
                  src="/assets/images/vinkaro-safety-poster.jpg"
                  alt="VINKARO Human Life First — Safety Is Never Temporary — 5 Years Warranty"
                  loading="lazy"
                  className="w-full h-auto rounded-xl object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

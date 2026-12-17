'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Layers,
  Shield,
  Grid,
  Building2,
  Handshake,
  Boxes,
  ShieldCheck,
  Move,
  TrendingUp,
  MapPin,
  Globe2,
  Phone,
  Mail,
  Compass,
  type LucideIcon,
} from 'lucide-react';
import Hero from '../components/Hero';
import TurnkeySpotlight from '../components/TurnkeySpotlight';
import ServiceImageSlider from '../components/ServiceImageSlider';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import SteelFrameworkShowcase from '../components/SteelFrameworkShowcase';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import CTASection from '../components/CTASection';
import ContactForm from '../components/ContactForm';
import { COMPANY } from '../data/company';
import { CORE_SERVICES, INFRASTRUCTURE_CAPABILITIES } from '../data/services';
import { PORTFOLIO_ITEMS, type PortfolioItem } from '../data/projects';

const INFRA_ICONS: Record<string, LucideIcon> = {
  Shield,
  Layers,
  Grid,
  Building2,
};

const WHY_ICONS: Record<string, LucideIcon> = {
  Layers,
  Handshake,
  Boxes,
  ShieldCheck,
  Move,
  TrendingUp,
  Compass,
};

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  return (
    <>
      {/* SECTION 01 – HERO */}
      <Hero />

      {/* SECTION 02 – COMPANY INTRODUCTION */}
      <section className="py-20 sm:py-24 bg-white overflow-x-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-3xl border border-[#123B5D]/10 shadow-lg aspect-[4/3] w-full bg-[#EAF6FD]">
                <ServiceImageSlider
                  images={[
                    '/assets/images/sample-modular-cottage.jpg',
                    '/assets/images/intro-slide-2.jpg',
                    '/assets/images/intro-slide-3.jpg',
                    '/assets/images/intro-slide-4.jpg',
                    '/assets/images/intro-slide-5.jpg',
                  ]}
                  alt="Modular architectural integration concepts"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 72 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <SectionTitle
                eyebrow={COMPANY.legalName}
                title={COMPANY.subHeadline}
              />
              <motion.p
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 text-base sm:text-lg font-semibold text-[#123B5D] leading-relaxed"
              >
                {COMPANY.designIntro}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="mt-3 text-base text-[#263746]/85 leading-relaxed"
              >
                {COMPANY.turnkeyLead} {COMPANY.roleSummary} {COMPANY.extendedSummary}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, x: 48 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <TurnkeySpotlight />
              </motion.div>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#123B5D] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1A4E7A] transition-colors"
                >
                  <span>About VINKARO</span>
                  <ArrowRight className="h-4 w-4 text-[#65BDF0]" />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* OEM & CUSTOM MANUFACTURING — Concise Main Points */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45 }}
            className="mt-14 rounded-3xl bg-[#123B5D] text-white p-7 sm:p-10 shadow-lg border border-[#C58A25]/30"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#E8B85A]">
                  <span className="h-0.5 w-6 bg-[#E8B85A] rounded-full" />
                  VINKARO – Your Turnkey Project Partner
                </span>
                <h3 className="mt-3 font-heading text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  One Point. Qualified Manufacturing Partners. Complete Solutions.
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  VINKARO works in collaboration with qualified and certified manufacturers, OEM partners and specialised fabricators—integrating manufacturing expertise, technical capabilities and project coordination from concept to completion.
                </p>
                <div className="mt-6">
                  <Link
                    href="/contact?category=PEB+%26+Prefabricated+Integration"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#65BDF0] px-5 py-3 text-sm font-bold text-[#123B5D] hover:bg-[#4FAEE6] transition-colors"
                  >
                    <span>Enquire for OEM / Custom Builds</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  'Qualified OEM & Manufacturing Partners',
                  'Product Design & Technical Specifications',
                  'Material Selection & Quality Alignment',
                  'Concept-to-Completion Production Coordination',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 rounded-2xl bg-white/8 border border-white/12 p-4"
                  >
                    <ShieldCheck className="h-5 w-5 text-[#E8B85A] shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-white leading-snug">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 03 – MAIN INFRASTRUCTURE CAPABILITIES */}
      <section className="py-20 sm:py-24 bg-[#EAF6FD]/45 border-y border-[#65BDF0]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionTitle
              eyebrow="Infrastructure Focus"
              title="INTEGRATED INFRASTRUCTURE SOLUTIONS"
              subtitle="Disciplined coordination for heavy-duty foundations, basement works, structural steel frameworks, and prefabricated infrastructure."
            />
            <Link
              href="/infrastructure"
              className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl bg-white border border-[#123B5D]/15 px-5 py-3 text-sm font-semibold text-[#123B5D] shadow-xs hover:border-[#65BDF0] hover:bg-[#EAF6FD] transition-all"
            >
              <span>Explore Infrastructure</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {INFRASTRUCTURE_CAPABILITIES.map((cap, idx) => {
              const Icon = INFRA_ICONS[cap.icon] || Layers;
              return (
                <motion.article
                  key={cap.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group overflow-hidden rounded-2xl bg-white border border-[#123B5D]/10 shadow-sm transition-all duration-300 hover:shadow-[0_18px_40px_-12px_rgba(18,59,93,0.14)] hover:border-[#65BDF0]/60"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EAF6FD]">
                    <img
                      src={cap.image}
                      alt={cap.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#123B5D]/50 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-[#123B5D] shadow-sm border border-[#65BDF0]/30">
                      <Icon className="h-5 w-5 text-[#C58A25]" />
                    </div>
                  </div>
                  <div className="p-6 sm:p-7">
                    <h3 className="font-heading text-xl font-bold text-[#123B5D]">
                      {cap.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#263746]/85 leading-relaxed">
                      {cap.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {cap.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-[#EAF6FD] px-3 py-1 text-xs font-medium text-[#123B5D]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 04 – OUR CORE SERVICES */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionTitle
              eyebrow="Modular & Prefabricated Solutions"
              title="SMARTER SOLUTIONS. BUILT AROUND YOUR VISION."
              subtitle="Comprehensive modular planning and partner coordination across residential, commercial, hospitality, and tourism sectors."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl bg-[#65BDF0] px-5 py-3 text-sm font-bold text-[#123B5D] shadow-xs hover:bg-[#4FAEE6] transition-colors"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_SERVICES.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 – FEATURED STEEL STRUCTURE */}
      <SteelFrameworkShowcase />

      {/* SECTION 06 – WHY CHOOSE VINKARO? */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="Our Advantage"
            title="WHY PROJECT OWNERS CHOOSE VINKARO"
            subtitle="We bridge the gap between initial project ideas and reliable technical execution through structured partner integration."
          />

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {COMPANY.whyChoose.map((item, idx) => {
                const Icon = WHY_ICONS[item.icon] || ShieldCheck;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="rounded-2xl bg-white border border-[#123B5D]/10 p-6 sm:p-7 shadow-xs hover:border-[#65BDF0]/50 hover:shadow-md transition-all"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF6FD] text-[#123B5D] mb-5">
                      <Icon className="h-6 w-6 text-[#C58A25]" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#123B5D]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#263746]/85">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-4 flex justify-center"
            >
              <div className="overflow-hidden rounded-3xl bg-[#04240E] p-2 ring-1 ring-[#C58A25]/40 shadow-[0_20px_50px_-15px_rgba(4,36,14,0.35)] max-w-sm w-full">
                <img
                  src="/assets/images/vinkaro-safety-poster.jpg"
                  alt="VINKARO Human Life First — Safety Is Never Temporary — 5 Years Warranty"
                  loading="lazy"
                  className="w-full h-auto rounded-2xl object-contain"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 07 – OUR PROJECT APPROACH */}
      <section className="py-20 sm:py-24 bg-[#123B5D] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-0.5 w-6 bg-[#C58A25] rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#65BDF0]">
                Our Methodology
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              FROM INITIAL IDEA TO PROJECT EXECUTION.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300">
              A clear five-step integration framework that keeps feasibility, design, sourcing, and site delivery aligned.
            </p>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left' }}
              className="hidden xl:block absolute top-9 left-8 right-8 h-0.5 bg-gradient-to-r from-[#65BDF0] via-[#C58A25] to-[#65BDF0]/40 pointer-events-none"
            />

            {COMPANY.processSteps.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group relative rounded-2xl bg-white/6 border border-white/12 p-6 backdrop-blur-xs hover:bg-white/12 hover:-translate-y-1 hover:border-[#65BDF0]/40 transition-all duration-300"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#65BDF0] font-heading text-base font-extrabold text-[#123B5D] shadow-sm mb-5 transition-transform duration-300 group-hover:scale-110">
                  {step.step}
                </div>
                <h3 className="font-heading text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08 – PROJECT PORTFOLIO */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionTitle
              eyebrow="Capability Showcase"
              title="IDEAS INTO STRUCTURES. PLANS INTO REALITY."
              subtitle="Illustrative project concepts across infrastructure, steel frameworks, modular buildings, and hospitality. Client-approved project photography will replace sample visuals as projects are published."
            />
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl border border-[#123B5D]/20 px-5 py-3 text-sm font-semibold text-[#123B5D] hover:bg-[#EAF6FD] transition-colors"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PORTFOLIO_ITEMS.map((item, idx) => (
              <ProjectCard
                key={item.id}
                item={item}
                index={idx}
                onSelect={setSelectedProject}
              />
            ))}
          </div>

          {/* Official VINKARO Showcase Video */}
          <div className="mt-14 rounded-3xl bg-[#EAF6FD]/60 ring-1 ring-[#65BDF0]/30 p-5 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C58A25]">
                  <span className="h-0.5 w-6 bg-[#C58A25] rounded-full" />
                  Official Showcase
                </span>
                <h3 className="mt-3 font-heading text-2xl sm:text-3xl font-extrabold text-[#123B5D]">
                  VINKARO Modular &amp; Structural Walkthrough
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#263746]/85 leading-relaxed">
                  Watch our showcase highlighting VINKARO&apos;s modular structural integration, build quality, and 5-year special warranty commitment.
                </p>
              </div>
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-2xl bg-[#123B5D] ring-1 ring-[#123B5D]/15 shadow-lg">
                  <video
                    src="/assets/videos/vinkaro-showcase.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full aspect-video object-cover"
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 – OPERATING FOCUS */}
      <section className="py-20 sm:py-24 bg-[#EAF6FD]/50 border-t border-[#65BDF0]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="Geographic Reach"
            title="OUR OPERATING FOCUS"
            subtitle="Structured regional coverage for private and commercial developments alongside Pan-India capability for Central Government projects."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="rounded-2xl bg-white border border-[#123B5D]/12 p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF6FD] text-[#123B5D]">
                  <MapPin className="h-5 w-5 text-[#C58A25]" />
                </div>
                <h3 className="font-heading text-xl font-bold text-[#123B5D]">
                  {COMPANY.operatingFocus.privateCommercial.title}
                </h3>
              </div>
              <p className="text-sm text-[#263746]/85 leading-relaxed mb-5">
                {COMPANY.operatingFocus.privateCommercial.description}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {COMPANY.operatingFocus.privateCommercial.regions.map((region) => (
                  <span
                    key={region}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#EAF6FD] border border-[#65BDF0]/30 px-4 py-2 text-sm font-bold text-[#123B5D] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#C58A25]" />
                    <span>{region}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#123B5D] text-white p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#65BDF0]">
                  <Globe2 className="h-5 w-5 text-[#65BDF0]" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white">
                  {COMPANY.operatingFocus.centralGovernment.title}
                </h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-5">
                {COMPANY.operatingFocus.centralGovernment.description}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {COMPANY.operatingFocus.centralGovernment.regions.map((region) => (
                  <span
                    key={region}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#65BDF0] px-4 py-2 text-sm font-bold text-[#123B5D]"
                  >
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#123B5D] opacity-60" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#123B5D]" />
                    </span>
                    <span>{region}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 – OUR COMMITMENT & CALL TO ACTION */}
      <CTASection
        headline="OUR COMMITMENT — BUILT ON TRUST. DESIGNED FOR LIFE."
        description={COMPANY.commitment}
      />

      {/* SECTION 11 – CONTACT SECTION */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <SectionTitle
                eyebrow="Get In Touch"
                title="CONNECT WITH VINKARO"
                subtitle="Reach out to discuss your land, modular concept, steel framework requirement, or infrastructure project."
              />

              <div className="rounded-2xl bg-[#EAF6FD]/60 border border-[#65BDF0]/25 p-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-[#C58A25] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#123B5D]">
                      Office Address
                    </h3>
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
                    <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-[#123B5D]">
                      Phone / WhatsApp
                    </h4>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-sm">
                      <a
                        href={COMPANY.contact.phoneHref}
                        className="font-semibold text-[#123B5D] hover:text-[#C58A25] transition-colors"
                      >
                        {COMPANY.contact.phone}
                      </a>
                      <a
                        href={`https://wa.me/${COMPANY.contact.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-full bg-[#25D366]/15 px-3 py-0.5 text-xs font-bold text-[#128C7E] hover:bg-[#25D366]/25 transition-colors"
                      >
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-[#123B5D]/10">
                  <Mail className="h-5 w-5 text-[#65BDF0] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-[#123B5D]">
                      Email
                    </h4>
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
            </div>

            <div className="lg:col-span-7">
              <Suspense fallback={<div className="h-96 rounded-2xl bg-[#EAF6FD]/40 animate-pulse" />}>
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        item={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

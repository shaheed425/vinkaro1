'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Ruler, Truck, RefreshCw, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { COMPANY } from '../data/company';

interface SteelFrameworkShowcaseProps {
  compact?: boolean;
}

const sampleSteelFramework = '/assets/images/customised-steel-structure.jpg';
const warrantyBadge = '/assets/images/vinkaro-warranty-badge.jpg';

export default function SteelFrameworkShowcase({ compact = false }: SteelFrameworkShowcaseProps) {
  const { steelFramework } = COMPANY;

  return (
    <section className="py-20 sm:py-24 bg-[#EAF6FD]/60 border-y border-[#65BDF0]/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-0.5 w-6 bg-[#C58A25] rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#C58A25]">
                Featured Structural Offering
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#123B5D] leading-tight">
              ENGINEERED FOR STRENGTH. DESIGNED FOR FLEXIBILITY.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#263746]/85">
              <span className="font-semibold text-[#123B5D]">
                {steelFramework.headline}
              </span>{' '}
              — {steelFramework.supporting}
            </p>
          </div>

          <Link
            href="/steel-structures"
            className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl border border-[#123B5D]/20 bg-white px-5 py-3 text-sm font-semibold text-[#123B5D] shadow-sm hover:border-[#65BDF0] hover:bg-[#EAF6FD] transition-all"
          >
            <span>Full Technical Overview</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#123B5D]/12 bg-white shadow-sm">
              <div className="w-full overflow-hidden bg-white">
                <img
                  src={sampleSteelFramework}
                  alt="Customised Steel Structure — Designed and Fabricated to Your Requirement with Bolted Connection, Welded Joint, and Column Base"
                  loading="lazy"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#123B5D] px-5 py-3 text-white text-xs">
                <span className="font-semibold tracking-wide">
                  Customised Steel Structure — Designed &amp; Fabricated to Your Requirement
                </span>
                <span className="text-[#65BDF0]">Heavy-Duty Structural Framework</span>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#123B5D]/12 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Ruler className="h-4 w-4 text-[#C58A25]" />
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#123B5D]">
                    Dimension Reference Diagram
                  </h3>
                </div>
                <span className="text-xs font-medium text-[#263746]/70">
                  Built to Specification
                </span>
              </div>

              <div className="w-full overflow-x-auto">
                <svg
                  viewBox="0 0 640 240"
                  className="w-full h-auto min-w-[440px]"
                  role="img"
                  aria-label="Steel framework dimension diagram: Length, Width, and Height customised to project specifications"
                >
                  <rect x="0" y="0" width="640" height="240" rx="12" fill="#EAF6FD" fillOpacity="0.45" />
                  <polygon
                    points="220,45 530,45 530,145 220,145"
                    fill="none"
                    stroke="#65BDF0"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <line x1="140" y1="85" x2="220" y2="45" stroke="#123B5D" strokeWidth="2.5" />
                  <line x1="450" y1="85" x2="530" y2="45" stroke="#123B5D" strokeWidth="2.5" />
                  <line x1="140" y1="185" x2="220" y2="145" stroke="#65BDF0" strokeWidth="1.5" strokeDasharray="4 4" />
                  <line x1="450" y1="185" x2="530" y2="145" stroke="#123B5D" strokeWidth="2.5" />

                  <rect
                    x="140"
                    y="85"
                    width="310"
                    height="100"
                    fill="#123B5D"
                    fillOpacity="0.06"
                    stroke="#123B5D"
                    strokeWidth="3"
                  />
                  <line x1="217" y1="85" x2="217" y2="185" stroke="#123B5D" strokeWidth="1.75" />
                  <line x1="295" y1="85" x2="295" y2="185" stroke="#123B5D" strokeWidth="1.75" />
                  <line x1="372" y1="85" x2="372" y2="185" stroke="#123B5D" strokeWidth="1.75" />

                  <line x1="140" y1="210" x2="450" y2="210" stroke="#C58A25" strokeWidth="2" />
                  <polygon points="140,210 148,206 148,214" fill="#C58A25" />
                  <polygon points="450,210 442,206 442,214" fill="#C58A25" />
                  <rect x="215" y="198" width="160" height="22" rx="4" fill="#FFFFFF" />
                  <text
                    x="295"
                    y="213"
                    textAnchor="middle"
                    fill="#123B5D"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Length: Customised
                  </text>

                  <line x1="112" y1="85" x2="112" y2="185" stroke="#C58A25" strokeWidth="2" />
                  <polygon points="112,85 108,93 116,93" fill="#C58A25" />
                  <polygon points="112,185 108,177 116,177" fill="#C58A25" />
                  <rect x="12" y="122" width="92" height="28" rx="4" fill="#FFFFFF" />
                  <text
                    x="58"
                    y="134"
                    textAnchor="middle"
                    fill="#123B5D"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Height:
                  </text>
                  <text x="58" y="146" textAnchor="middle" fill="#263746" fontSize="10" fontWeight="600">
                    Customised
                  </text>

                  <line x1="468" y1="194" x2="548" y2="154" stroke="#C58A25" strokeWidth="2" />
                  <polygon points="468,194 477,194 473,187" fill="#C58A25" />
                  <polygon points="548,154 539,154 543,161" fill="#C58A25" />
                  <rect x="515" y="176" width="112" height="28" rx="4" fill="#FFFFFF" />
                  <text
                    x="571"
                    y="188"
                    textAnchor="middle"
                    fill="#123B5D"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Width:
                  </text>
                  <text x="571" y="200" textAnchor="middle" fill="#263746" fontSize="10" fontWeight="600">
                    Customised
                  </text>
                </svg>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-white border border-[#123B5D]/12 p-6 sm:p-8 shadow-sm"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-heading text-xl font-bold text-[#123B5D]">
                    Reference Specifications
                  </h3>
                  <p className="mt-1 text-sm text-[#263746]/80">
                    Heavy-duty prefabricated modular steel framework.
                  </p>
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                  whileHover={{ scale: 1.08 }}
                  className="relative shrink-0 rounded-full p-0.5 bg-gradient-to-tr from-[#C58A25] via-[#F3D08A] to-[#65BDF0] shadow-[0_6px_20px_-4px_rgba(197,138,37,0.45)]"
                >
                  <img
                    src={warrantyBadge}
                    alt="VINKARO 5 Year Special Warranty"
                    className="h-16 w-16 sm:h-20 sm:w-20 rounded-full object-contain bg-white"
                  />
                </motion.div>
              </div>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
                {steelFramework.specs.map((spec, idx) => (
                  <motion.div
                    key={spec.label}
                    initial={{ opacity: 0, y: 14, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{ duration: 0.35, delay: idx * 0.07 }}
                    whileHover={{ y: -3, scale: 1.02 }}
                    className="rounded-xl bg-[#EAF6FD]/70 border border-[#65BDF0]/25 hover:border-[#65BDF0] hover:bg-[#EAF6FD] hover:shadow-sm p-3.5 transition-colors cursor-default"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#263746]/70">
                      {spec.label}
                    </p>
                    <p className="mt-1 font-heading text-lg font-extrabold text-[#123B5D]">
                      {spec.value}
                    </p>
                    <p className="text-xs font-medium text-[#C58A25]">
                      {spec.metric}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-7">
                <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-[#123B5D] mb-3.5">
                  Key Structural Advantages
                </h4>
                <ul className="space-y-2.5">
                  {steelFramework.advantages.map((adv, idx) => (
                    <motion.li
                      key={adv}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-20px' }}
                      transition={{ duration: 0.3, delay: idx * 0.04 }}
                      className="flex items-start gap-2.5 text-sm text-[#263746]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#C58A25] shrink-0 mt-0.5" />
                      <span>{adv}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {!compact && (
                <div className="mt-6 grid grid-cols-3 gap-2 pt-5 border-t border-[#123B5D]/10 text-center">
                  <div className="p-2">
                    <ShieldCheck className="h-5 w-5 text-[#65BDF0] mx-auto mb-1" />
                    <span className="block text-[11px] font-semibold text-[#123B5D]">
                      Durable Build
                    </span>
                  </div>
                  <div className="p-2">
                    <Truck className="h-5 w-5 text-[#65BDF0] mx-auto mb-1" />
                    <span className="block text-[11px] font-semibold text-[#123B5D]">
                      Easy Transport
                    </span>
                  </div>
                  <div className="p-2">
                    <RefreshCw className="h-5 w-5 text-[#65BDF0] mx-auto mb-1" />
                    <span className="block text-[11px] font-semibold text-[#123B5D]">
                      Multi-Site Reuse
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8">
              <Link
                href="/contact?category=Steel+Structural+Framework"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123B5D] px-6 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:bg-[#1A4E7A] hover:shadow-md"
              >
                <span>ENQUIRE ABOUT THIS STRUCTURE</span>
                <ArrowRight className="h-4 w-4 text-[#65BDF0]" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

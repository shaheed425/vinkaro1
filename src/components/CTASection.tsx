'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { motion } from 'framer-motion';

interface CTASectionProps {
  headline?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export default function CTASection({
  headline = "READY TO TURN YOUR LAND INTO LASTING VALUE?",
  description = 'Share your site location and vision with VINKARO. Our team will help you map the right structural, modular, and execution pathway—built on trust and designed for life.',
  primaryLabel = 'Start Your Project',
  primaryTo = '/contact',
  secondaryLabel = 'Talk to Our Team',
  secondaryTo = '/contact',
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#EAF6FD] via-white to-[#65BDF0]/20 py-20 sm:py-24 border-y border-[#65BDF0]/25">
      <div className="bg-arch-grid-light absolute inset-0 pointer-events-none" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-white/90 backdrop-blur-md border border-[#65BDF0]/30 shadow-[0_20px_50px_-12px_rgba(18,59,93,0.12)] px-6 py-12 sm:px-12 sm:py-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF6FD] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#123B5D] mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C58A25] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C58A25]" />
            </span>
            Project Consultation
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#123B5D] leading-tight">
            {headline}
          </h2>
          <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg text-[#263746]/85 leading-relaxed">
            {description}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={primaryTo}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#65BDF0] px-7 py-3.5 text-base font-semibold text-[#123B5D] shadow-sm transition-all duration-200 hover:bg-[#4FAEE6] hover:shadow-md"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href={secondaryTo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#123B5D] px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1A4E7A] hover:shadow-md"
            >
              <PhoneCall className="h-4 w-4 text-[#65BDF0]" />
              <span>{secondaryLabel}</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

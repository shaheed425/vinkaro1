'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumb?: string;
}

export default function PageHeader({ eyebrow, title, subtitle, breadcrumb }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EAF6FD] via-[#EAF6FD]/50 to-white py-14 sm:py-20 border-b border-[#65BDF0]/20">
      <div className="bg-arch-grid absolute inset-0 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs font-medium text-[#263746]/75">
            <Link href="/" className="hover:text-[#123B5D] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#65BDF0]" />
            <span className="font-semibold text-[#123B5D]">{breadcrumb}</span>
          </nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          {eyebrow && (
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-0.5 w-6 bg-[#C58A25] rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#C58A25]">
                {eyebrow}
              </span>
            </div>
          )}
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#123B5D] leading-[1.12]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-base sm:text-lg text-[#263746]/85 leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}

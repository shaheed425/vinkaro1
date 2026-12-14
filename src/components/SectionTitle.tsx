'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}: SectionTitleProps) {
  const centered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`${centered ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 mb-3 ${
            centered ? 'justify-center' : ''
          }`}
        >
          <span className="h-0.5 w-6 bg-[#C58A25] rounded-full" />
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#C58A25]">
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#123B5D] leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#263746]/85 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { CoreService } from '../data/services';
import ServiceImageSlider from './ServiceImageSlider';

interface ServiceCardProps {
  service: CoreService;
  index?: number;
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      style={{
        top: `${88 + index * 12}px`,
        zIndex: index + 1,
      }}
      className="group max-lg:sticky flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-[#123B5D]/8 shadow-[0_8px_30px_rgb(18,59,93,0.04)] max-lg:shadow-[0_-10px_30px_-10px_rgba(18,59,93,0.18)] transition-all duration-300 lg:hover:-translate-y-1 hover:shadow-[0_20px_40px_-12px_rgba(18,59,93,0.12)] hover:ring-[#65BDF0]/50"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAF6FD]">
        {service.images && service.images.length > 1 ? (
          <ServiceImageSlider images={service.images} alt={service.imageAlt} />
        ) : (
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#123B5D]/35 via-transparent to-transparent opacity-50 pointer-events-none" />
        <span className="absolute top-4 left-4 inline-flex items-center justify-center rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-xs font-extrabold tracking-wider text-[#123B5D] shadow-xs">
          {service.number}
        </span>
        {service.isSampleVisual && (
          <span className="absolute bottom-3 right-3 rounded-full bg-[#123B5D]/75 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-medium text-white/95">
            Illustrative
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-heading text-lg sm:text-xl font-bold text-[#123B5D] group-hover:text-[#0F2F4A] transition-colors">
          {service.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#263746]/80">
          {service.shortDescription}
        </p>

        <div className="mt-5 pt-4 border-t border-[#123B5D]/6">
          <Link
            href={`/services#${service.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#123B5D] group-hover:text-[#C58A25] transition-colors"
          >
            <span>Explore Service</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

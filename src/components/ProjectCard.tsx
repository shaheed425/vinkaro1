'use client';

import React from 'react';
import { Expand, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import type { PortfolioItem } from '../data/projects';

interface ProjectCardProps {
  item: PortfolioItem;
  onSelect?: (item: PortfolioItem) => void;
  index?: number;
}

export default function ProjectCard({ item, onSelect, index = 0 }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onClick={() => onSelect?.(item)}
      className="group cursor-pointer flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-[#123B5D]/8 shadow-[0_8px_30px_rgb(18,59,93,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-12px_rgba(18,59,93,0.12)] hover:ring-[#65BDF0]/50"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAF6FD]">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#123B5D]/50 via-transparent to-transparent opacity-60 group-hover:opacity-75 transition-opacity" />

        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-[#123B5D] shadow-xs">
            {item.category}
          </span>
          {item.isSample && (
            <span className="rounded-full bg-[#C58A25]/95 px-2.5 py-1 text-[10px] font-semibold text-white shadow-xs">
              Sample Concept
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect?.(item);
          }}
          aria-label={`View details for ${item.title}`}
          className="absolute bottom-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#123B5D] shadow-sm transition-transform duration-200 group-hover:scale-105 hover:bg-[#65BDF0]"
        >
          <Expand className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#C58A25]">
          {item.type}
        </p>
        <h3 className="mt-1.5 font-heading text-lg font-bold text-[#123B5D] leading-snug">
          {item.title}
        </h3>
        <p className="mt-2 text-sm text-[#263746]/80 leading-relaxed flex-1">
          {item.summary}
        </p>
        {item.scope && (
          <ul className="mt-4 pt-3.5 border-t border-[#123B5D]/6 space-y-1.5">
            {item.scope.slice(0, 2).map((line) => (
              <li key={line} className="flex items-start gap-2 text-xs text-[#263746]/80">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#65BDF0] shrink-0 mt-0.5" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.article>
  );
}

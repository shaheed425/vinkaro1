'use client';

import React, { useEffect } from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { PortfolioItem } from '../data/projects';

interface ProjectModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export default function ProjectModal({ item, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#123B5D]/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-[#123B5D]/15"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#123B5D] shadow-md hover:bg-[#EAF6FD] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAF6FD]">
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="rounded-md bg-[#EAF6FD] px-2.5 py-1 text-xs font-semibold text-[#123B5D]">
              {item.category}
            </span>
            {item.isSample && (
              <span className="rounded-md bg-[#C58A25]/15 border border-[#C58A25]/30 px-2.5 py-1 text-xs font-semibold text-[#C58A25]">
                Illustrative Concept (Sample Visual)
              </span>
            )}
          </div>

          <h3 className="font-heading text-2xl font-bold text-[#123B5D]">
            {item.title}
          </h3>
          <p className="mt-2.5 text-sm sm:text-base text-[#263746]/85 leading-relaxed">
            {item.summary}
          </p>

          {item.scope && (
            <div className="mt-5 rounded-xl bg-[#EAF6FD]/60 p-4 border border-[#65BDF0]/20">
              <p className="text-xs font-bold uppercase tracking-wider text-[#123B5D] mb-2.5">
                Coordination Scope
              </p>
              <ul className="space-y-2">
                {item.scope.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-[#263746]">
                    <CheckCircle2 className="h-4 w-4 text-[#C58A25] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#123B5D]/20 px-5 py-2.5 text-sm font-semibold text-[#123B5D] hover:bg-[#EAF6FD]/50 transition-colors"
            >
              Close
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#65BDF0] px-5 py-2.5 text-sm font-bold text-[#123B5D] hover:bg-[#4FAEE6] transition-colors"
            >
              <span>Discuss a Similar Project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

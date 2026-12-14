'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Handshake, ShieldCheck, Layers } from 'lucide-react';

const SPOTLIGHT_ITEMS = [
  {
    id: 'concept',
    label: 'Concept & Planning',
    title: 'Land Feasibility to Spatial Design',
    detail: 'Structured site evaluation, modular layouts, and clear execution roadmaps before a single beam is fabricated.',
    icon: Compass,
  },
  {
    id: 'manufacturers',
    label: 'OEM Integration',
    title: 'Specialised Manufacturing Partners',
    detail: 'Connecting your project with vetted steel fabricators, modular builders, and certified material suppliers.',
    icon: Handshake,
  },
  {
    id: 'quality',
    label: 'Safety & Durability',
    title: 'Human Life First Standards',
    detail: 'Every structure is coordinated around safety, structural integrity, and long-term operational reliability.',
    icon: ShieldCheck,
  },
  {
    id: 'delivery',
    label: 'Turnkey Delivery',
    title: 'One Point. Complete Solution.',
    detail: 'Seamless alignment between concrete foundations, prefabricated modules, and final site handover.',
    icon: Layers,
  },
];

export default function TurnkeySpotlight() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SPOTLIGHT_ITEMS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [paused]);

  const active = SPOTLIGHT_ITEMS[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <div
      className="mt-7 rounded-2xl bg-gradient-to-br from-[#EAF6FD] via-white to-[#EAF6FD]/70 border border-[#65BDF0]/40 p-5 shadow-[0_10px_30px_-10px_rgba(18,59,93,0.10)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Top Pill Tabs with Live Pulsing Indicator */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#123B5D]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C58A25] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C58A25]" />
          </span>
          <span>Live Project Flow</span>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 w-full sm:w-auto">
          {SPOTLIGHT_ITEMS.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${item.label}`}
                className={`px-3 py-1.5 sm:px-2.5 sm:py-1 rounded-xl sm:rounded-full text-[11px] font-semibold whitespace-nowrap text-center transition-all duration-300 ${
                  isCurrent
                    ? 'bg-[#123B5D] text-white shadow-xs'
                    : 'bg-white/80 text-[#263746]/75 hover:bg-[#EAF6FD] hover:text-[#123B5D]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Rotating Content Card */}
      <div className="relative min-h-[82px] overflow-hidden rounded-xl bg-white/90 border border-[#123B5D]/8 p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-start gap-3.5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF6FD] text-[#123B5D] ring-1 ring-[#65BDF0]/30">
              <ActiveIcon className="h-5 w-5 text-[#C58A25]" />
            </div>
            <div>
              <h3 className="font-heading text-sm sm:text-base font-bold text-[#123B5D]">
                {active.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#263746]/85 leading-relaxed">
                {active.detail}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Smooth Auto-Progress Bar */}
        <motion.div
          key={`bar-${active.id}-${paused ? 'paused' : 'run'}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: paused ? 0 : 1 }}
          transition={{ duration: 3.2, ease: 'linear' }}
          style={{ transformOrigin: 'left' }}
          className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#65BDF0] via-[#C58A25] to-[#123B5D]"
        />
      </div>
    </div>
  );
}

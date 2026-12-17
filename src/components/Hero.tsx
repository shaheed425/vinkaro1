import React from 'react';
import Link from 'next/link';
import {
  HardHat,
  Grid3x3,
  Cuboid,
  Warehouse,
  Home,
  Coffee,
  BedDouble,
  Trees,
  Tent,
  type LucideIcon,
} from 'lucide-react';

interface HeroServiceItem {
  label: string;
  icon: LucideIcon;
  href: string;
}

const HERO_SERVICES: HeroServiceItem[] = [
  { label: 'Defence & Institutional', icon: HardHat, href: '/infrastructure' },
  { label: 'Basement & Foundation Works', icon: Grid3x3, href: '/infrastructure' },
  { label: 'Heavy-Duty Steel Framework (Customised)', icon: Cuboid, href: '/steel-structures' },
  { label: 'PEB & Prefabricated Infrastructure', icon: Warehouse, href: '/steel-structures' },
  { label: 'Modular Cottages & Farmhouses', icon: Home, href: '/services#modular-cottages' },
  { label: 'Modular Cafés & Drive-in Cafés', icon: Coffee, href: '/services#modular-cafes' },
  { label: 'Homestays & Boutique Cottages', icon: BedDouble, href: '/services#homestays' },
  { label: 'Eco Resorts & Tourism Villas', icon: Trees, href: '/services#eco-resorts' },
  { label: 'Glamping & Weekend Retreats', icon: Tent, href: '/services#glamping' },
];

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#062229] text-white flex flex-col"
      aria-label="VINKARO Modular Integration LLP — Modular Spaces for Every Need"
    >
      {/* Main Three-Panel Diagonal Visual Area */}
      <div className="relative w-full h-[400px] sm:h-[430px] md:h-[380px] lg:h-[500px] xl:h-[540px] flex flex-col justify-between overflow-hidden">
        {/* Desktop & Tablet (>= 768px): 3 Horizontal Diagonal Panels via CSS clip-path */}
        <div className="hidden md:block absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 w-[39%]"
            style={{ clipPath: 'polygon(0 0, 100% 0, 64.1% 100%, 0 100%)' }}
          >
            <img
              src="/assets/images/hero/hero-left-army-foundation.jpg"
              alt="Infrastructure and reinforced concrete basement construction"
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              className="h-full w-full object-cover object-center contrast-[1.04] saturate-[1.05] brightness-[1.02]"
            />
          </div>

          <div
            className="absolute inset-y-0 left-[25%] w-[49%]"
            style={{ clipPath: 'polygon(28.57% 0, 100% 0, 71.43% 100%, 0 100%)' }}
          >
            <img
              src="/assets/images/hero/hero-center-modular-2story.jpg"
              alt="Two-story modular steel and cedar timber glass structure"
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              className="h-full w-full object-cover object-center contrast-[1.04] saturate-[1.05] brightness-[1.02]"
            />
          </div>

          <div
            className="absolute inset-y-0 left-[60%] w-[40%]"
            style={{ clipPath: 'polygon(35% 0, 100% 0, 100% 100%, 0 100%)' }}
          >
            <img
              src="/assets/images/hero/hero-right-aframe-villa.jpg"
              alt="Luxury A-frame modular cottage and tropical eco-resort villa"
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              className="h-full w-full object-cover object-center contrast-[1.04] saturate-[1.05] brightness-[1.02]"
            />
          </div>

          <svg
            className="absolute inset-0 h-full w-full pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line x1="39" y1="0" x2="25" y2="100" stroke="#FFFFFF" strokeWidth="0.28" strokeOpacity="0.96" />
            <line x1="74" y1="0" x2="60" y2="100" stroke="#FFFFFF" strokeWidth="0.28" strokeOpacity="0.96" />
          </svg>
        </div>

        {/* Mobile (<= 767px): 3 Stacked Diagonal Bands */}
        <div className="md:hidden absolute inset-0 overflow-hidden bg-white">
          <div
            className="absolute inset-x-0 top-0 h-[38%]"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 82%, 0 100%)' }}
          >
            <img
              src="/assets/images/hero/hero-left-army-foundation.jpg"
              alt="Infrastructure and foundation works"
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div
            className="absolute inset-x-0 top-[31%] h-[39%]"
            style={{ clipPath: 'polygon(0 18%, 100% 0, 100% 82%, 0 100%)' }}
          >
            <img
              src="/assets/images/hero/hero-center-modular-2story.jpg"
              alt="Two-story modular steel structure"
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div
            className="absolute inset-x-0 bottom-0 h-[38%]"
            style={{ clipPath: 'polygon(0 18%, 100% 0, 100% 100%, 0 100%)' }}
          >
            <img
              src="/assets/images/hero/hero-right-aframe-villa.jpg"
              alt="Luxury A-frame modular cottage"
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-[#062229]/90 via-[#062229]/15 via-38% to-transparent pointer-events-none" />

        {/* Top Caption */}
        <div className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-5 md:pt-8 flex justify-center md:justify-end">
          <div className="inline-block rounded-xl border border-[#E8B85A]/45 bg-[#04241E]/80 px-4 py-2.5 text-center md:text-right backdrop-blur-md shadow-[0_8px_24px_rgba(4,36,30,0.45)]">
            <p className="font-[family-name:var(--font-poppins)] text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.2em] text-white leading-relaxed">
              PREFAB MODULAR STRUCTURES &amp;
              <br />
              STEEL INTEGRATION
            </p>
            <div className="mt-2 mx-auto md:ml-auto md:mr-0 h-[2.5px] w-14 bg-[#E8B85A]" />
          </div>
        </div>

        {/* Bottom Headline */}
        <div className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-5 md:pb-7 mt-auto text-center md:text-left">
          <h1 className="font-[family-name:var(--font-poppins)] font-extrabold tracking-tight text-[1.95rem] sm:text-4xl lg:text-[48px] xl:text-[54px] leading-[1.05] drop-shadow-[0_4px_18px_rgba(6,34,41,0.9)]">
            <span className="block not-italic text-white">Modular Spaces</span>
            <span className="block italic text-[#E8B85A]">for Every Need</span>
          </h1>
        </div>
      </div>

      {/* Bottom 9-Service Floating Gold-Bordered Capsule Bar */}
      <div className="relative z-10 w-full bg-white py-3 sm:py-4 px-3 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1444px] overflow-hidden rounded-2xl sm:rounded-[20px] border-2 border-[#E8B85A] bg-gradient-to-r from-[#04241E] via-[#063226] to-[#04241E] shadow-[0_12px_32px_-8px_rgba(4,36,30,0.45)]">
          {/* Desktop (>= 1280px) */}
          <div className="hidden xl:flex items-stretch">
            <div
              className="relative shrink-0 flex flex-col justify-center px-7 py-4 bg-gradient-to-br from-[#06382C] to-[#04201A] border-r-2 border-[#E8B85A] pr-9"
              style={{ clipPath: 'polygon(0 0, 100% 0, 88% 100%, 0 100%)' }}
            >
              <span className="font-[family-name:var(--font-poppins)] text-base font-bold leading-tight text-white">
                Our
                <br />
                Services
              </span>
              <span className="mt-2 h-[2.5px] w-9 rounded-full bg-[#E8B85A]" />
            </div>

            <div className="flex-1 grid grid-cols-9 items-stretch py-2 pr-2">
              {HERO_SERVICES.map(({ label, icon: Icon, href }, idx) => (
                <Link
                  key={label}
                  href={href}
                  className={`group flex flex-col items-center justify-center text-center gap-2 px-2 py-2 hover:bg-white/8 transition-colors ${idx < HERO_SERVICES.length - 1 ? 'border-r border-white/18' : ''
                    }`}
                >
                  <Icon
                    className="h-7 w-7 text-[#E8B85A] group-hover:text-[#65BDF0] transition-colors shrink-0"
                    strokeWidth={1.6}
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[12px] font-medium text-white leading-tight">
                    {label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Tablet (768px – 1279px) */}
          <div className="hidden md:block xl:hidden px-4 py-4">
            <div className="flex items-center gap-3 pb-3 mb-3 border-b border-[#E8B85A]/30">
              <span className="font-[family-name:var(--font-poppins)] text-sm font-bold text-white">
                Our Services
              </span>
              <span className="h-[2px] w-8 rounded-full bg-[#E8B85A]" />
            </div>
            <div className="grid grid-cols-5 border-b border-white/15 pb-3">
              {HERO_SERVICES.slice(0, 5).map(({ label, icon: Icon, href }, idx) => (
                <Link
                  key={label}
                  href={href}
                  className={`group flex flex-col items-center justify-center text-center gap-2 px-2 py-2 hover:bg-white/8 transition-colors ${idx < 4 ? 'border-r border-white/15' : ''
                    }`}
                >
                  <Icon
                    className="h-7 w-7 text-[#E8B85A] group-hover:text-[#65BDF0] transition-colors shrink-0"
                    strokeWidth={1.6}
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[11.5px] font-medium text-white leading-snug">
                    {label}
                  </span>
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-4 pt-3">
              {HERO_SERVICES.slice(5).map(({ label, icon: Icon, href }, idx) => (
                <Link
                  key={label}
                  href={href}
                  className={`group flex flex-col items-center justify-center text-center gap-2 px-2 py-2 hover:bg-white/8 transition-colors ${idx < 3 ? 'border-r border-white/15' : ''
                    }`}
                >
                  <Icon
                    className="h-7 w-7 text-[#E8B85A] group-hover:text-[#65BDF0] transition-colors shrink-0"
                    strokeWidth={1.6}
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[11.5px] font-medium text-white leading-snug">
                    {label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile (<= 767px) */}
          <div className="md:hidden p-3">
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#E8B85A]/30 px-1">
              <span className="font-[family-name:var(--font-poppins)] text-sm font-bold text-white">
                Our Services
              </span>
              <span className="h-[2px] w-10 rounded-full bg-[#E8B85A]" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {HERO_SERVICES.map(({ label, icon: Icon, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="flex flex-col items-center justify-center text-center gap-1.5 rounded-xl bg-white/5 border border-white/10 px-2 py-2.5 hover:bg-white/12 transition-colors"
                >
                  <Icon className="h-6 w-6 text-[#E8B85A] shrink-0" strokeWidth={1.6} />
                  <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-medium text-white/95 leading-tight">
                    {label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

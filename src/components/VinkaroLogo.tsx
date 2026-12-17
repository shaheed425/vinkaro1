import React from 'react';

interface VinkaroLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Official VINKARO Logo with crisp HTML tagline for maximum legibility
 */
export default function VinkaroLogo({ variant = 'dark', className = '' }: VinkaroLogoProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 sm:gap-2.5 select-none ${
        variant === 'light' ? 'py-1' : ''
      } ${className}`}
    >
      <img
        src="/assets/logo/vinkaro-mark.png"
        alt="VINKARO Emblem"
        loading="eager"
        decoding="async"
        className="h-10 sm:h-12 w-auto object-contain shrink-0"
      />
      <div className="flex flex-col items-stretch justify-center">
        <img
          src="/assets/logo/vinkaro-wordmark.png"
          alt="VINKARO Modular Integration LLP"
          loading="eager"
          decoding="async"
          className="h-7 sm:h-8.5 w-auto object-contain object-left"
        />
        <div className="mt-0.5 flex items-center gap-1.5">
          <span className="h-[1.5px] flex-1 rounded-full bg-gradient-to-r from-transparent via-[#E8B85A]/75 to-[#E8B85A]" />
          <span className="font-[family-name:var(--font-poppins)] italic text-[9px] sm:text-[10.5px] font-medium tracking-[0.03em] text-[#F2C94C] whitespace-nowrap leading-none">
            Built on Trust, Designed for Life.
          </span>
          <span className="h-[1.5px] flex-1 rounded-full bg-gradient-to-l from-transparent via-[#E8B85A]/75 to-[#E8B85A]" />
        </div>
      </div>
    </div>
  );
}

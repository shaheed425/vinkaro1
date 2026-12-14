import React from 'react';

interface VinkaroLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Official VINKARO Logo (Lossless PNG)
 */
export default function VinkaroLogo({ variant = 'dark', className = '' }: VinkaroLogoProps) {
  const isLight = variant === 'light';

  return (
    <div
      className={`inline-flex items-center select-none ${
        isLight ? 'rounded-xl bg-white px-3.5 py-2 shadow-sm' : ''
      } ${className}`}
    >
      <img
        src="/assets/logo/vinkaro-logo.png"
        alt="VINKARO Logo — Built on Trust. Designed for Life."
        loading="eager"
        decoding="async"
        className="h-11 sm:h-13 w-auto object-contain"
        style={{ imageRendering: 'auto' }}
      />
    </div>
  );
}

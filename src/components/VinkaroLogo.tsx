import React from 'react';

interface VinkaroLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Official VINKARO Logo (Transparent Lossless PNG)
 */
export default function VinkaroLogo({ variant = 'dark', className = '' }: VinkaroLogoProps) {
  return (
    <div
      className={`inline-flex items-center select-none ${
        variant === 'light' ? 'py-1' : ''
      } ${className}`}
    >
      <img
        src="/assets/logo/vinkaro-logo.png"
        alt="VINKARO Modular Integration LLP — Built on Trust, Designed for Life."
        loading="eager"
        decoding="async"
        className="h-11 sm:h-13 w-auto object-contain"
        style={{ imageRendering: 'auto' }}
      />
    </div>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import VinkaroLogo from './VinkaroLogo';

interface NavItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Infrastructure', href: '/infrastructure' },
  { label: 'Steel Structures', href: '/steel-structures' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const pathname = usePathname();
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-xl shadow-[0_4px_24px_-8px_rgba(18,59,93,0.08)] border-b border-[#123B5D]/8'
          : 'bg-white/75 backdrop-blur-md border-b border-[#123B5D]/5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-18 sm:h-20">
        <Link href="/" aria-label="VINKARO Modular Integration LLP Home" className="shrink-0">
          <VinkaroLogo variant="dark" />
        </Link>

        <nav
          className="hidden lg:flex items-center gap-1 rounded-full bg-[#EAF6FD]/60 p-1 ring-1 ring-[#123B5D]/6"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3.5 py-1.5 text-[13px] font-medium rounded-full transition-all duration-200 ${
                isActive(item.href)
                  ? 'bg-white text-[#123B5D] font-semibold shadow-xs'
                  : 'text-[#263746]/85 hover:text-[#123B5D]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#123B5D] px-5 py-2.5 text-[13px] font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#1A4E7A] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#65BDF0] focus:ring-offset-2"
          >
            <span>Discuss Your Project</span>
            <ArrowUpRight className="h-4 w-4 text-[#65BDF0]" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
          className="lg:hidden inline-flex items-center justify-center rounded-xl p-2.5 text-[#123B5D] hover:bg-[#EAF6FD] transition-colors focus:outline-none focus:ring-2 focus:ring-[#65BDF0]"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#123B5D]/8 bg-white/95 backdrop-blur-xl px-4 pb-6 pt-3 shadow-xl">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpenPath(null)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? 'bg-[#EAF6FD] text-[#123B5D] font-semibold'
                    : 'text-[#263746] hover:bg-[#EAF6FD]/60 hover:text-[#123B5D]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-[#123B5D]/8">
            <Link
              href="/contact"
              onClick={() => setOpenPath(null)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#123B5D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1A4E7A] transition-colors"
            >
              <span>Let&apos;s Discuss Your Project</span>
              <ArrowUpRight className="h-4 w-4 text-[#65BDF0]" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

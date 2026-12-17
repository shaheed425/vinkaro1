import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';
import VinkaroLogo from './VinkaroLogo';
import { COMPANY } from '../data/company';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Infrastructure', href: '/infrastructure' },
  { label: 'Steel Structures', href: '/steel-structures' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

const CORE_SERVICES = [
  { label: 'Tiny Houses & Permanent Living', href: '/services#tiny-houses' },
  { label: 'Prefabricated Cottages & Farmhouses', href: '/services#modular-cottages' },
  { label: 'Tourism & Hospitality Developments', href: '/services#tourism-hospitality' },
  { label: 'Modular Cafés & Commercial Spaces', href: '/services#modular-cafes' },
  { label: 'Arched Modular Cottages', href: '/services#arched-modular-cottages' },
  { label: 'Institutional & Camp Accommodation', href: '/services#institutional-camp' },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#123B5D] text-white">
      <div className="h-1 w-full bg-gradient-to-r from-[#65BDF0] via-[#C58A25] to-[#65BDF0]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-9 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-6 lg:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-3.5 lg:space-y-5">
            <VinkaroLogo variant="light" />
            <p className="text-xs sm:text-sm leading-relaxed text-slate-300 max-w-sm">
              {COMPANY.positioning}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C58A25]/40 bg-[#C58A25]/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#F3D08A]">
              {COMPANY.tagline}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:contents max-lg:rounded-2xl max-lg:bg-white/6 max-lg:border max-lg:border-white/10 max-lg:p-4">
            <div className="lg:col-span-2">
              <h3 className="text-[11px] lg:text-xs font-semibold uppercase tracking-[0.14em] text-[#65BDF0] mb-3 lg:mb-5">
                Navigation
              </h3>
              <ul className="space-y-2 lg:space-y-3">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-sm text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1"
                    >
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-[11px] lg:text-xs font-semibold uppercase tracking-[0.14em] text-[#65BDF0] mb-3 lg:mb-5">
                Core Services
              </h3>
              <ul className="space-y-2 lg:space-y-3">
                {CORE_SERVICES.map((service) => (
                  <li key={service.href}>
                    <Link
                      href={service.href}
                      className="text-xs sm:text-sm text-slate-300 hover:text-white transition-colors leading-snug block"
                    >
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3 lg:space-y-4 max-lg:rounded-2xl max-lg:bg-white/6 max-lg:border max-lg:border-white/10 max-lg:p-4">
            <h3 className="text-[11px] lg:text-xs font-semibold uppercase tracking-[0.14em] text-[#65BDF0] mb-2 lg:mb-5">
              Registered Office
            </h3>
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
              <MapPin className="h-4 w-4 text-[#C58A25] shrink-0 mt-0.5" />
              <address className="not-italic leading-relaxed">
                {COMPANY.address.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>

            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
              <Phone className="h-4 w-4 text-[#65BDF0] shrink-0" />
              <a
                href={COMPANY.contact.phoneHref}
                className="font-medium text-white hover:text-[#65BDF0] transition-colors"
              >
                {COMPANY.contact.phone}
              </a>
            </div>

            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
              <Mail className="h-4 w-4 text-[#65BDF0] shrink-0 mt-0.5" />
              <div className="flex flex-col gap-0.5 min-w-0">
                <a
                  href={COMPANY.contact.emailHref}
                  className="font-medium text-white hover:text-[#65BDF0] transition-colors truncate"
                >
                  {COMPANY.contact.email}
                </a>
                <a
                  href={COMPANY.contact.secondaryEmailHref}
                  className="text-xs text-slate-300 hover:text-[#65BDF0] transition-colors truncate"
                >
                  {COMPANY.contact.secondaryEmail}
                </a>
              </div>
            </div>

            <div className="pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#65BDF0] hover:text-white transition-colors"
              >
                <span>Start a Project Enquiry</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-7 lg:mt-12 pt-5 lg:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-[11px] sm:text-xs text-slate-400">
          <p className="text-center sm:text-left">
            &copy; {CURRENT_YEAR} {COMPANY.legalName}. All rights reserved.
          </p>
          <p className="text-slate-300 font-medium">
            {COMPANY.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}

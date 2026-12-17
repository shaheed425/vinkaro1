'use client';

import React, { useCallback, useEffect, useState, type FormEvent } from 'react';
import { X, AlertCircle } from 'lucide-react';
import { COMPANY } from '../data/company';

const SESSION_KEY = 'vinkaro_quick_enquiry_dismissed';

export default function QuickEnquiryModal() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const dismiss = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors.
    }
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') {
        return;
      }
    } catch {
      // Ignore storage access errors in restricted browsing contexts.
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, dismiss]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const messageLines = [
      'Hello VINKARO Team,',
      '',
      'I would like to enquire about a modular / infrastructure project.',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
    ];

    const whatsappUrl = `https://wa.me/${COMPANY.contact.whatsappNumber}?text=${encodeURIComponent(
      messageLines.join('\n')
    )}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    dismiss();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-enquiry-title"
      onClick={dismiss}
    >
      <div
        className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-[#C9A44C]/30 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-[#123B5D] to-[#0F5A46] px-5 py-4 text-white">
          <button
            type="button"
            onClick={dismiss}
            aria-label="Close quick enquiry popup"
            className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/80 transition hover:bg-white/15 hover:text-white"
          >
            <X className="h-4.5 w-4.5" />
          </button>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E6C675]">
            {COMPANY.shortName} Quick Enquiry
          </p>
          <h2 id="quick-enquiry-title" className="mt-1 text-lg font-bold leading-snug text-white">
            Connect Directly on WhatsApp
          </h2>
          <p className="mt-0.5 text-xs text-white/80">
            Share your name and phone number to start an instant WhatsApp chat.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 p-5">
          <div>
            <label htmlFor="popup-name" className="block text-xs font-semibold text-[#123B5D] mb-1">
              Your Name <span className="text-red-500">*</span>
            </label>
            <input
              id="popup-name"
              type="text"
              autoFocus
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="Enter your name"
              className={`w-full rounded-xl border bg-slate-50/70 px-3.5 py-2.5 text-sm text-[#263746] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition ${
                errors.name
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-slate-200 focus:border-[#0F5A46] focus:ring-[#0F5A46]/20'
              }`}
            />
            {errors.name && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="popup-phone" className="block text-xs font-semibold text-[#123B5D] mb-1">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              id="popup-phone"
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              placeholder="+91 XXXXX XXXXX"
              className={`w-full rounded-xl border bg-slate-50/70 px-3.5 py-2.5 text-sm text-[#263746] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition ${
                errors.phone
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-slate-200 focus:border-[#0F5A46] focus:ring-[#0F5A46]/20'
              }`}
            />
            {errors.phone && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5" /> {errors.phone}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#20BD5A] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              className="h-4.5 w-4.5 fill-current"
              aria-hidden="true"
            >
              <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.347.614 4.64 1.773 6.653L2.667 29.333l6.867-1.747A13.26 13.26 0 0 0 16.004 29.333C23.36 29.333 29.333 23.36 29.333 16S23.36 2.667 16.004 2.667zm0 24.226c-2.067 0-4.08-.56-5.84-1.613l-.413-.24-4.08 1.04 1.093-3.973-.267-.413A10.87 10.87 0 0 1 5.107 16c0-6.013 4.893-10.893 10.897-10.893 2.907 0 5.64 1.133 7.693 3.187a10.81 10.81 0 0 1 3.196 7.706c0 6.013-4.88 10.893-10.889 10.893zm5.973-8.16c-.32-.16-1.933-.947-2.227-1.053-.293-.107-.52-.16-.733.16-.213.32-.84 1.053-1.027 1.267-.187.213-.373.24-.693.08-.32-.16-1.36-.507-2.587-1.6a9.67 9.67 0 0 1-1.787-2.227c-.187-.32-.02-.493.14-.653.147-.147.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.733-1.76-1.013-2.413-.267-.64-.533-.547-.733-.56h-.627c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667s1.147 3.093 1.307 3.307c.16.213 2.253 3.44 5.467 4.827.76.333 1.36.533 1.827.68.76.24 1.467.2 2.013.12.613-.093 1.933-.787 2.2-1.547.267-.76.267-1.413.187-1.547-.08-.133-.293-.213-.613-.373z" />
            </svg>
            Click on WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}

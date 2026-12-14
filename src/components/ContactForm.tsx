'use client';

import React, { useState, type ChangeEvent, type FormEvent } from 'react';
import { Send, AlertCircle, Copy, Check, MessageCircle } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { COMPANY } from '../data/company';

const CATEGORIES = [
  'Heavy-Duty Basement & Infrastructure Works',
  'Basement & Foundation Construction',
  'Steel Structural Framework (Customised)',
  'Modular Cottages & Farmhouses',
  'Modular Cafés & Drive-in Cafés',
  'Homestays & Boutique Cottages',
  'Eco Resorts & Tourism Villas',
  'Glamping & Weekend Retreats',
  'PEB & Prefabricated Integration',
  'Other Project Enquiry',
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  category: string;
  location: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_STATE: FormState = {
  name: '',
  email: '',
  phone: '',
  category: '',
  location: '',
  message: '',
};

export default function ContactForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(() => {
    const preselected = searchParams.get('category');
    const match = preselected
      ? CATEGORIES.find((c) => c.toLowerCase().includes(preselected.toLowerCase()))
      : '';
    return { ...INITIAL_STATE, category: match || '' };
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.category) {
      next.category = 'Please select a project category.';
    }
    if (!form.location.trim()) {
      next.location = 'Please enter the project location (city / state).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a brief description of your project (min. 10 characters).';
    }
    return next;
  };

  const handleChange =
    (field: keyof FormState) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value = e.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
      if (preparedSummary) {
        setPreparedSummary(null);
      }
    };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const summary = [
      `VINKARO Project Enquiry`,
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Category: ${form.category}`,
      `Location: ${form.location.trim()}`,
      `Details: ${form.message.trim()}`,
    ].join('\n');

    setPreparedSummary(summary);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl bg-white border border-[#123B5D]/12 p-6 sm:p-8 shadow-sm"
    >
      <h3 className="font-heading text-2xl font-bold text-[#123B5D]">
        Project Enquiry Form
      </h3>
      <p className="mt-1.5 text-sm text-[#263746]/80">
        Share your site location and project requirements to begin a planning discussion.
      </p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="enquiry-name" className="block text-xs font-bold uppercase tracking-wider text-[#123B5D] mb-1.5">
            Full Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={form.name}
            onChange={handleChange('name')}
            placeholder="Your name"
            className={`w-full rounded-xl border px-4 py-3 text-sm text-[#123B5D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#65BDF0] ${
              errors.name ? 'border-red-500 bg-red-50/40' : 'border-[#123B5D]/15 bg-[#EAF6FD]/25'
            }`}
          />
          {errors.name && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-xs font-bold uppercase tracking-wider text-[#123B5D] mb-1.5">
            Email Address *
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={form.email}
            onChange={handleChange('email')}
            placeholder="you@example.com"
            className={`w-full rounded-xl border px-4 py-3 text-sm text-[#123B5D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#65BDF0] ${
              errors.email ? 'border-red-500 bg-red-50/40' : 'border-[#123B5D]/15 bg-[#EAF6FD]/25'
            }`}
          />
          {errors.email && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="block text-xs font-bold uppercase tracking-wider text-[#123B5D] mb-1.5">
            Phone Number *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={form.phone}
            onChange={handleChange('phone')}
            placeholder="+91 ..."
            className={`w-full rounded-xl border px-4 py-3 text-sm text-[#123B5D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#65BDF0] ${
              errors.phone ? 'border-red-500 bg-red-50/40' : 'border-[#123B5D]/15 bg-[#EAF6FD]/25'
            }`}
          />
          {errors.phone && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-location" className="block text-xs font-bold uppercase tracking-wider text-[#123B5D] mb-1.5">
            Project Location *
          </label>
          <input
            id="enquiry-location"
            type="text"
            value={form.location}
            onChange={handleChange('location')}
            placeholder="City / District / State"
            className={`w-full rounded-xl border px-4 py-3 text-sm text-[#123B5D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#65BDF0] ${
              errors.location ? 'border-red-500 bg-red-50/40' : 'border-[#123B5D]/15 bg-[#EAF6FD]/25'
            }`}
          />
          {errors.location && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{errors.location}</span>
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-category" className="block text-xs font-bold uppercase tracking-wider text-[#123B5D] mb-1.5">
            Project Category *
          </label>
          <select
            id="enquiry-category"
            value={form.category}
            onChange={handleChange('category')}
            className={`w-full rounded-xl border px-4 py-3 text-sm text-[#123B5D] focus:outline-none focus:ring-2 focus:ring-[#65BDF0] ${
              errors.category ? 'border-red-500 bg-red-50/40' : 'border-[#123B5D]/15 bg-[#EAF6FD]/25'
            }`}
          >
            <option value="">Select a project category</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{errors.category}</span>
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-message" className="block text-xs font-bold uppercase tracking-wider text-[#123B5D] mb-1.5">
            Project Requirements *
          </label>
          <textarea
            id="enquiry-message"
            rows={4}
            value={form.message}
            onChange={handleChange('message')}
            placeholder="Tell us about your site, approximate timeline, and structural or modular requirements..."
            className={`w-full rounded-xl border px-4 py-3 text-sm text-[#123B5D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#65BDF0] ${
              errors.message ? 'border-red-500 bg-red-50/40' : 'border-[#123B5D]/15 bg-[#EAF6FD]/25'
            }`}
          />
          {errors.message && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>
      </div>

      {preparedSummary && (
        <div className="mt-6 rounded-xl border border-[#65BDF0]/50 bg-[#EAF6FD] p-4 text-sm text-[#123B5D]">
          <div className="flex items-start gap-2.5">
            <MessageCircle className="h-5 w-5 text-[#123B5D] shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold">
                Your enquiry brief is ready to send via WhatsApp.
              </p>
              <p className="mt-1 text-xs text-[#263746]/85">
                Click below to open WhatsApp with your project details pre-filled, or copy the formatted brief.
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={`https://wa.me/${COMPANY.contact.whatsappNumber}?text=${encodeURIComponent(preparedSummary)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#20BD5A] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#123B5D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1A4E7A] transition-colors"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#65BDF0]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Enquiry Brief Copied' : 'Copy Enquiry Brief'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6">
        <button
          type="submit"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#65BDF0] px-7 py-3.5 text-sm font-bold text-[#123B5D] shadow-sm transition-all duration-200 hover:bg-[#4FAEE6] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#65BDF0] focus:ring-offset-2"
        >
          <Send className="h-4 w-4" />
          <span>Submit Enquiry</span>
        </button>
      </div>
    </form>
  );
}

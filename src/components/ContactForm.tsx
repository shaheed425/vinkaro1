'use client';

import React, { useState, type ChangeEvent, type FormEvent } from 'react';
import { Send, AlertCircle } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { COMPANY } from '../data/company';

const CATEGORIES = [
  'Heavy-Duty Basement & Infrastructure Works',
  'Basement & Foundation Construction',
  'Steel Structural Framework (Customised)',
  'Tiny Houses – A Better Way to Live',
  'Prefabricated Cottages & Farmhouses',
  'Tourism & Hospitality Developments',
  'Modular Cafés & Commercial Spaces',
  'Defence & Security Infrastructure',
  'Institutional & Camp Accommodation',
  'Modular Toilets & Sanitation Facilities',
  'Site Offices & Industrial Facilities',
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

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      next.phone = 'Please enter a valid mobile number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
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
      `Mobile: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      form.category ? `Category: ${form.category}` : null,
      form.location.trim() ? `Location: ${form.location.trim()}` : null,
      form.message.trim() ? `Details: ${form.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = `https://wa.me/${COMPANY.contact.whatsappNumber}?text=${encodeURIComponent(summary)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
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
        Share your name and mobile number to send your project enquiry directly on WhatsApp.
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
            Email Address <span className="font-normal text-[#263746]/60">(Optional)</span>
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
            Mobile Number *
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
            Project Location <span className="font-normal text-[#263746]/60">(Optional)</span>
          </label>
          <input
            id="enquiry-location"
            type="text"
            value={form.location}
            onChange={handleChange('location')}
            placeholder="City / District / State"
            className="w-full rounded-xl border border-[#123B5D]/15 bg-[#EAF6FD]/25 px-4 py-3 text-sm text-[#123B5D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#65BDF0]"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-category" className="block text-xs font-bold uppercase tracking-wider text-[#123B5D] mb-1.5">
            Project Category <span className="font-normal text-[#263746]/60">(Optional)</span>
          </label>
          <select
            id="enquiry-category"
            value={form.category}
            onChange={handleChange('category')}
            className="w-full rounded-xl border border-[#123B5D]/15 bg-[#EAF6FD]/25 px-4 py-3 text-sm text-[#123B5D] focus:outline-none focus:ring-2 focus:ring-[#65BDF0]"
          >
            <option value="">Select a project category</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-message" className="block text-xs font-bold uppercase tracking-wider text-[#123B5D] mb-1.5">
            Project Requirements <span className="font-normal text-[#263746]/60">(Optional)</span>
          </label>
          <textarea
            id="enquiry-message"
            rows={4}
            value={form.message}
            onChange={handleChange('message')}
            placeholder="Tell us about your site, approximate timeline, and structural or modular requirements..."
            className="w-full rounded-xl border border-[#123B5D]/15 bg-[#EAF6FD]/25 px-4 py-3 text-sm text-[#123B5D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#65BDF0]"
          />
        </div>
      </div>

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

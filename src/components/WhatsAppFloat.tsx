import React from 'react';
import { COMPANY } from '../data/company';

const DEFAULT_MESSAGE =
  'Hello VINKARO, I would like to enquire about a modular or infrastructure project.';

export default function WhatsAppFloat() {
  const href = `https://wa.me/${COMPANY.contact.whatsappNumber}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with VINKARO on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 inline-flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] transition-all duration-200 hover:scale-105 hover:bg-[#20BD5A] hover:shadow-[0_10px_28px_rgba(37,211,102,0.55)] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.347.614 4.64 1.773 6.653L2.667 29.333l6.867-1.747A13.26 13.26 0 0 0 16.004 29.333C23.36 29.333 29.333 23.36 29.333 16S23.36 2.667 16.004 2.667zm0 24.226c-2.067 0-4.08-.56-5.84-1.613l-.413-.24-4.08 1.04 1.093-3.973-.267-.413A10.87 10.87 0 0 1 5.107 16c0-6.013 4.893-10.893 10.897-10.893 2.907 0 5.64 1.133 7.693 3.187a10.81 10.81 0 0 1 3.196 7.706c0 6.013-4.88 10.893-10.889 10.893zm5.973-8.16c-.32-.16-1.933-.947-2.227-1.053-.293-.107-.52-.16-.733.16-.213.32-.84 1.053-1.027 1.267-.187.213-.373.24-.693.08-.32-.16-1.36-.507-2.587-1.6a9.67 9.67 0 0 1-1.787-2.227c-.187-.32-.02-.493.14-.653.147-.147.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.733-1.76-1.013-2.413-.267-.64-.533-.547-.733-.56h-.627c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667s1.147 3.093 1.307 3.307c.16.213 2.253 3.44 5.467 4.827.76.333 1.36.533 1.827.68.76.24 1.467.2 2.013.12.613-.093 1.933-.787 2.2-1.547.267-.76.267-1.413.187-1.547-.08-.133-.293-.213-.613-.373z" />
      </svg>
    </a>
  );
}

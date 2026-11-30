// src/components/WhatsAppButton.jsx
// Floating WhatsApp button, bottom-right on every page.
// Opens a chat with CuriousLab with a ready-typed first message.

import React from 'react';
import { useLocation } from 'react-router-dom';
import { LINKS } from '../data/siteLinks';

// Pages where the button should NOT show (e.g. full-screen learning pages)
const HIDE_ON = ['/admin'];

const WhatsAppButton = () => {
  const { pathname } = useLocation();
  if (HIDE_ON.some((path) => pathname.startsWith(path))) return null;

  const href = `https://wa.me/${LINKS.whatsappNumber}?text=${encodeURIComponent(LINKS.whatsappMessage)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with CuriousLab on WhatsApp"
      className="group fixed right-5 bottom-5 z-50 flex items-center gap-3 md:right-8 md:bottom-8"
    >
      {/* Label shows on hover (desktop) */}
      <span className="hidden rounded-full bg-white px-4 py-2 text-sm font-bold text-[#14213D] shadow-lg transition-opacity md:block md:opacity-0 md:group-hover:opacity-100">
        Chat with us
      </span>
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform group-hover:scale-110 md:h-16 md:w-16">
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8" aria-hidden="true">
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.8h-.01a9.8 9.8 0 0 1-4.99-1.37l-.36-.21-3.71.97.99-3.62-.23-.37a9.8 9.8 0 0 1-1.5-5.22c0-5.42 4.41-9.83 9.84-9.83 2.63 0 5.1 1.03 6.95 2.88a9.77 9.77 0 0 1 2.88 6.96c0 5.42-4.41 9.83-9.84 9.83zm8.37-18.2A11.75 11.75 0 0 0 12.04.13C5.5.13.18 5.45.18 11.99c0 2.09.55 4.13 1.59 5.93L.08 24l6.23-1.63a11.84 11.84 0 0 0 5.72 1.46h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.15-3.48-8.39z" />
        </svg>
      </span>
    </a>
  );
};

export default WhatsAppButton;

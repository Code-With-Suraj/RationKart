'use client';

import { MessageCircle } from 'lucide-react';
import { buildQuickWhatsAppUrl, CONTACT_PHONE_RAW } from '@/lib/contact';

export default function FloatingWhatsAppButton() {
  return (
    <a
      href={buildQuickWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with RationKart on WhatsApp at ${CONTACT_PHONE_RAW}`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#15803D] hover:bg-[#166534] text-white px-4 py-3 text-sm font-semibold shadow-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15803D]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
}

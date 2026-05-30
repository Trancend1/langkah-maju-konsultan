'use client';

import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG, WHATSAPP_MESSAGE } from '@/lib/constants';
import { buildWhatsAppUrl } from '@/lib/utils';
import { trackEvent } from '@/lib/gtag';

export default function WhatsAppButton() {
  const waUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, WHATSAPP_MESSAGE);

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp dengan Langkah Maju Konsultan"
      onClick={() => trackEvent('whatsapp_click', { location: 'floating_button' })}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 bg-[#25D366] text-white font-medium text-small rounded-full shadow-lg hover:bg-[#1ebe5d] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 transition-colors duration-150 cursor-pointer"
    >
      <MessageCircle className="w-5 h-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}

import { MessageCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

export function MobileWhatsAppBar() {
  const quickUrl = `${RESTAURANT_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
    'Olá PZ Rest — Pérola do Zango! Gostaria de fazer uma reserva.'
  )}`;

  return (
    <div className="lg:hidden fixed bottom-3 right-4 z-40">
      <a
        href={quickUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Contactar PZ Rest pelo WhatsApp ${RESTAURANT_INFO.phoneDisplay}`}
        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-whatsapp text-on-whatsapp shadow-lg hover:opacity-95 text-sm font-bold transition-opacity"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

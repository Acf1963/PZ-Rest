import { useState } from 'react';
import { MessageCircle, UtensilsCrossed, Phone } from 'lucide-react';
import { MEDIA_SLOTS, RESTAURANT_INFO } from '../data/menuData';

export function HeroSection() {
  const [useFallback, setUseFallback] = useState(false);
  const defaultWhatsAppUrl = `${RESTAURANT_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
    'Olá PZ Rest — Pérola do Zango! Gostaria de reservar uma mesa.'
  )}`;

  const heroSrc = useFallback
    ? MEDIA_SLOTS.hero.fallbackSrc
    : MEDIA_SLOTS.hero.imageSrc;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-inverse-surface"
    >
      {/* 16:9 Hero Media Frame */}
      <div className="absolute inset-0">
        <img
          src={heroSrc}
          alt={MEDIA_SLOTS.hero.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setUseFallback(true)}
          className="w-full h-full object-cover opacity-80"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1A1614]/95 via-[#1A1614]/82 to-[#1A1614]/45"
          aria-hidden="true"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24 lg:py-28">
        <div className="max-w-3xl flex flex-col gap-5">
          {/* Clean unboxed metadata kicker */}
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-secondary-container">
            <span>Zango 2</span>
            <span className="mx-2 text-inverse-on-surface/50" aria-hidden="true">
              ·
            </span>
            <span>Próximo ao BPC</span>
            <span className="mx-2 text-inverse-on-surface/50" aria-hidden="true">
              ·
            </span>
            <span>Forno a Lenha</span>
          </p>

          <h1 className="font-display text-[34px] leading-[40px] sm:text-[46px] sm:leading-[52px] lg:text-[56px] lg:leading-[62px] font-bold tracking-tight text-inverse-on-surface text-balance">
            {RESTAURANT_INFO.tagline}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-inverse-on-surface/90 max-w-2xl">
            Pele dourada e estaladiça, carne tenra e o verdadeiro tempero português
            assado lentamente na brasa viva. A tradição da Bairrada servida à mesa
            ou sob encomenda no coração do Zango 2.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
            <a
              href={defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[44px] rounded-lg bg-whatsapp text-on-whatsapp hover:opacity-95 text-sm font-bold tracking-wide transition-opacity duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-whatsapp"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Reservar pelo WhatsApp</span>
            </a>

            <a
              href="#ementa"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-lg bg-surface-container-lowest text-primary hover:bg-surface-container-low text-sm font-bold tracking-wide transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inverse-primary"
            >
              <UtensilsCrossed className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Explorar Ementa</span>
            </a>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-inverse-on-surface/80">
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex items-center gap-2 hover:text-inverse-on-surface transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-secondary-container" aria-hidden="true" />
              <span>Telefone &amp; WhatsApp: {RESTAURANT_INFO.phoneDisplay}</span>
            </a>
            <span className="hidden sm:inline text-inverse-on-surface/40" aria-hidden="true">
              |
            </span>
            <span>{RESTAURANT_INFO.openingHours}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

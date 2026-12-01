import { useState } from 'react';
import { Menu, X, MessageCircle, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

const NAV_LINKS = [
  { href: '#inicio', label: 'A Casa' },
  { href: '#forno', label: 'O Forno' },
  { href: '#ementa', label: 'Ementa & Bebidas' },
  { href: '#localizacao', label: 'Localização' },
];

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-surface-container-lowest/95 backdrop-blur-sm border-b border-outline-variant shadow-xs">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-[76px] sm:h-[84px] lg:h-24 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Mark */}
        <a
          href="#inicio"
          onClick={closeDrawer}
          className="flex items-center shrink-0 whitespace-nowrap py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          aria-label={RESTAURANT_INFO.fullName}
        >
          <img
            src={RESTAURANT_INFO.logoSrc}
            alt={RESTAURANT_INFO.fullName}
            className="h-14 sm:h-16 lg:h-20 w-auto object-contain"
          />
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-bold tracking-wide text-on-surface hover:text-primary hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1 py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (Desktop) + Mobile Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#reservas"
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container text-sm font-bold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Reservar Mesa
          </a>

          <a
            href="#reservas"
            className="lg:hidden inline-flex items-center justify-center px-3.5 py-2 min-h-[40px] rounded-lg bg-primary text-on-primary text-xs font-bold tracking-wide whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Reservar
          </a>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={drawerOpen}
            aria-controls="mobile-navigation-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-on-surface hover:bg-surface-container transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {drawerOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Drawer */}
      {drawerOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-outline-variant bg-surface-container-lowest px-4 py-4"
        >
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeDrawer}
                className="py-3 px-2 text-base font-bold text-on-surface border-b border-surface-container-highest hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#galeria"
              onClick={closeDrawer}
              className="py-3 px-2 text-base font-bold text-on-surface border-b border-surface-container-highest hover:text-primary transition-colors"
            >
              Galeria da Casa
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
              <a
                href={RESTAURANT_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg bg-whatsapp text-on-whatsapp text-sm font-bold tabular-nums"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp {RESTAURANT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={RESTAURANT_INFO.phoneHref}
                onClick={closeDrawer}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg border border-outline-variant bg-surface-container-low text-on-surface text-sm font-bold tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0 text-primary" aria-hidden="true" />
                <span>Ligar Agora</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

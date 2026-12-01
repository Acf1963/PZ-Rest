import { RESTAURANT_INFO } from '../data/menuData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-inverse-surface text-inverse-on-surface py-12 pb-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Brand Summary */}
        <div className="flex flex-col gap-4">
          <div className="bg-surface-container-lowest rounded-xl px-4 py-3 self-start shadow-xs">
            <img
              src={RESTAURANT_INFO.logoSrc}
              alt={RESTAURANT_INFO.fullName}
              className="h-16 md:h-20 w-auto object-contain"
            />
          </div>
          <p className="text-sm text-inverse-on-surface/80 max-w-xs leading-relaxed">
            {RESTAURANT_INFO.tagline}. Tradição e hospitalidade portuguesa no{' '}
            {RESTAURANT_INFO.address}.
          </p>
        </div>

        {/* Contact & Coordinates */}
        <div className="flex flex-col gap-2.5">
          <h3 className="text-base font-bold text-inverse-on-surface">
            Contactos &amp; Localização
          </h3>
          <p className="text-sm text-inverse-on-surface/80">
            {RESTAURANT_INFO.address} · {RESTAURANT_INFO.cityCountry}
          </p>
          <a
            href={RESTAURANT_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-inverse-primary hover:underline tabular-nums"
          >
            Coordenadas: {RESTAURANT_INFO.coordinates}
          </a>
          <a
            href={RESTAURANT_INFO.whatsappBaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-inverse-primary hover:underline tabular-nums"
          >
            Telefone &amp; WhatsApp: {RESTAURANT_INFO.phoneDisplay}
          </a>
          <p className="text-sm text-inverse-on-surface/80">
            {RESTAURANT_INFO.openingHours}
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col gap-2.5">
          <h3 className="text-base font-bold text-inverse-on-surface">
            Navegação
          </h3>
          <nav aria-label="Links do rodapé" className="flex flex-col gap-2">
            <a
              href="#inicio"
              className="text-sm text-inverse-on-surface/80 hover:text-inverse-on-surface transition-colors"
            >
              A Casa
            </a>
            <a
              href="#forno"
              className="text-sm text-inverse-on-surface/80 hover:text-inverse-on-surface transition-colors"
            >
              A Arte do Forno a Lenha
            </a>
            <a
              href="#ementa"
              className="text-sm text-inverse-on-surface/80 hover:text-inverse-on-surface transition-colors"
            >
              Ementa &amp; Bebidas
            </a>
            <a
              href="#galeria"
              className="text-sm text-inverse-on-surface/80 hover:text-inverse-on-surface transition-colors"
            >
              Galeria da Casa
            </a>
            <a
              href="#reservas"
              className="text-sm text-inverse-on-surface/80 hover:text-inverse-on-surface transition-colors"
            >
              Reservar Mesa / Encomendar Leitão
            </a>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-10 pt-6 border-t border-inverse-on-surface/15 text-xs text-inverse-on-surface/65 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span>
          © {currentYear} {RESTAURANT_INFO.fullName}. Todos os direitos reservados.
        </span>
        <span className="tabular-nums">{RESTAURANT_INFO.phoneDisplay}</span>
      </div>
    </footer>
  );
}

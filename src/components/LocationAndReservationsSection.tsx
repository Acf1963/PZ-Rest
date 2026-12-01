import { FormEvent, useEffect, useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Copy,
  Check,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  Navigation,
  Map as MapIcon,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

interface LocationAndReservationsSectionProps {
  preOrderNote?: string;
}

type OrderType = 'mesa' | 'leitao-inteiro';
type MapMode = 'esquema' | 'google';

export function LocationAndReservationsSection({
  preOrderNote,
}: LocationAndReservationsSectionProps) {
  const [mapMode, setMapMode] = useState<MapMode>('esquema');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [selectedLandmark, setSelectedLandmark] = useState<'pz' | 'bpc'>('pz');
  const [coordsCopied, setCoordsCopied] = useState(false);

  // Form state
  const [orderType, setOrderType] = useState<OrderType>('mesa');
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [data, setData] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [hora, setHora] = useState('13:00');
  const [pessoas, setPessoas] = useState('4');
  const [observacoes, setObservacoes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [msgCopied, setMsgCopied] = useState(false);

  useEffect(() => {
    if (preOrderNote) {
      setOrderType('leitao-inteiro');
      setObservacoes((prev) =>
        prev.includes(preOrderNote)
          ? prev
          : `Encomenda: ${preOrderNote}${prev ? ` — ${prev}` : ''}`
      );
      setSubmittedMsg(null);
    }
  }, [preOrderNote]);

  const handleCopyCoordinates = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT_INFO.coordinates);
      setCoordsCopied(true);
      setTimeout(() => setCoordsCopied(false), 2500);
    } catch {
      setCoordsCopied(false);
    }
  };

  const buildWhatsAppMessage = () => {
    const tipoLabel =
      orderType === 'leitao-inteiro'
        ? 'Encomenda de Leitão Inteiro'
        : 'Reserva de Mesa';

    return [
      `Olá ${RESTAURANT_INFO.fullName}!`,
      `Pedido: ${tipoLabel}`,
      `• Nome: ${nome.trim()}`,
      `• Telefone/WhatsApp: ${telefone.trim()}`,
      `• Data: ${data} às ${hora}`,
      `• Número de Pessoas: ${pessoas}`,
      observacoes.trim() ? `• Observações: ${observacoes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!nome.trim() || nome.trim().length < 2) {
      setFormError('Por favor, indique o seu nome.');
      return;
    }

    const cleanedPhone = telefone.replace(/\s+/g, '');
    if (!cleanedPhone || cleanedPhone.length < 6) {
      setFormError('Por favor, indique um número de telefone ou WhatsApp válido.');
      return;
    }

    if (!data || !hora) {
      setFormError('Por favor, selecione a data e a hora pretendidas.');
      return;
    }

    const message = buildWhatsAppMessage();
    setSubmittedMsg(message);
  };

  const handleCopyMessage = async () => {
    if (!submittedMsg) return;
    try {
      await navigator.clipboard.writeText(submittedMsg);
      setMsgCopied(true);
      setTimeout(() => setMsgCopied(false), 2500);
    } catch {
      setMsgCopied(false);
    }
  };

  const whatsappHref = submittedMsg
    ? `${RESTAURANT_INFO.whatsappBaseUrl}?text=${encodeURIComponent(submittedMsg)}`
    : `${RESTAURANT_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
        'Olá PZ Rest — Pérola do Zango! Gostaria de reservar uma mesa.'
      )}`;

  return (
    <section id="localizacao" className="py-14 md:py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Location, Interactive Map & Contacts */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-secondary">
              Onde Estamos
            </p>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold text-on-surface text-balance">
              Localização &amp; Contactos
            </h2>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden">
            {/* Map Mode Switcher */}
            <div className="flex items-center justify-between gap-2 px-4 py-3 bg-surface-container-low border-b border-outline-variant">
              <div className="flex items-center gap-1 p-1 bg-surface-container rounded-lg">
                <button
                  type="button"
                  onClick={() => setMapMode('esquema')}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                    mapMode === 'esquema'
                      ? 'bg-surface-container-lowest text-primary shadow-xs'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Mapa Local
                </button>
                <button
                  type="button"
                  onClick={() => setMapMode('google')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                    mapMode === 'google'
                      ? 'bg-surface-container-lowest text-primary shadow-xs'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <MapIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Google Maps</span>
                </button>
              </div>

              {mapMode === 'esquema' && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Afastar mapa"
                    onClick={() => setZoomLevel((z) => Math.max(0.85, +(z - 0.15).toFixed(2)))}
                    className="p-1.5 rounded-md text-on-surface-variant hover:bg-surface-container cursor-pointer"
                  >
                    <ZoomOut className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Aproximar mapa"
                    onClick={() => setZoomLevel((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))}
                    className="p-1.5 rounded-md text-on-surface-variant hover:bg-surface-container cursor-pointer"
                  >
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            {/* Interactive Map Viewport */}
            {mapMode === 'esquema' ? (
              <div className="relative h-64 bg-surface-container overflow-hidden border-b border-outline-variant select-none">
                {/* Interactive scaled grid & Zango 2 landmark canvas */}
                <div
                  className="w-full h-full transition-transform duration-150 origin-center relative"
                  style={{ transform: `scale(${zoomLevel})` }}
                >
                  {/* Subtle map grid lines */}
                  <div
                    className="absolute inset-0 opacity-35"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, #C4C5D5 1px, transparent 1px), linear-gradient(to bottom, #C4C5D5 1px, transparent 1px)',
                      backgroundSize: '36px 36px',
                    }}
                  />
                  {/* Stylized road axes */}
                  <div className="absolute top-1/2 left-0 right-0 h-3 bg-surface-container-lowest/90 border-y border-outline-variant/60 -translate-y-4 rotate-[-6deg]" />
                  <div className="absolute top-0 bottom-0 left-[38%] w-2.5 bg-surface-container-lowest/80 border-x border-outline-variant/60 rotate-[8deg]" />

                  {/* BPC Landmark Pin */}
                  <button
                    type="button"
                    onClick={() => setSelectedLandmark('bpc')}
                    className={`absolute top-[34%] left-[27%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded p-1 ${
                      selectedLandmark === 'bpc' ? 'scale-105' : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    <span className="px-2 py-0.5 rounded bg-surface-container-lowest border border-outline-variant text-[11px] font-bold text-on-surface shadow-xs whitespace-nowrap">
                      BPC · Zango 2
                    </span>
                    <span className="w-3 h-3 rounded-full bg-secondary border-2 border-white shadow-xs" />
                  </button>

                  {/* PZ Rest Primary Pin */}
                  <button
                    type="button"
                    onClick={() => setSelectedLandmark('pz')}
                    className={`absolute top-[48%] left-[60%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded p-1 ${
                      selectedLandmark === 'pz' ? 'scale-105' : 'opacity-90 hover:opacity-100'
                    }`}
                  >
                    <span className="px-2.5 py-1 rounded-md bg-primary text-on-primary text-xs font-bold shadow-sm whitespace-nowrap">
                      PZ Rest — Pérola do Zango
                    </span>
                    <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md border-2 border-white">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                </div>

                {/* Bottom info overlay bar */}
                <div className="absolute bottom-3 left-3 right-3 bg-surface-container-lowest/95 border border-outline-variant rounded-lg px-3 py-2 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-on-surface truncate">
                      {selectedLandmark === 'pz'
                        ? 'PZ Rest — Pérola do Zango'
                        : 'Referência: Agência BPC Zango 2'}
                    </p>
                    <p className="font-mono text-xs text-on-surface-variant tabular-nums truncate">
                      {RESTAURANT_INFO.coordinates}
                    </p>
                  </div>
                  <a
                    href={RESTAURANT_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary text-on-primary hover:bg-primary-container text-xs font-bold whitespace-nowrap shrink-0"
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Rotas</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="h-64 w-full border-b border-outline-variant bg-surface-container">
                <iframe
                  title="Mapa Google Maps — PZ Rest Pérola do Zango"
                  src={RESTAURANT_INFO.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}

            {/* Contact & Coordinate Details */}
            <div className="p-6 flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1 min-w-0 flex-1">
                  <span className="text-xs font-bold uppercase tracking-wide text-on-surface-variant">
                    Morada &amp; Coordenadas
                  </span>
                  <span className="text-base font-bold text-on-surface">
                    {RESTAURANT_INFO.address}
                  </span>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <a
                      href={RESTAURANT_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-primary hover:underline tabular-nums"
                    >
                      <span>{RESTAURANT_INFO.coordinates}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyCoordinates}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-outline-variant bg-surface-container-low hover:bg-surface-container text-xs font-bold text-on-surface cursor-pointer transition-colors"
                    >
                      {coordsCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-whatsapp" aria-hidden="true" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-whatsapp shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold uppercase tracking-wide text-on-surface-variant">
                    Telefone &amp; WhatsApp
                  </span>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="text-base font-bold text-primary hover:underline tabular-nums"
                  >
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold uppercase tracking-wide text-on-surface-variant">
                    Horário de Funcionamento
                  </span>
                  <span className="text-base text-on-surface">
                    {RESTAURANT_INFO.openingHours}
                  </span>
                </div>
              </div>

              {/* Direct Call & WhatsApp Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-surface-container-highest">
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg border border-outline-variant bg-surface-container-low hover:bg-surface-container text-on-surface text-sm font-bold transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Ligar Direto</span>
                </a>
                <a
                  href={RESTAURANT_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg bg-whatsapp text-on-whatsapp hover:opacity-95 text-sm font-bold transition-opacity"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Reservation & Whole-Pig Pre-Order Form */}
        <div
          id="reservas"
          className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 md:p-8 flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-secondary">
              Marcação Direta
            </p>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold text-on-surface text-balance">
              Reservar Mesa / Encomendar Leitão
            </h2>
            <p className="text-sm text-on-surface-variant">
              Preencha os campos abaixo para preparar a sua reserva de mesa ou
              encomenda de leitão inteiro diretamente para o WhatsApp oficial ({RESTAURANT_INFO.phoneDisplay}).
            </p>
          </div>

          {/* Order Type Selector */}
          <div
            role="group"
            aria-label="Tipo de pedido"
            className="grid grid-cols-2 gap-2 p-1 bg-surface-container rounded-xl"
          >
            <button
              type="button"
              onClick={() => {
                setOrderType('mesa');
                setSubmittedMsg(null);
              }}
              className={`px-4 py-2.5 min-h-[44px] rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                orderType === 'mesa'
                  ? 'bg-surface-container-lowest text-primary shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Reservar Mesa
            </button>
            <button
              type="button"
              onClick={() => {
                setOrderType('leitao-inteiro');
                setSubmittedMsg(null);
              }}
              className={`px-4 py-2.5 min-h-[44px] rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                orderType === 'leitao-inteiro'
                  ? 'bg-surface-container-lowest text-primary shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Encomendar Leitão
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="text-xs font-bold text-on-surface">
                Nome *
              </span>
              <input
                id="res-nome"
                type="text"
                required
                value={nome}
                onChange={(e) => {
                  setNome(e.target.value);
                  setSubmittedMsg(null);
                }}
                placeholder="Ex.: António Manuel"
                className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline text-base focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
              />
            </label>

            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="text-xs font-bold text-on-surface">
                Telefone / WhatsApp *
              </span>
              <div className="relative flex items-center">
                <Phone
                  className="w-4 h-4 text-outline absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="res-telefone"
                  type="tel"
                  required
                  inputMode="tel"
                  value={telefone}
                  onChange={(e) => {
                    setTelefone(e.target.value);
                    setSubmittedMsg(null);
                  }}
                  placeholder="+244 9XX XXX XXX"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline text-base tabular-nums focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-on-surface">Data *</span>
              <input
                id="res-data"
                type="date"
                required
                value={data}
                onChange={(e) => {
                  setData(e.target.value);
                  setSubmittedMsg(null);
                }}
                className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface text-base tabular-nums focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-on-surface">Hora *</span>
              <input
                id="res-hora"
                type="time"
                required
                value={hora}
                onChange={(e) => {
                  setHora(e.target.value);
                  setSubmittedMsg(null);
                }}
                className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface text-base tabular-nums focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
              />
            </label>

            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="text-xs font-bold text-on-surface">
                Número de Pessoas *
              </span>
              <input
                id="res-pessoas"
                type="number"
                min={1}
                max={40}
                required
                value={pessoas}
                onChange={(e) => {
                  setPessoas(e.target.value);
                  setSubmittedMsg(null);
                }}
                className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface text-base tabular-nums focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
              />
            </label>

            <label className="flex flex-col gap-1.5 sm:col-span-2">
              <span className="text-xs font-bold text-on-surface">
                Observações
              </span>
              <textarea
                id="res-obs"
                rows={3}
                value={observacoes}
                onChange={(e) => {
                  setObservacoes(e.target.value);
                  setSubmittedMsg(null);
                }}
                placeholder={
                  orderType === 'leitao-inteiro'
                    ? 'Ex.: 1 Leitão Inteiro para levantar às 13h30 ou servir na sala, preferência por espumante bruto.'
                    : 'Ex.: Preferência de mesa, pedido de Leitão Inteiro sob encomenda, aniversário, etc.'
                }
                className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline text-base focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
              />
            </label>

            {formError && (
              <div
                role="alert"
                className="sm:col-span-2 rounded-lg bg-error-container text-on-error-container px-4 py-3 text-sm font-bold"
              >
                {formError}
              </div>
            )}

            <div className="sm:col-span-2 pt-1">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-lg bg-whatsapp text-on-whatsapp hover:opacity-95 text-sm font-bold tracking-wide transition-opacity duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>
                  Preparar Mensagem para WhatsApp ({RESTAURANT_INFO.phoneDisplay})
                </span>
              </button>
            </div>
          </form>

          {/* Post-submit formatted WhatsApp message & direct link */}
          {submittedMsg && (
            <div
              role="status"
              className="rounded-xl bg-surface-container-low border border-outline-variant p-5 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-whatsapp flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Mensagem pronta para envio</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-outline-variant bg-surface-container-lowest text-xs font-bold text-on-surface hover:bg-surface-container cursor-pointer"
                >
                  {msgCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-whatsapp" aria-hidden="true" />
                      <span>Copiada</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiar texto</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="whitespace-pre-wrap font-body text-sm text-on-surface bg-surface-container-lowest border border-outline-variant rounded-lg p-3.5 leading-relaxed">
                {submittedMsg}
              </pre>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-lg bg-whatsapp text-on-whatsapp hover:opacity-95 text-sm font-bold tracking-wide transition-opacity"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Abrir WhatsApp e Enviar Pedido</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

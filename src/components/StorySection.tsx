import { Flame, CalendarCheck } from 'lucide-react';
import { MEDIA_SLOTS } from '../data/menuData';
import { MediaFrame } from './MediaFrame';

export function StorySection() {
  return (
    <section
      id="forno"
      className="py-14 md:py-20 bg-surface-container-low border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col gap-5">
          <p className="text-xs font-bold uppercase tracking-wider text-secondary">
            Tradição &amp; Ofício
          </p>

          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold text-on-surface text-balance">
            A Arte do Forno a Lenha
          </h2>

          <p className="text-base leading-relaxed text-on-surface-variant max-w-prose">
            No <strong>PZ Rest — Pérola do Zango</strong>, cada leitão é preparado
            segundo a receita clássica da Bairrada: tempero equilibrado de alho,
            pimenta, louro e banha, seguido de assadura lenta em forno de tijolo
            aquecido exclusivamente a lenha selecionada.
          </p>

          <p className="text-base leading-relaxed text-on-surface-variant max-w-prose">
            O calor envolvente do forno garante a pele dourada e estaladiça que
            se parte ao toque, preservando a suculência da carne. Servimos à mesa
            com batata frita caseira às rodelas, salada mista fresca, rodelas de
            laranja e espumante bem gelado.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-start gap-3">
              <Flame
                className="w-5 h-5 text-secondary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <h3 className="text-base font-bold text-on-surface">
                  Assadura Lenta
                </h3>
                <p className="text-sm text-on-surface-variant leading-snug">
                  Fornadas frescas em forno de alvenaria a lenha viva.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-start gap-3">
              <CalendarCheck
                className="w-5 h-5 text-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <h3 className="text-base font-bold text-on-surface">
                  Mesas &amp; Encomendas
                </h3>
                <p className="text-sm text-on-surface-variant leading-snug">
                  Doses individuais, para partilhar ou leitão inteiro.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl overflow-hidden border border-outline-variant bg-surface-container-lowest">
            <MediaFrame
              src={MEDIA_SLOTS.woodOven.imageSrc}
              fallbackSrc={MEDIA_SLOTS.woodOven.fallbackSrc}
              alt={MEDIA_SLOTS.woodOven.imageAlt}
              aspectRatio="4:3"
              fallbackLabel="Forno Tradicional a Lenha"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

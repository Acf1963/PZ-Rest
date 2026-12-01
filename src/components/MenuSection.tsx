import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
} from '../data/menuData';
import { MediaFrame } from './MediaFrame';

interface MenuSectionProps {
  onSelectPreOrder?: (itemName: string) => void;
}

export function MenuSection({ onSelectPreOrder }: MenuSectionProps) {
  const [activeTab, setActiveTab] = useState<MenuCategoryId | 'todos'>('leitao');

  const activeCategoryMeta =
    activeTab === 'todos'
      ? null
      : MENU_CATEGORIES.find((c) => c.id === activeTab);

  const visibleItems =
    activeTab === 'todos'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeTab);

  const gridColsClass =
    activeTab === 'leitao'
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section id="ementa" className="py-14 md:py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-3 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-secondary">
            Ementa &amp; Carta de Bebidas
          </p>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold text-on-surface text-balance">
            Sabores da Nossa Cozinha
          </h2>
          <p className="text-base text-on-surface-variant">
            Consulte as nossas doses de Leitão à Bairrada, petiscos tradicionais,
            sobremesas caseiras e carta de vinhos e bebidas em Kwanzas (Kz).
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Categorias da Ementa e Bebidas"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          {MENU_CATEGORIES.map((category) => {
            const isSelected = activeTab === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`tab-${category.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${category.id}`}
                onClick={() => setActiveTab(category.id)}
                className={`px-4 py-2.5 min-h-[44px] rounded-full text-sm font-bold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isSelected
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface-variant border border-outline-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
              >
                <span className="md:hidden">{category.shortLabel}</span>
                <span className="hidden md:inline">{category.label}</span>
              </button>
            );
          })}

          <button
            type="button"
            role="tab"
            id="tab-todos"
            aria-selected={activeTab === 'todos'}
            aria-controls="panel-todos"
            onClick={() => setActiveTab('todos')}
            className={`px-4 py-2.5 min-h-[44px] rounded-full text-sm font-bold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              activeTab === 'todos'
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container text-on-surface-variant border border-outline-variant hover:bg-surface-container-high hover:text-on-surface'
            }`}
          >
            Ver Tudo
          </button>
        </div>

        {/* Active Category Context / Accompaniments Note */}
        {activeCategoryMeta && (
          <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <Sparkles
                className="w-5 h-5 text-secondary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-1">
                <h3 className="text-base font-bold text-on-surface">
                  {activeCategoryMeta.label}
                </h3>
                <p className="text-sm text-on-surface-variant">
                  {activeCategoryMeta.highlightNote || activeCategoryMeta.description}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Menu Items Grid */}
        <div
          role="tabpanel"
          id={`panel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
          className={`grid ${gridColsClass} gap-6 items-stretch`}
        >
          {visibleItems.map((item) => {
            const categoryLabel =
              MENU_CATEGORIES.find((c) => c.id === item.category)?.label || '';
            return (
              <article
                key={item.id}
                className={`rounded-xl border border-outline-variant overflow-hidden flex flex-col h-full transition-transform duration-150 hover:-translate-y-0.5 ${
                  item.isPreOrder
                    ? 'bg-surface-container-low'
                    : 'bg-surface-container-lowest'
                }`}
              >
                <MediaFrame
                  src={item.imageSrc}
                  fallbackSrc={item.fallbackSrc}
                  alt={item.imageAlt}
                  aspectRatio="4:3"
                  fallbackLabel={item.name}
                />

                <div className="p-5 flex flex-col justify-between gap-4 flex-1">
                  <div className="flex flex-col gap-2">
                    {activeTab === 'todos' && (
                      <p className="text-xs font-bold uppercase tracking-wider text-secondary">
                        {categoryLabel}
                      </p>
                    )}

                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-lg font-bold text-on-surface leading-snug">
                        {item.name}
                      </h3>
                      <span className="text-base font-bold text-secondary tabular-nums whitespace-nowrap shrink-0">
                        {item.price}
                      </span>
                    </div>

                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {item.isPreOrder && (
                    <div className="pt-1">
                      <a
                        href="#reservas"
                        onClick={() => onSelectPreOrder?.(item.name)}
                        className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline underline-offset-4"
                      >
                        <span>Encomendar Leitão Inteiro</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { GALLERY_ITEMS } from '../data/menuData';
import { MediaFrame } from './MediaFrame';

export function GallerySection() {
  return (
    <section
      id="galeria"
      className="py-14 md:py-20 bg-surface-container-low border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
        <div className="flex flex-col gap-2 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-secondary">
            Ambiente &amp; Pratos
          </p>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold text-on-surface text-balance">
            Galeria da Casa
          </h2>
          <p className="text-base text-on-surface-variant">
            Um vislumbre do nosso forno a lenha, travessas de leitão estaladiço,
            sala acolhedora e carta de bebidas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col"
            >
              <MediaFrame
                src={item.imageSrc}
                fallbackSrc={item.fallbackSrc}
                alt={item.imageAlt}
                aspectRatio="4:3"
                fallbackLabel={item.title}
              />
              <figcaption className="px-4 py-3.5 text-sm text-on-surface-variant">
                <span className="font-bold text-on-surface block mb-0.5">
                  {item.title}
                </span>
                <span>{item.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, FolderGit2, ShoppingBag } from 'lucide-react';
import { stores } from '@/data/content';
import { useReveal } from '@/hooks/useReveal';

export default function Portfolio() {
  const { ref, isVisible } = useReveal();
  const carouselRef = useRef<HTMLDivElement>(null);
  const moveCarousel = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const card = carousel.querySelector<HTMLElement>('[data-portfolio-card]');
    carousel.scrollBy({ left: direction * ((card?.getBoundingClientRect().width ?? carousel.clientWidth) + 32), behavior: 'smooth' });
  };

  return (
    <section id="portfolio" className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div
          ref={ref}
          className={`reveal mb-8 sm:mb-10 max-w-2xl ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-parrot-50 px-4 py-2 text-sm font-medium text-parrot-700">
            <FolderGit2 size={16} />
            Our Portfolio
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-charcoal-900 sm:text-4xl">
            InkSoft Stores We've Worked On
          </h2>
          <p className="mt-4 text-lg text-charcoal-500">
            A selection of InkSoft store projects involving product uploads, catalog
            organization, storefront setup and product customization. Open each
            example to view the customer-facing store; project scope varies by client.
          </p>
        </div>

        {/* Responsive project carousel */}
        <div className="mb-5 flex items-center justify-end gap-3">
          <button type="button" onClick={() => moveCarousel(-1)} aria-label="Previous portfolio projects" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal-200 text-charcoal-800 transition hover:border-parrot-500 hover:bg-parrot-50 focus:outline-none focus:ring-2 focus:ring-parrot-500">
            <ChevronLeft size={21} />
          </button>
          <button type="button" onClick={() => moveCarousel(1)} aria-label="Next portfolio projects" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal-200 text-charcoal-800 transition hover:border-parrot-500 hover:bg-parrot-50 focus:outline-none focus:ring-2 focus:ring-parrot-500">
            <ChevronRight size={21} />
          </button>
        </div>
        <div ref={carouselRef} aria-label="Featured portfolio projects" className="flex snap-x snap-mandatory gap-8 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {stores.map((store, idx) => (
            <div key={store.id} data-portfolio-card className="basis-full min-w-0 shrink-0 snap-start sm:basis-[calc(50%-16px)] lg:basis-[calc(33.333%-21.34px)]">
              <StoreCard store={store} index={idx} />
            </div>
          ))}
        </div>
        <div className="mt-8 sm:mt-10 flex justify-center">
          <a
            href="/portfolio/"
            className="group inline-flex items-center gap-2 rounded-xl bg-parrot-400 px-7 py-4 text-sm font-bold text-charcoal-900 shadow-parrot transition-all hover:-translate-y-0.5 hover:bg-parrot-500"
          >
            View More Projects
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function StoreCard({
  store,
  index,
  reveal = true,
}: {
  store: (typeof stores)[number];
  index: number;
  reveal?: boolean;
}) {
  const { ref, isVisible } = useReveal();
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article
      data-portfolio-card-content="true"
      ref={reveal ? ref : undefined}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-charcoal-100 bg-white shadow-soft transition-all duration-500 hover:shadow-card-hover hover:-translate-y-1 ${
        reveal ? `reveal ${isVisible ? 'is-visible' : ''}` : ''
      }`}
      style={reveal ? { transitionDelay: `${index * 80}ms` } : undefined}
    >
      {/* Screenshot */}
      <div className="relative h-56 overflow-hidden">
        {store.image && !imageFailed ? (
          <img
            src={store.image}
            alt={`${store.name} store homepage screenshot`}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div
            role="img"
            aria-label={` portfolio preview`}
            className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-charcoal-900 via-charcoal-800 to-parrot-900 px-6 text-center"
          >
            <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full border border-white/10" />
            <div className="absolute -bottom-16 -left-8 h-44 w-44 rounded-full border border-parrot-400/20" />
            <div className="relative mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-parrot-400/30 bg-white/10 text-parrot-300">
              <ShoppingBag size={28} aria-hidden="true" />
            </div>
            <span className="relative max-w-full font-display text-xl font-extrabold tracking-tight text-white">
              {store.name}
            </span>
            <span className="relative mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-parrot-200">
              {store.category}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute left-4 top-4 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-semibold text-charcoal-800 backdrop-blur-sm">
          {store.category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-charcoal-900">
          {store.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-500">
          {store.description}
        </p>
        {store.liveUrl && (
          <a
            href={store.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-charcoal-900 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-parrot-400 hover:text-charcoal-900"
          >
            View Live Store
            <ExternalLink size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}
      </div>
    </article>
  );
}
